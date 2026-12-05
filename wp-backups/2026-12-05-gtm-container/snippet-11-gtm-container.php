/**
 * She Power - Google Tag Manager container (GTM-W7T2LV3V)
 *
 * Official GTM install code: the script as high as possible in <head>, the <noscript> iframe right
 * after <body>. This is the site's ONLY GTM/GA4 install: GA4 is configured inside GTM.
 * Events come from snippet #10 (She Power - GTM dataLayer events).
 * Not loaded in wp-admin or inside the Elementor editor preview.
 */

if ( ! defined( 'ABSPATH' ) ) {
	return;
}

if ( ! function_exists( 'shepower_gtm_enabled' ) ) {
	function shepower_gtm_enabled() {
		if ( is_admin() || isset( $_GET['elementor-preview'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			return false;
		}
		return ! did_action( 'shepower_gtm_printed' ); // never twice on one page
	}

	add_action(
		'wp_head',
		function () {
			if ( ! shepower_gtm_enabled() ) {
				return;
			}
			do_action( 'shepower_gtm_printed' );
			?>
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W7T2LV3V');</script>
<!-- End Google Tag Manager -->
			<?php
		},
		1
	);

	add_action(
		'wp_body_open',
		function () {
			if ( is_admin() || isset( $_GET['elementor-preview'] ) || ! did_action( 'shepower_gtm_printed' ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				return;
			}
			?>
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W7T2LV3V"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
			<?php
		},
		1
	);
}
