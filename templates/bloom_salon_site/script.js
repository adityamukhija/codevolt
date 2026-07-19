/* ═══════════════════════════════════════════════════════
   BLOOM SALON & SPA — Script
   Mobile nav toggle, smooth scroll, booking form confirmation
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── MOBILE NAV TOGGLE ── */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('mobile-active');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('mobile-active');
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
        var navbar = document.querySelector('.navbar');
        var offset = navbar ? navbar.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset + 1;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ── BOOKING FORM CONFIRMATION ── */
  var bookingForm = document.getElementById('bookingForm');
  var confirmation = document.getElementById('formConfirmation');

  if (bookingForm && confirmation) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameField = document.getElementById('fname');
      var firstName = nameField && nameField.value ? nameField.value.trim().split(' ')[0] : '';
      var message = firstName
        ? 'Thanks, ' + firstName + '! We\'ll call you shortly to confirm your appointment.'
        : 'Thanks! We\'ll call you to confirm.';

      confirmation.textContent = message;
      confirmation.classList.add('show');

      bookingForm.reset();

      setTimeout(function () {
        confirmation.classList.remove('show');
      }, 6000);
    });
  }

});
