add_action( 'wp_footer', function () {
    if ( is_admin() ) {
        return;
    }
    $markup = <<<'SHEPOWER_327_REPLACEMENT_EOF'
<style>
/* Speaker dossier drawer — open/close states */
.js-speaker-drawer.is-open {
  transform: translateX(0) !important;
  visibility: visible !important;
}
.js-drawer-overlay.is-open {
  opacity: 1 !important;
  visibility: visible !important;
}
body.she-power-drawer-lock {
  overflow: hidden;
}

/* Focus Areas: active panel swap */
.js-fa-panel.is-active {
  opacity: 1 !important;
  visibility: visible !important;
}

@media (prefers-reduced-motion: reduce) {
  .js-speaker-drawer,
  .js-drawer-overlay,
  .js-fa-panel,
  .js-fa-active-target,
  .js-speakers-progress-fill,
  .js-speaker-card img {
    transition: none !important;
  }
}
</style>
<script>
(function () {
  'use strict';

  /* ===================== Header: transparent-to-solid on scroll ===================== */
  var headerTargets = document.querySelectorAll('.js-header-bar, .js-header-text');
  function updateHeaderScroll() {
    var scrolled = window.scrollY > 48;
    headerTargets.forEach(function (el) {
      el.classList.toggle('is-scrolled', scrolled);
    });
  }
  if (headerTargets.length) {
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    updateHeaderScroll();
  }

  /* ===================== In-page nav anchors ===================== */
  // The current V4-atomic sections carry no real HTML id attribute, so
  // "#about" / "#speakers" etc. links can't rely on native anchor scrolling.
  // Map each hash to the matching top-level section's stable Elementor
  // data-id and scroll to it ourselves.
  var SECTION_ANCHORS = {
    hero: '563dd5ab',
    highlights: '4f4c8267',
    about: 'b9084dd',
    'focus-areas': '3e927bd9',
    speakers: '2ed884b',
    legacy: '6e3e798f',
    contact: '11ecbfcd'
  };

  function scrollToAnchor(hash) {
    var dataId = SECTION_ANCHORS[hash];
    if (!dataId) return false;
    var target = document.querySelector('[data-id="' + dataId + '"]');
    if (!target) return false;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href*="#"]');
    if (!link) return;
    var url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (err) {
      return;
    }
    // Don't compare pathnames: the same homepage is reachable at both "/"
    // and "/home/" (its real permalink), so nav links built with the full
    // permalink would otherwise mismatch the "/" the visitor is actually on
    // and fall through to a full page reload instead of an in-page scroll.
    // If the hash matches a section on the current page, scroll there
    // regardless of which equivalent path the link points at.
    var hash = url.hash.replace('#', '');
    if (scrollToAnchor(hash)) e.preventDefault();
  });

  if (window.location.hash) {
    setTimeout(function () { scrollToAnchor(window.location.hash.replace('#', '')); }, 150);
  }

  /* ===================== Speaker dossier drawer ===================== */
  var overlay = document.querySelector('.js-drawer-overlay');
  var lastFocused = null;

  function closeAllDrawers() {
    document.querySelectorAll('.js-speaker-drawer').forEach(function (d) {
      d.classList.remove('is-open');
    });
    if (overlay) overlay.classList.remove('is-open');
    document.body.classList.remove('she-power-drawer-lock');
    var toFocus = lastFocused;
    lastFocused = null;
    if (toFocus && typeof toFocus.focus === 'function') toFocus.focus();
  }

  function openDrawer(drawer, trigger) {
    if (!drawer) return;
    document.querySelectorAll('.js-speaker-drawer').forEach(function (d) {
      if (d !== drawer) d.classList.remove('is-open');
    });
    lastFocused = trigger || null;
    drawer.classList.add('is-open');
    if (overlay) overlay.classList.add('is-open');
    document.body.classList.add('she-power-drawer-lock');
    var closeBtn = drawer.querySelector('.js-drawer-close');
    if (closeBtn) closeBtn.focus();
  }

  function isAnyDrawerOpen() {
    return !!document.querySelector('.js-speaker-drawer.is-open');
  }

  /* ===================== Focus Areas: list + sticky panel ===================== */
  var faRows = Array.prototype.slice.call(document.querySelectorAll('.js-fa-row'));
  var faPanels = Array.prototype.slice.call(document.querySelectorAll('.js-fa-panel'));
  var currentFaIndex = 0;
  var faPanelTimer = null;
  var faReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FA_PANEL_EXIT_MS = faReducedMotion ? 0 : 350; // matches the .js-fa-panel opacity transition duration

  function setFaRowActive(i) {
    faRows.forEach(function (row, idx) {
      row.querySelectorAll('.js-fa-active-target').forEach(function (el) {
        el.classList.toggle('is-active', idx === i);
      });
    });
  }

  function setFaPanelActive(i) {
    faPanels.forEach(function (panel, idx) {
      panel.classList.toggle('is-active', idx === i);
    });
  }

  // Row highlight switches immediately; the panel's previous image/content
  // fully fades out before the next one fades in, so they never overlap.
  function setFaActive(i) {
    if (i === currentFaIndex) return;
    currentFaIndex = i;
    setFaRowActive(i);

    if (faPanelTimer) {
      clearTimeout(faPanelTimer);
      faPanelTimer = null;
    }
    faPanels.forEach(function (panel) { panel.classList.remove('is-active'); });

    faPanelTimer = setTimeout(function () {
      setFaPanelActive(i);
      faPanelTimer = null;
    }, FA_PANEL_EXIT_MS);
  }

  faRows.forEach(function (row, idx) {
    row.addEventListener('mouseenter', function () { setFaActive(idx); });
    row.addEventListener('focus', function () { setFaActive(idx); });
    row.addEventListener('click', function () { setFaActive(idx); });
  });

  if (faRows.length) {
    setFaRowActive(0);
    setFaPanelActive(0);
  }

  /* ===================== Focus Areas: exclusive mobile/tablet accordion ===================== */
  // Each accordion instance is repeated per loop item, so Elementor's own
  // "max expanded: one" setting can't coordinate across them. Native <details>
  // fires a "toggle" event we use instead to close every other item.
  var faMobileItems = Array.prototype.slice.call(document.querySelectorAll('.js-fa-mobile-item'));
  faMobileItems.forEach(function (details) {
    details.addEventListener('toggle', function () {
      if (!details.open) return;
      faMobileItems.forEach(function (other) {
        if (other !== details) other.open = false;
      });
    });
  });

  /* ===================== Speakers: drag-to-scroll track ===================== */
  var track = document.querySelector('.js-speakers-track');
  var dragState = { isDown: false, startX: 0, scrollLeft: 0, hasMoved: false };

  if (track) {
    track.addEventListener('pointerdown', function (e) {
      dragState.isDown = true;
      dragState.startX = e.clientX;
      dragState.scrollLeft = track.scrollLeft;
      dragState.hasMoved = false;
      track.style.cursor = 'grabbing';
    });

    track.addEventListener('pointermove', function (e) {
      if (!dragState.isDown) return;
      var delta = e.clientX - dragState.startX;
      if (Math.abs(delta) > 6) dragState.hasMoved = true;
      track.scrollLeft = dragState.scrollLeft - delta;
    });

    function endDrag() {
      dragState.isDown = false;
      track.style.cursor = 'grab';
    }
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointerleave', endDrag);

    function updateProgress() {
      var fill = document.querySelector('.js-speakers-progress-fill');
      if (!fill) return;
      var maxScroll = track.scrollWidth - track.clientWidth;
      var pct = maxScroll > 0 ? Math.min(1, Math.max(0, track.scrollLeft / maxScroll)) : 0;
      fill.style.width = Math.max(12, pct * 100) + '%';
    }
    track.addEventListener('scroll', updateProgress);
    updateProgress();

    function stepScroll(dir) {
      var step = Math.max(320, track.clientWidth * 0.72);
      track.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
    var prevBtn = document.querySelector('.js-speakers-prev');
    var nextBtn = document.querySelector('.js-speakers-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { stepScroll(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepScroll(1); });
  }

  /* ===================== Sequential speaker numbering ===================== */
  document.querySelectorAll('.js-speaker-number').forEach(function (el, idx) {
    el.textContent = String(idx + 1).padStart(2, '0');
  });

  /* ===================== Sequential Old Editions numbering ===================== */
  // The Legacy section is now a static stepped grid (matching the Hima reference),
  // not a carousel, so there is no drag-scroll/prev-next track to wire up here.
  document.querySelectorAll('.js-legacy-number').forEach(function (el, idx) {
    el.textContent = 'Edition ' + String(idx + 1).padStart(2, '0');
  });

  /* ===================== Sequential Focus Area numbering ===================== */
  // "number" ACF field is empty on every focus-area post, so these are filled
  // positionally (same order the collection-loop queries render in) rather
  // than left blank or invented. Desktop list, mobile accordion and the new
  // desktop sticky panel each carry their own repeated template node, so each
  // gets numbered from its own NodeList (not a shared running counter).
  document.querySelectorAll('[data-interaction-id="6e19ba57"]').forEach(function (el, idx) {
    el.textContent = String(idx + 1).padStart(2, '0');
  });
  document.querySelectorAll('[data-interaction-id="55813de7"]').forEach(function (el, idx) {
    el.textContent = String(idx + 1).padStart(2, '0');
  });
  document.querySelectorAll('[data-interaction-id="45a98e1c"]').forEach(function (el, idx) {
    el.textContent = 'TRACK ' + String(idx + 1).padStart(2, '0');
  });

  /* ===================== Older Editions: category, location & real photo ===================== */
  // The "attendees"/"location" ACF fields are empty on every edition post, and this
  // WordPress install has no ability to write ACF meta from here, so this real,
  // user-supplied copy (not invented) is filled in positionally, same pattern as
  // the numbering above. Order matches the loop's own orderby (post_date asc).
  var LEGACY_CATEGORIES = ['Intimate Leadership Salon', 'Multi-Track Forum', 'Roundtable Convergence', 'Full-House Plenary'];
  var LEGACY_LOCATIONS = ['Fort Kochi, Kerala', 'Ernakulam, Kochi', 'Bolgatty, Kochi', 'Kochi, Kerala'];
  // Only Edition 03 ("Collaborative Momentum") has a real uploaded photo so far;
  // the rest keep the card's existing neutral navy placeholder fill rather than
  // a fabricated or duplicated photo.
  var LEGACY_PHOTOS = [null, null, 'https://shepower.in/wp-content/uploads/2026/11/mcp-upload-10.jpg', null];

  document.querySelectorAll('[data-interaction-id="3df47a3b"]').forEach(function (el, idx) {
    el.textContent = LEGACY_CATEGORIES[idx] || '';
  });
  document.querySelectorAll('[data-interaction-id="6dc0080e"]').forEach(function (el, idx) {
    el.textContent = LEGACY_LOCATIONS[idx] || '';
  });
  document.querySelectorAll('[data-interaction-id="641ca541"]').forEach(function (el, idx) {
    var url = LEGACY_PHOTOS[idx];
    if (url) {
      el.src = url;
      el.style.objectFit = 'cover';
      el.style.width = '100%';
      el.style.height = '100%';
    }
  });

  /* ===================== Click delegation ===================== */
  document.addEventListener('click', function (e) {
    var spCard = e.target.closest('.js-speaker-card');
    if (spCard) {
      if (dragState.hasMoved) return;
      var spDrawer = spCard.parentElement.querySelector('.js-speaker-drawer');
      openDrawer(spDrawer, spCard);
      return;
    }

    if (e.target.closest('.js-drawer-close')) {
      closeAllDrawers();
      return;
    }

    if (e.target === overlay) {
      closeAllDrawers();
      return;
    }

    if (e.target.closest('.js-drawer-register')) {
      closeAllDrawers();
      return;
    }

    var faRegisterBtn = e.target.closest('.js-fa-register-track');
    if (faRegisterBtn) {
      var activeRow = faRows[currentFaIndex];
      var pendingTrack = null;
      if (activeRow) {
        var h3 = activeRow.querySelector('h3');
        if (h3) pendingTrack = h3.textContent.trim().toLowerCase();
      }
      if (pendingTrack) {
        setTimeout(function () {
          var popupEl = document.querySelector('.elementor-popup-modal');
          if (!popupEl) return;
          var select = popupEl.querySelector('select');
          if (!select) return;
          Array.prototype.forEach.call(select.options, function (opt) {
            var optText = opt.textContent.toLowerCase().replace(/^\d+\s*[—-]\s*/, '').trim();
            if (optText === pendingTrack || optText.indexOf(pendingTrack) !== -1 || pendingTrack.indexOf(optText) !== -1) {
              select.value = opt.value;
            }
          });
        }, 60);
      }
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isAnyDrawerOpen()) {
      closeAllDrawers();
    }
  });

  /* Simple focus trap inside whichever speaker drawer is open */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var openDrawerEl = document.querySelector('.js-speaker-drawer.is-open');
    if (!openDrawerEl) return;
    var focusable = openDrawerEl.querySelectorAll('button, a[href], select, textarea, input, [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
})();
</script>

SHEPOWER_327_REPLACEMENT_EOF;
    echo $markup;
} );