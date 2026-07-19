// ============ VANTAGE LOGISTICS — script.js ============

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile nav toggle ---------- */
  var hamburger = document.getElementById('hamburger');
  var mainNav = document.getElementById('mainNav');

  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile nav when a link is clicked
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var headerOffset = 84;
      var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  /* ---------- Lead capture form ---------- */
  var leadForm = document.getElementById('leadForm');
  var formConfirmation = document.getElementById('formConfirmation');

  if (leadForm && formConfirmation) {
    leadForm.addEventListener('submit', function (e) {
      e.preventDefault();

      formConfirmation.textContent = "Thanks, we'll be in touch within 1 business day.";
      formConfirmation.classList.add('show');

      leadForm.reset();

      setTimeout(function () {
        formConfirmation.classList.remove('show');
      }, 6000);
    });
  }

  /* ---------- Stats count-up animation on scroll into view ---------- */
  var statNumbers = document.querySelectorAll('.stat-number');

  if (statNumbers.length && 'IntersectionObserver' in window) {
    var animated = new WeakSet();

    var countUp = function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      var decimals = parseInt(el.getAttribute('data-decimal') || '0', 10);
      var duration = 1600;
      var startTime = null;

      var step = function (timestamp) {
        if (startTime === null) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = target * eased;

        el.textContent = current.toFixed(decimals) + suffix;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toFixed(decimals) + suffix;
        }
      };

      requestAnimationFrame(step);
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !animated.has(entry.target)) {
          animated.add(entry.target);
          countUp(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statNumbers.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  var siteHeader = document.getElementById('siteHeader');

  if (siteHeader) {
    var updateHeaderState = function () {
      if (window.scrollY > 10) {
        siteHeader.style.boxShadow = '0 4px 20px rgba(11, 31, 58, 0.08)';
      } else {
        siteHeader.style.boxShadow = 'none';
      }
    };

    window.addEventListener('scroll', updateHeaderState, { passive: true });
    updateHeaderState();
  }

});
