/* ============================================================
   SMIU Events Portal — main.js
   Global UI helpers: navbar, smooth scroll, society modal pre-fill
   ============================================================ */

'use strict';

/* ============================================================
   1. ACTIVE NAVBAR LINK HIGHLIGHTER
   Compares window.location.pathname with each nav link's href
   and adds the Bootstrap `active` class accordingly.
   ============================================================ */

function highlightActiveNavLink() {
  var currentPath = window.location.pathname;

  /* Normalise: strip trailing slash, convert backslashes (Windows) */
  currentPath = currentPath.replace(/\\/g, '/').replace(/\/$/, '');

  /* Get just the filename portion (e.g. 'events.html') */
  var currentFile = currentPath.split('/').pop() || 'index.html';

  var navLinks = document.querySelectorAll('.site-navbar .nav-link');

  navLinks.forEach(function(link) {
    var href = link.getAttribute('href') || '';

    /* Strip query string and hash */
    var hrefClean = href.split('?')[0].split('#')[0];
    var hrefFile  = hrefClean.split('/').pop() || 'index.html';

    /* Match on filename; treat empty href as home */
    var isActive = false;

    if (hrefFile === currentFile) {
      isActive = true;
    }

    /* Special case: root or index */
    if (
      (currentFile === '' || currentFile === 'index.html') &&
      (hrefFile === '' || hrefFile === 'index.html')
    ) {
      isActive = true;
    }

    if (isActive) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

/* ============================================================
   2. SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================================ */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(evt) {
      var targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      var target = document.querySelector(targetId);
      if (!target) return;

      evt.preventDefault();

      /* Account for sticky navbar height */
      var navbar     = document.querySelector('.site-navbar');
      var navbarH    = navbar ? navbar.offsetHeight : 72;
      var targetTop  = target.getBoundingClientRect().top + window.pageYOffset - navbarH - 16;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   3. NAVBAR SCROLL BEHAVIOUR
   Adds `.scrolled` class to navbar when page is scrolled > 10px
   (triggers subtle box-shadow defined in style.css).
   ============================================================ */

function initNavbarScroll() {
  var navbar = document.querySelector('.site-navbar');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* Run once on load in case page is already scrolled */
  onScroll();
}

/* ============================================================
   4. SOCIETY MODAL PRE-FILL
   When a "Join Society" button is clicked, reads the
   `data-society` attribute and pre-fills the society name
   into the modal title and a hidden/text input.
   ============================================================ */

function initSocietyModalPrefill() {
  /* Listen for all Join Society buttons — both existing and
     any dynamically rendered after DOMContentLoaded.         */
  document.addEventListener('click', function(evt) {
    var btn = evt.target.closest('[data-society]');
    if (!btn) return;

    var societyName = btn.getAttribute('data-society');
    if (!societyName) return;

    /* Update modal title element */
    var titleEl = document.getElementById('societyModalTitle');
    if (titleEl) titleEl.textContent = societyName;

    /* Update a read-only text field showing society name */
    var societyInput = document.getElementById('societyDisplayName');
    if (societyInput) societyInput.value = societyName;

    /* Update a hidden field if present */
    var hiddenInput = document.getElementById('societyHiddenName');
    if (hiddenInput) hiddenInput.value = societyName;
  });
}

/* ============================================================
   5. BOOTSTRAP TOOLTIP INITIALISATION
   Activates all elements with data-bs-toggle="tooltip".
   ============================================================ */

function initTooltips() {
  if (!window.bootstrap) return;

  var tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipEls.forEach(function(el) {
    new bootstrap.Tooltip(el, { trigger: 'hover focus' });
  });
}

/* ============================================================
   6. BACK-TO-TOP BUTTON (optional helper)
   Shows a floating button after scrolling 400px.
   The button must exist in HTML with id="backToTop".
   ============================================================ */

function initBackToTop() {
  var btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   7. ALERT DISMISS
   Closes any .alert with a [data-dismiss-alert] button.
   Supplements Bootstrap's built-in dismiss for custom alerts.
   ============================================================ */

function initAlertDismiss() {
  document.addEventListener('click', function(evt) {
    var btn = evt.target.closest('[data-dismiss-alert]');
    if (!btn) return;

    var targetId = btn.getAttribute('data-dismiss-alert');
    var alert    = targetId ? document.getElementById(targetId) : btn.closest('.success-alert, .alert');
    if (alert) {
      alert.style.display = 'none';
    }
  });
}

/* ============================================================
   8. NAVBAR MOBILE MENU AUTO-CLOSE
   Closes the Bootstrap collapsed navbar when a nav-link is
   clicked (useful on single-page or anchor-link navigation).
   ============================================================ */

function initMobileNavAutoClose() {
  var navbarCollapse = document.querySelector('.navbar-collapse');
  if (!navbarCollapse || !window.bootstrap) return;

  var bsCollapse = null;

  navbarCollapse.querySelectorAll('.nav-link').forEach(function(link) {
    link.addEventListener('click', function() {
      /* Only collapse when menu is expanded (small screens) */
      if (navbarCollapse.classList.contains('show')) {
        if (!bsCollapse) {
          bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
        }
        bsCollapse.hide();
      }
    });
  });
}

/* ============================================================
   DOMContentLoaded — bootstrap all helpers
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {
  highlightActiveNavLink();
  initSmoothScroll();
  initNavbarScroll();
  initSocietyModalPrefill();
  initTooltips();
  initBackToTop();
  initAlertDismiss();
  initMobileNavAutoClose();
});
