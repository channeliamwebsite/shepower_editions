/**
 * She Power - Registrations to Google Sheets (server-side)
 *
 * Elementor Submissions stays the primary record. This snippet only forwards a copy of each saved
 * submission to the Google Apps Script attached to the ShePower spreadsheet.
 *
 * How it hooks in:
 *  - Each registration form has two actions: "Collect submissions" (runs first, creates the
 *    submission ID) and "Webhook" pointing at SHEPOWER_SHEETS_INTAKE (a fixed, non-secret URL).
 *  - The webhook request is intercepted before it leaves WordPress (pre_http_request). This snippet
 *    builds the row, signs it with a secret that never leaves the server, and sends it to Apps Script.
 *  - If Google is unavailable the row is queued and retried hourly; the visitor still gets the normal
 *    confirmation because Elementor already saved the submission.
 *
 * Settings > ShePower Sheets: Apps Script URL, secret (for Apps Script), mode, queue, retry.
 * No personal data is written to logs: only submission IDs, tabs and error codes.
 */

if ( ! defined( 'ABSPATH' ) ) {
	return;
}

if ( ! class_exists( 'ShePower_Sheets' ) ) {

	class ShePower_Sheets {

		const OPT      = 'shepower_sheets_settings';
		const QUEUE    = 'shepower_sheets_queue';
		const LOG      = 'shepower_sheets_log';
		const CRON     = 'shepower_sheets_retry';
		const ROUTE_NS = 'shepower/v1';

		// Value of a "Select …" first option in a required dropdown. Elementor cannot store an empty
		// option value, so the browser script below blanks it (making "required" block the submit),
		// and the server rejects it if it ever arrives (e.g. JavaScript disabled).
		const PLACEHOLDER = '__placeholder';

		/** Registration types → spreadsheet tab. Payment fields will be added here later, per type. */
		const TYPES = array(
			'Delegate'    => array( 'tab' => 'Delegate' ),
			'Partner'     => array( 'tab' => 'Partner' ),
			'Media'       => array( 'tab' => 'Media' ),
			'Masterclass' => array( 'tab' => 'Masterclass' ),
		);

		/** Elementor form element id → registration type. */
		const FORMS = array(
			'2efdb6c5' => 'Delegate',
			'5eed5616' => 'Partner',
			'779e56f1' => 'Masterclass', // Trivandrum
			'2c916ee7' => 'Masterclass', // Kochi → Thrissur
			'640fd0c5' => 'Masterclass', // Calicut
			'e1fa973f' => 'Media',
		);

		/** Field element id → spreadsheet header. Unknown fields fall back to label matching, then "Additional Fields". */
		const FIELDS = array(
			// Delegate
			'69cc1709' => 'Full Name', '73715b76' => 'Email', '19b656de' => 'Phone', '6c47ccd' => 'Organization / Venture',
			'208c4652' => 'Primary Leadership Track', '453d1ad' => 'Note to Curators',
			// Partner
			'57d455a2' => 'Full Name', '28053ab' => 'Email', '130720b' => 'Phone', '25eaf483' => 'Organization / Brand',
			'35602f0a' => 'Partnership Track Alignment', '11cf81d4' => 'Note to Curators',
			// Media
			'0c603fdf' => 'Full Name', 'd64d5c14' => 'Email', '1843bb8' => 'Phone', '45c81e5' => 'Media Organisation / Publication', '138f70f1' => 'Role / Designation', '5955ad39' => 'Media Type', '19c25dcd' => 'Portfolio or Press ID Link', '84057aa' => 'Coverage Plans',
			// Masterclass (Trivandrum, Thrissur, Calicut)
			'41521f2b' => 'Full Name', '5159ea61' => 'Mobile Number', 'a2d5b55' => 'Email', '76289653' => 'City',
			'b3159c7' => 'Full Name', 'bba66a6' => 'Mobile Number', '1085d66b' => 'Email', '5da0fb63' => 'City',
			'1b1c3eec' => 'Full Name', '308d2b3d' => 'Mobile Number', '44a9e0a3' => 'Email', '121b2f33' => 'City',
		);

		/** Headers per tab, used to match fields by label when the element id is not in FIELDS. */
		const HEADERS = array(
			'Delegate'    => array( 'Full Name', 'Email', 'Phone', 'Organization / Venture', 'Primary Leadership Track', 'Note to Curators' ),
			'Partner'     => array( 'Full Name', 'Email', 'Phone', 'Organization / Brand', 'Partnership Track Alignment', 'Note to Curators' ),
			'Media'       => array( 'Full Name', 'Email', 'Phone', 'Media Organisation / Publication', 'Role / Designation', 'Media Type', 'Portfolio or Press ID Link', 'Coverage Plans' ),
			'Masterclass' => array( 'City', 'Full Name', 'Mobile Number', 'Email' ),
		);

		public static function init() {
			add_filter( 'elementor_pro/atomic_forms/webhooks/request_args', array( __CLASS__, 'build_request' ), 10, 4 );
			add_filter( 'pre_http_request', array( __CLASS__, 'intercept' ), 10, 3 );
			add_action( self::CRON, array( __CLASS__, 'process_queue' ) );
			add_action( 'init', array( __CLASS__, 'schedule' ) );
			add_action( 'admin_menu', array( __CLASS__, 'admin_menu' ) );
			add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
			add_filter( 'elementor_pro/atomic_forms/spam_check', array( __CLASS__, 'reject_placeholder' ), 10, 5 );
			add_action( 'wp_footer', array( __CLASS__, 'placeholder_script' ), 99 );
		}

		public static function intake_url() {
			return home_url( '/wp-json/shepower/v1/sheets-intake' );
		}

		public static function settings() {
			$s = get_option( self::OPT );
			if ( ! is_array( $s ) ) {
				$s = array();
			}
			$s = array_merge(
				array(
					'url'           => '',
					'secret'        => '',
					'mode'          => 'test', // test: only forms on the posts in test_post_ids are forwarded.
					'test_post_ids' => array( 935, 936, 939, 940 ), // draft popups used for testing
					'form_types'    => array(), // extra form element id => type (e.g. new Media form).
					'field_headers' => array(), // extra field element id => header.
				),
				$s
			);
			if ( '' === $s['secret'] ) {
				$s['secret'] = wp_generate_password( 48, false, false );
				update_option( self::OPT, $s, false );
			}
			return $s;
		}

		private static function save_settings( array $s ) {
			update_option( self::OPT, $s, false );
		}

		private static function in_scope( $post_id ) {
			$s = self::settings();
			return 'live' === $s['mode'] || in_array( (int) $post_id, array_map( 'intval', (array) $s['test_post_ids'] ), true );
		}

		/* ---------------------------------------------------------------- required dropdown placeholder */

		/** Runs before any form action, so a submission with an unselected dropdown is never saved. */
		public static function reject_placeholder( $is_spam, $form_fields, $widget_settings, $post_id, $form_data ) {
			if ( $is_spam || ! self::in_scope( $post_id ) ) {
				return $is_spam;
			}
			foreach ( (array) $form_data as $v ) {
				$vals = is_array( $v ) ? $v : array( $v );
				if ( in_array( self::PLACEHOLDER, array_map( 'strval', $vals ), true ) ) {
					// Elementor shows its spam text for a rejected check; swap it for a useful one, this request only.
					add_filter( 'gettext', function ( $t, $orig, $domain ) {
						return ( 'elementor-pro' === $domain && 0 === strpos( $orig, 'Your submission was flagged as spam' ) )
							? 'Please choose an option in every required dropdown and submit again.' : $t;
					}, 10, 3 );
					return true;
				}
			}
			return $is_spam;
		}

		/** Blanks the placeholder option so the browser's own "required" check asks for a choice. */
		public static function placeholder_script() {
			if ( is_admin() ) {
				return;
			}
			// Test mode: only on the test drafts and on preview requests (draft popups are previewed on a
			// normal page URL). Live pages are untouched until mode is switched to live.
			$preview = is_preview() || isset( $_GET['elementor_preview_token'] ) || isset( $_GET['elementor-preview'] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			if ( ! $preview && ! self::in_scope( get_queried_object_id() ) ) {
				return;
			}
			?>
<script id="shepower-select-placeholder">
(function () {
	var V = <?php echo wp_json_encode( self::PLACEHOLDER ); ?>;
	function fix(root) {
		(root || document).querySelectorAll('select option[value="' + V + '"]').forEach(function (o) {
			var sel = o.parentNode, chosen = sel.selectedIndex === o.index;
			o.value = '';
			if (chosen) sel.selectedIndex = o.index;
		});
	}
	fix();
	document.addEventListener('DOMContentLoaded', function () { fix(); });
	document.addEventListener('focusin', function (e) { if (e.target && e.target.tagName === 'SELECT') fix(e.target); }, true);
	if (window.jQuery) jQuery(document).on('elementor/popup/show', function () { fix(); });
})();
</script>
			<?php
		}

		/* ---------------------------------------------------------------- build the row */

		public static function build_request( $args, $form_data, $widget_settings, $context ) {
			$hook = isset( $widget_settings['webhook_url'] ) ? trim( (string) $widget_settings['webhook_url'] ) : '';
			if ( $hook !== self::intake_url() ) {
				return $args; // Some other webhook: leave untouched.
			}

			$s       = self::settings();
			$post_id = (int) ( $context['post_id'] ?? 0 );
			$form_id = (string) ( $context['form_id'] ?? '' );

			if ( ! self::in_scope( $post_id ) ) {
				$args['shepower_sheets'] = array( 'skip' => 'test-mode' );
				return $args;
			}

			$forms = array_merge( self::FORMS, (array) $s['form_types'] );
			$type  = $forms[ $form_id ] ?? self::type_from_name( (string) ( $context['form_name'] ?? '' ) );
			if ( ! $type || ! isset( self::TYPES[ $type ] ) ) {
				self::log( 0, '', 'unknown-form:' . $form_id );
				$args['shepower_sheets'] = array( 'skip' => 'unknown-form' );
				return $args;
			}

			$field_map = array_merge( self::FIELDS, (array) $s['field_headers'] );
			$meta      = is_array( $context['field_metadata'] ?? null ) ? $context['field_metadata'] : array();
			$headers   = self::HEADERS[ $type ];
			$fields    = array();
			$extra     = array();

			foreach ( (array) $form_data as $fid => $value ) {
				$label = isset( $meta[ $fid ]['label'] ) ? (string) $meta[ $fid ]['label'] : (string) $fid;
				$value = self::readable_value( $value, $meta[ $fid ] ?? array() );
				$head  = $field_map[ $fid ] ?? self::match_label( $label, $headers );
				if ( $head && ! isset( $fields[ $head ] ) ) {
					$fields[ $head ] = $value;
				} else {
					$extra[] = ( $label ? $label : $fid ) . ': ' . $value;
				}
			}

			$url = (string) ( $context['referrer'] ?? '' );
			$utm = array();
			$q   = wp_parse_url( $url, PHP_URL_QUERY );
			if ( $q ) {
				parse_str( $q, $qs );
				foreach ( array( 'source', 'medium', 'campaign', 'term', 'content' ) as $k ) {
					if ( isset( $qs[ 'utm_' . $k ] ) && is_string( $qs[ 'utm_' . $k ] ) ) {
						$utm[ 'UTM ' . ucfirst( $k ) ] = sanitize_text_field( $qs[ 'utm_' . $k ] );
					}
				}
			}

			$sid = (string) ( $context['submission_id'] ?? '' );
			if ( '' === $sid ) {
				// Without "Collect submissions" there is no stable id; use a deterministic fallback.
				$sid = 'wp-' . substr( md5( $form_id . wp_json_encode( $form_data ) . ( $context['referrer'] ?? '' ) . gmdate( 'YmdHi' ) ), 0, 12 );
			}

			$row = array_merge(
				array(
					'Submission ID'      => $sid,
					'Submitted At (IST)' => wp_date( 'Y-m-d H:i:s', time(), new DateTimeZone( 'Asia/Kolkata' ) ),
					'Registration Type'  => $type,
					'Form Name'          => (string) ( $context['form_name'] ?? '' ),
				),
				$fields,
				array(
					'Source Page' => (string) ( $context['referer_title'] ?? '' ),
					'Page URL'    => $url,
				),
				$utm,
				array( 'Additional Fields' => implode( "\n", $extra ) )
			);

			$args['shepower_sheets'] = array(
				'tab' => self::TYPES[ $type ]['tab'],
				'row' => $row,
			);
			return $args;
		}

		private static function readable_value( $value, array $meta ) {
			$opts = isset( $meta['options'] ) && is_array( $meta['options'] ) ? $meta['options'] : array();
			$map  = array();
			foreach ( $opts as $o ) {
				if ( is_array( $o ) && isset( $o['value'], $o['label'] ) ) {
					$map[ (string) $o['value'] ] = html_entity_decode( (string) $o['label'], ENT_QUOTES, 'UTF-8' );
				}
			}
			$conv = function ( $v ) use ( $map ) {
				$v = (string) $v;
				return isset( $map[ $v ] ) && '' !== $map[ $v ] ? $map[ $v ] : $v;
			};
			return is_array( $value ) ? implode( ', ', array_map( $conv, $value ) ) : $conv( $value );
		}

		private static function norm( $s ) {
			$s = strtolower( html_entity_decode( (string) $s, ENT_QUOTES, 'UTF-8' ) );
			$s = preg_replace( '/\(optional\)|\*/', '', $s );
			return trim( preg_replace( '/\s+/', ' ', $s ) );
		}

		private static function match_label( $label, array $headers ) {
			$n = self::norm( $label );
			foreach ( $headers as $h ) {
				if ( self::norm( $h ) === $n ) {
					return $h;
				}
			}
			return null;
		}

		private static function type_from_name( $name ) {
			$n = strtolower( $name );
			foreach ( array( 'masterclass' => 'Masterclass', 'media' => 'Media', 'partner' => 'Partner', 'delegate' => 'Delegate' ) as $k => $t ) {
				if ( false !== strpos( $n, $k ) ) {
					return $t;
				}
			}
			return null;
		}

		/* ---------------------------------------------------------------- deliver */

		public static function intercept( $pre, $args, $url ) {
			if ( ! is_string( $url ) || strtok( $url, '?' ) !== self::intake_url() ) {
				return $pre;
			}
			$job = $args['shepower_sheets'] ?? null;
			if ( ! is_array( $job ) || isset( $job['skip'] ) ) {
				return self::fake_response( 200, isset( $job['skip'] ) ? 'skipped:' . $job['skip'] : 'skipped' );
			}
			$sid    = (string) $job['row']['Submission ID'];
			$result = self::send( 'submit', array( 'tab' => $job['tab'], 'row' => $job['row'] ) );
			if ( $result['ok'] ) {
				self::log( $sid, $job['tab'], $result['status'] );
				return self::fake_response( 200, $result['status'] );
			}
			self::enqueue( $sid, $job, $result['error'] );
			return self::fake_response( 202, 'queued' );
		}

		private static function fake_response( $code, $body ) {
			return array(
				'headers'  => array(),
				'body'     => (string) $body,
				'response' => array( 'code' => $code, 'message' => 'OK' ),
				'cookies'  => array(),
				'filename' => null,
			);
		}

		/** Signed call to Apps Script. Returns ['ok'=>bool,'status'=>string,'error'=>string,'data'=>mixed]. */
		public static function send( $action, array $payload, $timeout = 8 ) {
			$s = self::settings();
			if ( ! $s['url'] || ! wp_http_validate_url( $s['url'] ) ) {
				return array( 'ok' => false, 'status' => '', 'error' => 'no-apps-script-url', 'data' => null );
			}
			$body = wp_json_encode(
				array(
					'action'  => $action,
					'ts'      => time(),
					'nonce'   => wp_generate_password( 16, false, false ),
					'payload' => $payload,
				)
			);
			$sig  = hash_hmac( 'sha256', $body, $s['secret'] );
			$resp = wp_remote_post(
				$s['url'],
				array(
					'timeout'     => $timeout,
					'redirection' => 0, // Apps Script answers with a 302; see below.
					'headers'     => array( 'Content-Type' => 'application/json' ),
					'body'        => wp_json_encode( array( 'body' => $body, 'sig' => $sig ) ),
				)
			);
			// Apps Script runs the POST, then redirects (302) to script.googleusercontent.com, where the
			// result must be fetched with GET. WordPress would re-send the POST there (Google answers 400),
			// so follow the redirect by hand, and only to Google's own result host.
			if ( ! is_wp_error( $resp ) && in_array( (int) wp_remote_retrieve_response_code( $resp ), array( 301, 302, 303, 307, 308 ), true ) ) {
				$loc  = (string) wp_remote_retrieve_header( $resp, 'location' );
				$host = strtolower( (string) wp_parse_url( $loc, PHP_URL_HOST ) );
				if ( 'https' !== wp_parse_url( $loc, PHP_URL_SCHEME ) || ! preg_match( '/(^|\.)(googleusercontent\.com|google\.com)$/', $host ) ) {
					return array( 'ok' => false, 'status' => '', 'error' => 'bad-redirect', 'data' => null );
				}
				$resp = wp_remote_get( $loc, array( 'timeout' => $timeout, 'redirection' => 2 ) );
			}
			if ( is_wp_error( $resp ) ) {
				return array( 'ok' => false, 'status' => '', 'error' => 'http:' . $resp->get_error_code(), 'data' => null );
			}
			$code = (int) wp_remote_retrieve_response_code( $resp );
			$json = json_decode( (string) wp_remote_retrieve_body( $resp ), true );
			if ( 200 !== $code || ! is_array( $json ) ) {
				return array( 'ok' => false, 'status' => '', 'error' => 'bad-response:' . $code, 'data' => null );
			}
			if ( empty( $json['ok'] ) ) {
				return array( 'ok' => false, 'status' => '', 'error' => 'rejected:' . sanitize_key( $json['error'] ?? 'unknown' ), 'data' => null );
			}
			return array( 'ok' => true, 'status' => sanitize_key( $json['status'] ?? 'ok' ), 'error' => '', 'data' => $json['data'] ?? null );
		}

		/* ---------------------------------------------------------------- queue + retry */

		private static function enqueue( $sid, array $job, $error ) {
			$q         = get_option( self::QUEUE, array() );
			$q         = is_array( $q ) ? $q : array();
			$q[ $sid ] = array(
				'job'      => $job,
				'attempts' => isset( $q[ $sid ] ) ? $q[ $sid ]['attempts'] + 1 : 1,
				'error'    => $error,
				'queued'   => time(),
				'last'     => time(),
			);
			update_option( self::QUEUE, $q, false );
			self::log( $sid, $job['tab'], 'queued:' . $error );
		}

		public static function schedule() {
			if ( ! wp_next_scheduled( self::CRON ) ) {
				wp_schedule_event( time() + 300, 'hourly', self::CRON );
			}
		}

		/** Retries every queued row. Safe to repeat: Apps Script ignores Submission IDs it already has. */
		public static function process_queue() {
			$q = get_option( self::QUEUE, array() );
			if ( ! is_array( $q ) || ! $q ) {
				return array( 'sent' => 0, 'left' => 0 );
			}
			$sent = 0;
			foreach ( $q as $sid => $item ) {
				$r = self::send( 'submit', array( 'tab' => $item['job']['tab'], 'row' => $item['job']['row'] ) );
				if ( $r['ok'] ) {
					unset( $q[ $sid ] );
					++$sent;
					self::log( $sid, $item['job']['tab'], 'retried:' . $r['status'] );
				} else {
					$q[ $sid ]['attempts']++;
					$q[ $sid ]['error'] = $r['error'];
					$q[ $sid ]['last']  = time();
				}
			}
			update_option( self::QUEUE, $q, false );
			return array( 'sent' => $sent, 'left' => count( $q ) );
		}

		private static function log( $sid, $tab, $event ) {
			$l   = get_option( self::LOG, array() );
			$l   = is_array( $l ) ? $l : array();
			$l[] = array( 't' => wp_date( 'Y-m-d H:i:s', time(), new DateTimeZone( 'Asia/Kolkata' ) ), 'id' => (string) $sid, 'tab' => (string) $tab, 'event' => (string) $event );
			update_option( self::LOG, array_slice( $l, -200 ), false );
		}

		/* ---------------------------------------------------------------- admin */

		public static function admin_menu() {
			add_options_page( 'ShePower Sheets', 'ShePower Sheets', 'manage_options', 'shepower-sheets', array( __CLASS__, 'admin_page' ) );
		}

		public static function admin_page() {
			if ( ! current_user_can( 'manage_options' ) ) {
				return;
			}
			$s = self::settings();
			if ( isset( $_POST['shepower_sheets_nonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['shepower_sheets_nonce'] ) ), 'shepower_sheets' ) ) {
				if ( isset( $_POST['save'] ) ) {
					$s['url'] = esc_url_raw( wp_unslash( $_POST['url'] ?? '' ) );
					self::save_settings( $s );
					echo '<div class="updated"><p>Saved.</p></div>';
				}
				if ( isset( $_POST['retry'] ) ) {
					$r = self::process_queue();
					echo '<div class="updated"><p>Retry: ' . (int) $r['sent'] . ' sent, ' . (int) $r['left'] . ' still queued.</p></div>';
				}
				if ( isset( $_POST['ping'] ) ) {
					$r = self::send( 'ping', array() );
					echo '<div class="updated"><p>Connection test: ' . esc_html( $r['ok'] ? 'OK' : $r['error'] ) . '</p></div>';
				}
			}
			$q = get_option( self::QUEUE, array() );
			$l = array_reverse( (array) get_option( self::LOG, array() ) );
			echo '<div class="wrap"><h1>ShePower Sheets</h1><form method="post">';
			wp_nonce_field( 'shepower_sheets', 'shepower_sheets_nonce' );
			echo '<table class="form-table">';
			echo '<tr><th>Apps Script web app URL</th><td><input type="url" name="url" class="large-text" value="' . esc_attr( $s['url'] ) . '"></td></tr>';
			echo '<tr><th>Shared secret</th><td><details><summary>Show (paste into Apps Script → Project Settings → Script properties → SHARED_SECRET)</summary><code>' . esc_html( $s['secret'] ) . '</code></details></td></tr>';
			echo '<tr><th>Mode</th><td>' . esc_html( $s['mode'] ) . ( 'live' !== $s['mode'] ? ' (only test posts: ' . esc_html( implode( ', ', (array) $s['test_post_ids'] ) ) . ')' : '' ) . '</td></tr>';
			echo '<tr><th>Webhook URL for forms</th><td><code>' . esc_html( self::intake_url() ) . '</code></td></tr>';
			echo '</table><p><button class="button button-primary" name="save">Save</button> <button class="button" name="ping">Test connection</button> <button class="button" name="retry">Retry queued now</button></p></form>';
			echo '<h2>Queue (' . count( (array) $q ) . ')</h2><table class="widefat"><tr><th>Submission ID</th><th>Tab</th><th>Attempts</th><th>Last error</th></tr>';
			foreach ( (array) $q as $sid => $it ) {
				echo '<tr><td>' . esc_html( $sid ) . '</td><td>' . esc_html( $it['job']['tab'] ) . '</td><td>' . (int) $it['attempts'] . '</td><td>' . esc_html( $it['error'] ) . '</td></tr>';
			}
			echo '</table><h2>Recent activity</h2><table class="widefat"><tr><th>Time (IST)</th><th>Submission ID</th><th>Tab</th><th>Event</th></tr>';
			foreach ( array_slice( $l, 0, 50 ) as $e ) {
				echo '<tr><td>' . esc_html( $e['t'] ) . '</td><td>' . esc_html( $e['id'] ) . '</td><td>' . esc_html( $e['tab'] ) . '</td><td>' . esc_html( $e['event'] ) . '</td></tr>';
			}
			echo '</table></div>';
		}

		/* ---------------------------------------------------------------- admin REST (manage_options only) */

		public static function routes() {
			$admin = function () {
				return current_user_can( 'manage_options' );
			};
			register_rest_route(
				self::ROUTE_NS,
				'/sheets/status',
				array(
					'methods'             => 'GET',
					'permission_callback' => $admin,
					'callback'            => function () {
						$s = self::settings();
						$q = (array) get_option( self::QUEUE, array() );
						$out = array();
						foreach ( $q as $sid => $it ) {
							$out[] = array( 'id' => $sid, 'tab' => $it['job']['tab'], 'attempts' => $it['attempts'], 'error' => $it['error'] );
						}
						return array( 'mode' => $s['mode'], 'url_set' => (bool) $s['url'], 'test_post_ids' => $s['test_post_ids'], 'queue' => $out, 'log' => array_slice( (array) get_option( self::LOG, array() ), -40 ) );
					},
				)
			);
			register_rest_route(
				self::ROUTE_NS,
				'/sheets/config',
				array(
					'methods'             => 'POST',
					'permission_callback' => $admin,
					'callback'            => function ( WP_REST_Request $r ) {
						$s = self::settings();
						foreach ( array( 'url', 'mode', 'test_post_ids', 'form_types', 'field_headers' ) as $k ) {
							if ( null !== $r->get_param( $k ) ) {
								$v = $r->get_param( $k );
								if ( 'url' === $k ) {
									$v = esc_url_raw( $v );
								} elseif ( 'mode' === $k ) {
									$v = 'live' === $v ? 'live' : 'test';
								} elseif ( 'test_post_ids' === $k ) {
									$v = array_map( 'intval', (array) $v );
								} else {
									$v = array_map( 'sanitize_text_field', (array) $v );
								}
								$s[ $k ] = $v;
							}
						}
						self::save_settings( $s );
						return array( 'ok' => true, 'mode' => $s['mode'], 'url_set' => (bool) $s['url'], 'test_post_ids' => $s['test_post_ids'], 'form_types' => $s['form_types'], 'field_headers' => $s['field_headers'] );
					},
				)
			);
			register_rest_route(
				self::ROUTE_NS,
				'/sheets/call',
				array(
					'methods'             => 'POST',
					'permission_callback' => $admin,
					'callback'            => function ( WP_REST_Request $r ) {
						$action = sanitize_key( (string) $r->get_param( 'action' ) );
						if ( ! in_array( $action, array( 'ping', 'init', 'lookup', 'delete_test', 'retry' ), true ) ) {
							return new WP_Error( 'bad_action', 'Unsupported action', array( 'status' => 400 ) );
						}
						if ( 'retry' === $action ) {
							return self::process_queue();
						}
						return self::send( $action, (array) $r->get_param( 'payload' ), 20 );
					},
				)
			);
		}
	}

	ShePower_Sheets::init();
}
