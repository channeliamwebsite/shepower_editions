/**
 * She Power - GTM dataLayer events (registration tracking)
 *
 * Pushes registration and engagement events to window.dataLayer for Google Tag Manager.
 * It does NOT load GTM or GA4: the GTM container is installed separately.
 *
 * Privacy: no names, emails, phone numbers or free-text answers are ever read or pushed.
 * The only form values read are the track dropdowns (a fixed list of track names).
 *
 * Signals used (Elementor 4.4 atomic forms):
 *  - registration_form_submit: 'elementor/atomic-form/before-submit' (fires only after the browser's
 *    validation passed and the submission is being sent; invalid attempts never reach it).
 *  - registration_success: 'elementor/atomic-form/submit-success' (fires only after the server confirms).
 *  - registration_error: the form gets the 'form-state-error' class after a sent submission fails.
 */

if ( ! defined( 'ABSPATH' ) ) {
	return;
}

add_action(
	'wp_footer',
	function () {
		if ( is_admin() || ( isset( $_GET['elementor-preview'] ) ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			return; // Never inside the Elementor editor.
		}
		?>
<script id="shepower-datalayer-events">
(function () {
	'use strict';
	if (window.__spDataLayerEvents) { return; } // never install twice
	window.__spDataLayerEvents = true;
	window.dataLayer = window.dataLayer || [];

	/* ---------- configuration ---------- */
	var MASTERCLASS_POPUPS = { 286: 'Trivandrum', 287: 'Thrissur', 288: 'Calicut', 939: 'Trivandrum', 936: 'Thrissur', 940: 'Calicut' };
	var FORM_CATEGORY = { '2efdb6c5': 'Delegate', '5eed5616': 'Partner', 'e1fa973f': 'Media',
		'779e56f1': 'Masterclass', '2c916ee7': 'Masterclass', '640fd0c5': 'Masterclass' };
	var SCROLL_MARKS = [25, 50, 75, 90];
	var KEYS = ['form_type', 'form_name', 'popup_id', 'registration_category', 'masterclass_city', 'focus_area',
		'cta_text', 'cta_location', 'interaction', 'percent_scrolled', 'link_url', 'link_domain', 'link_text', 'error_type'];

	/* ---------- helpers ---------- */
	function clean(s) { return String(s == null ? '' : s).replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); }
	function pageLocation() {
		try { // drop any query parameter that could carry personal data
			var u = new URL(location.href);
			['email', 'e-mail', 'mail', 'phone', 'mobile', 'name', 'tel'].forEach(function (k) { u.searchParams.delete(k); });
			return u.href;
		} catch (e) { return location.href; }
	}
	function push(event, params) {
		var o = { event: event, page_location: pageLocation(), page_title: document.title };
		KEYS.forEach(function (k) { o[k] = undefined; }); // reset so values never leak between events in GTM
		for (var k in params) { if (params[k] !== undefined && params[k] !== '') { o[k] = params[k]; } }
		window.dataLayer.push(o);
	}
	function categoryFromText(t) {
		t = clean(t).toLowerCase();
		if (/masterclass/.test(t)) { return 'Masterclass'; }
		if (/media|press/.test(t)) { return 'Media'; }
		if (/partner/.test(t)) { return 'Partner'; }
		if (/delegate/.test(t)) { return 'Delegate'; }
		return undefined;
	}
	function popupIdOf(el) {
		var m = el && el.closest && el.closest('[data-elementor-type="popup"]');
		return m ? parseInt(m.getAttribute('data-elementor-id'), 10) : undefined;
	}
	function trackFromForm(form) {
		var s = form.querySelector('select');
		if (!s || !/track/i.test((s.name || '') + ' ' + (s.id || '') + ' ' + ((form.querySelector('label[for="' + s.id + '"]') || {}).textContent || ''))) { return undefined; }
		var o = s.options[s.selectedIndex];
		return o && o.value ? clean(o.textContent).replace(/^\d+\s*[—–-]\s*/, '') : undefined;
	}
	function formContext(form) {
		var pid = popupIdOf(form);
		var cat = FORM_CATEGORY[form.getAttribute('data-id')] || categoryFromText(form.getAttribute('data-form-name'));
		var p = {
			form_type: cat === 'Masterclass' ? 'masterclass_registration' : 'summit_registration',
			form_name: form.getAttribute('data-form-name') || undefined,
			popup_id: pid,
			registration_category: cat
		};
		if (cat === 'Masterclass') { p.masterclass_city = MASTERCLASS_POPUPS[pid]; }
		else { p.focus_area = trackFromForm(form); }
		return p;
	}
	function activeTabCategory(modal) {
		var t = modal && modal.querySelector('[role="tab"][aria-selected="true"]');
		return t ? categoryFromText(t.textContent) : undefined;
	}
	function parsePopupHref(href) {
		try {
			var h = decodeURIComponent(href || '');
			if (h.indexOf('popup:open') === -1 && h.indexOf('popup%3Aopen') === -1) { return null; }
			var s = h.split('settings=')[1];
			return s ? JSON.parse(atob(s)).id : null;
		} catch (e) { return null; }
	}

	/* ---------- CTA clicks, outbound and WhatsApp links ---------- */
	var lastCta = null; // carries focus_area from a track button into the popup events
	document.addEventListener('click', function (e) {
		var a = e.target.closest && e.target.closest('a[href]');
		if (!a) { return; }
		var href = a.getAttribute('href');
		var pid = parsePopupHref(href);
		if (pid) {
			var det = a.closest('details');
			var focus = det && det.querySelector('summary h3') ? clean(det.querySelector('summary h3').textContent) : undefined;
			var section = a.closest('[data-elementor-type="wp-page"] > [data-id]') || a.closest('[data-elementor-type]');
			var loc = section ? (section.getAttribute('data-elementor-type') === 'header' ? 'header' : (section.getAttribute('data-id') || section.getAttribute('data-elementor-type'))) : undefined;
			var city = MASTERCLASS_POPUPS[pid];
			lastCta = { popup_id: pid, focus_area: focus, t: Date.now() };
			push('registration_cta_click', {
				popup_id: pid, cta_text: clean(a.textContent).slice(0, 100), cta_location: loc,
				registration_category: city ? 'Masterclass' : undefined, masterclass_city: city, focus_area: focus,
				form_type: city ? 'masterclass_registration' : 'summit_registration'
			});
			return;
		}
		var url;
		try { url = new URL(href, location.href); } catch (err) { return; }
		if (/^(https?:|whatsapp:)$/.test(url.protocol) && (/(^|\.)wa\.me$|whatsapp\.com$/i.test(url.hostname) || url.protocol === 'whatsapp:')) {
			push('whatsapp_click', { link_url: url.origin + url.pathname, link_domain: url.hostname, link_text: clean(a.textContent).slice(0, 100) });
		} else if (/^https?:$/.test(url.protocol) && url.hostname && url.hostname !== location.hostname) {
			push('outbound_link_click', { link_url: url.origin + url.pathname, link_domain: url.hostname, link_text: clean(a.textContent || a.getAttribute('aria-label')).slice(0, 100) });
		}
	}, true);

	/* ---------- popups ---------- */
	var lastShow = {};
	function onPopupShow(id) {
		id = parseInt(id, 10);
		var modal = document.getElementById('elementor-popup-modal-' + id);
		if (!modal || !modal.querySelector('form')) { return; } // only registration popups
		if (lastShow[id] && Date.now() - lastShow[id] < 800) { return; } // ignore double signals
		lastShow[id] = Date.now();
		modal.querySelectorAll('form').forEach(function (f) { delete f.__spStarted; });
		var city = MASTERCLASS_POPUPS[id];
		var focus = lastCta && lastCta.popup_id === id && Date.now() - lastCta.t < 5000 ? lastCta.focus_area : undefined;
		push('registration_popup_open', {
			popup_id: id,
			registration_category: city ? 'Masterclass' : activeTabCategory(modal),
			masterclass_city: city, focus_area: focus,
			form_type: city ? 'masterclass_registration' : 'summit_registration'
		});
		if (city) {
			push('masterclass_city_select', { popup_id: id, registration_category: 'Masterclass', masterclass_city: city, form_type: 'masterclass_registration' });
		}
	}
	function bindPopups() {
		if (window.jQuery) {
			window.jQuery(window.document).on('elementor/popup/show', function (e, id) { onPopupShow(id); });
		}
	}
	if (window.jQuery) { bindPopups(); } else { document.addEventListener('DOMContentLoaded', bindPopups); }

	/* ---------- registration type tabs ---------- */
	document.addEventListener('click', function (e) {
		var tab = e.target.closest && e.target.closest('[data-elementor-type="popup"] [role="tab"]');
		if (!tab) { return; }
		var cat = categoryFromText(tab.textContent);
		if (!cat || tab.getAttribute('aria-selected') === 'true') { return; } // already on that tab: no event
		push('registration_type_select', { popup_id: popupIdOf(tab), registration_category: cat, form_type: 'summit_registration' });
	}, true);

	/* ---------- form start / submit / success / error ---------- */
	function isRegForm(f) { return f && f.matches && f.matches('form[data-form-name]') && popupIdOf(f); }
	function onFirstInput(e) {
		var f = e.target.closest && e.target.closest('form');
		if (!isRegForm(f) || f.__spStarted) { return; }
		f.__spStarted = true;
		push('registration_form_start', formContext(f));
	}
	document.addEventListener('input', onFirstInput, true);
	document.addEventListener('change', onFirstInput, true);

	document.addEventListener('elementor/atomic-form/before-submit', function (e) {
		var f = e.target;
		if (!isRegForm(f) || f.__spPending) { return; }
		f.__spPending = Date.now();
		push('registration_form_submit', formContext(f));
		watchError(f);
	}, true);

	document.addEventListener('elementor/atomic-form/submit-success', function (e) {
		var f = e.target;
		if (!isRegForm(f) || !f.__spPending) { return; }
		var ctx = f.__spCtx || formContext(f);
		f.__spPending = 0; f.__spStarted = false;
		push('registration_success', ctx);
	}, true);

	function watchError(f) {
		f.__spCtx = formContext(f); // captured before Elementor resets the form on success
		if (f.__spObserver) { return; }
		f.__spObserver = new MutationObserver(function () {
			if (f.__spPending && f.classList.contains('form-state-error')) {
				var ctx = f.__spCtx || formContext(f);
				f.__spPending = 0;
				ctx.error_type = 'submission_failed';
				push('registration_error', ctx);
			}
		});
		f.__spObserver.observe(f, { attributes: true, attributeFilter: ['class'] });
	}

	/* ---------- focus areas ---------- */
	var lastFocus = null, lastPointer = 0;
	document.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('.js-focus-accordion summary')) { lastPointer = Date.now(); } }, true);
	document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.js-focus-accordion summary')) { lastPointer = Date.now(); } }, true);
	document.addEventListener('toggle', function (e) {
		var d = e.target;
		if (!d.matches || !d.matches('.js-focus-accordion details') || !d.open) { return; }
		var h = d.querySelector('summary h3');
		var name = h ? clean(h.textContent) : '';
		if (!name || name === lastFocus) { return; } // same track again: no duplicate
		if (!lastFocus && !lastPointer && document.readyState !== 'complete') { lastFocus = name; return; } // default open track on load
		lastFocus = name;
		push('focus_area_select', { focus_area: name, interaction: Date.now() - lastPointer < 1000 ? 'click' : 'hover' });
	}, true);

	/* ---------- scroll depth ---------- */
	var fired = {};
	function onScroll() {
		var doc = document.documentElement;
		var max = Math.max(doc.scrollHeight, document.body.scrollHeight) - window.innerHeight;
		if (max <= 0) { return; }
		var pct = (window.scrollY / max) * 100;
		SCROLL_MARKS.forEach(function (m) {
			if (!fired[m] && pct >= m) { fired[m] = true; push('scroll_depth', { percent_scrolled: m }); }
		});
	}
	var ticking = false;
	window.addEventListener('scroll', function () {
		if (ticking) { return; }
		ticking = true;
		setTimeout(function () { ticking = false; onScroll(); }, 200);
	}, { passive: true });
})();
</script>
		<?php
	},
	100
);
