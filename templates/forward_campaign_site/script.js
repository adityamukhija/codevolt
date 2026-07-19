/* ═══════════════════════════════════════════════════════
   DESHMUKH FOR WARD 12 — script.js
   Mobile nav toggle, smooth scroll, volunteer form confirmation,
   donate amount selection. Demonstration template only.
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── MOBILE NAV TOGGLE ── */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ── SMOOTH SCROLL FOR ANCHOR LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId.length <= 1) return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var navbarHeight = document.querySelector('.navbar') ? document.querySelector('.navbar').offsetHeight : 0;
        var demoBannerHeight = document.querySelector('.demo-banner') ? document.querySelector('.demo-banner').offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - demoBannerHeight - 12;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ── VOLUNTEER FORM CONFIRMATION ── */
  var volunteerForm = document.getElementById('volunteerForm');
  var formConfirmation = document.getElementById('formConfirmation');

  if (volunteerForm && formConfirmation) {
    volunteerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      formConfirmation.textContent = 'Thank you for stepping up!';
      formConfirmation.classList.add('show');
      volunteerForm.reset();

      setTimeout(function () {
        formConfirmation.classList.remove('show');
      }, 5000);
    });
  }

  /* ── DONATE AMOUNT SELECTION ── */
  var donateAmounts = document.getElementById('donateAmounts');
  var donateSelected = document.getElementById('donateSelected');
  var donateSubmit = document.getElementById('donateSubmit');

  if (donateAmounts && donateSelected) {
    var amountButtons = donateAmounts.querySelectorAll('.amount-btn');

    amountButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        amountButtons.forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');

        var amount = btn.getAttribute('data-amount');
        if (amount === 'custom') {
          donateSelected.textContent = 'Custom amount selected';
        } else {
          donateSelected.textContent = 'Selected amount: ₹' + Number(amount).toLocaleString('en-IN');
        }
      });
    });
  }

  if (donateSubmit && donateSelected) {
    donateSubmit.addEventListener('click', function () {
      var selected = donateAmounts.querySelector('.amount-btn.selected');
      if (!selected) {
        donateSelected.textContent = 'Please select an amount first';
        return;
      }
      donateSelected.textContent = 'Thank you for supporting the campaign! (demo only, no payment processed)';
    });
  }

  /* ── BACK TO TOP BUTTON ── */
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
