/* ============================================================
   CodeVolt — Shared site behaviour: cursor, mobile menu,
   loader/page-transition, reveals, count-up, scroll-progress,
   parallax, and the 2D scroll surge effect.
   ============================================================ */
(function () {

  // ---- voltage loader + page transitions ----
  const loader = document.getElementById('voltLoader');
  if (loader) {
    const hide = () => loader.classList.add('done');
    if (document.readyState === 'complete') setTimeout(hide, 650);
    else window.addEventListener('load', () => setTimeout(hide, 650));
    setTimeout(hide, 2200);

    document.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href) return;
      const external = a.target === '_blank' || /^(#|https?:|mailto:|tel:|wa\.me)/.test(href) || href.startsWith('//');
      if (external) return;
      if (/\.html($|[?#])/.test(href) || href === '/') {
        e.preventDefault();
        loader.classList.remove('done');
        setTimeout(() => { window.location.href = href; }, 620);
      }
    });
    window.addEventListener('pageshow', (e) => { if (e.persisted) hide(); });
  }

  // ---- custom cursor ----
  const cur = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (cur && ring && fine) {
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      cur.style.left = mx + 'px'; cur.style.top = my + 'px';
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    const hot = 'a, button, .card-hover, input, textarea, select, [data-cursor]';
    document.querySelectorAll(hot).forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-grow'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-grow'));
    });
  }

  // ---- mobile menu ----
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => document.body.classList.toggle('menu-open'));
    document.querySelectorAll('.mobile-menu a').forEach((a) =>
      a.addEventListener('click', () => document.body.classList.remove('menu-open')));
  }

  // ---- scroll reveals ----
  const items = document.querySelectorAll('.reveal');
  if (items.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));

    const revealInView = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      items.forEach((el) => {
        if (el.classList.contains('in')) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.95 && r.bottom > 0) { el.classList.add('in'); io.unobserve(el); }
      });
    };
    requestAnimationFrame(revealInView);
    window.addEventListener('load', revealInView);
    setTimeout(revealInView, 300);
    window.addEventListener('scroll', revealInView, { passive: true });
    setTimeout(() => items.forEach((el) => el.classList.add('in')), 2600);
  }

  // ---- year stamp ----
  document.querySelectorAll('[data-year]').forEach((el) => el.textContent = new Date().getFullYear());

  // ---- count-up stats ----
  const nums = document.querySelectorAll('[data-count]');
  if (nums.length) {
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target, target = parseFloat(el.dataset.count), dur = 1200, t0 = performance.now();
        (function tick(now) {
          const p = Math.min((now - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
        io2.unobserve(el);
      });
    }, { threshold: 0.6 });
    nums.forEach((n) => io2.observe(n));
  }

  // ---- scroll progress bar + heading parallax ----
  const prog = document.createElement('div');
  prog.className = 'scroll-prog';
  document.body.appendChild(prog);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heads = reduced ? [] : Array.from(document.querySelectorAll('.section-head h2'));
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const st = window.scrollY || document.documentElement.scrollTop;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const p = docH > 0 ? Math.min(Math.max(st / docH, 0), 1) : 0;
      prog.style.width = (p * 100) + '%';
      const vh = window.innerHeight;
      heads.forEach((h) => {
        const r = h.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const prog2 = (r.top - vh) / (vh + r.height);
        h.style.transform = 'translateY(' + (prog2 * 26).toFixed(1) + 'px)';
      });
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

})();
