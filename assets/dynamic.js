/* ============================================================
   CodeVolt — dynamic data layer.
   Fetches from Supabase and updates the DOM on each page.
   Falls back to hardcoded HTML when sb is not configured.
   ============================================================ */
(async function () {
  if (!window.sb) return;

  const page = document.body.dataset.screenLabel || '';

  function esc(s) {
    const d = document.createElement('div');
    d.textContent = String(s || '');
    return d.innerHTML;
  }

  async function q(table, opts) {
    try {
      let req = window.sb.from(table).select('*');
      if (opts && opts.order)  req = req.order(opts.order, { ascending: true });
      if (opts && opts.limit)  req = req.limit(opts.limit);
      const { data, error } = await req;
      if (error) return null;
      return data;
    } catch { return null; }
  }

  async function getSettings() {
    try {
      const { data } = await window.sb.from('site_settings').select('*');
      const map = {};
      (data || []).forEach(r => { map[r.key] = r.value; });
      return map;
    } catch { return {}; }
  }

  // ---- Availability pill ----
  function updateAvail(s) {
    const open = s.availability_open !== 'false';
    const text = s.availability_text || '2 slots for July';
    document.querySelectorAll('.avail').forEach(el => {
      el.innerHTML = `<span class="dot" style="${open ? '' : 'background:#6a7585;box-shadow:none;'}"></span>${esc(text)}`;
    });
    const subs = document.querySelectorAll('.cc-sub');
    if (s.availability_sub) {
      subs.forEach(el => {
        if (el.previousElementSibling && el.previousElementSibling.querySelector('.avail')) {
          el.textContent = s.availability_sub;
        }
      });
    }
  }

  // ---- Home: services teaser ----
  function renderSvcGrid(services) {
    const grid = document.querySelector('.svc-grid');
    if (!grid || !services || !services.length) return;
    grid.innerHTML = services.slice(0, 6).map((svc, i) => {
      const accent = svc.audience === 'Startup' ? ' accent' : '';
      const tags = (svc.tags || []).map(t => `<span>${esc(t)}</span>`).join('');
      return `
        <a class="svc-card card-hover reveal in" href="services.html">
          <div class="svc-no${accent}">${esc(svc.number)}</div>
          <h3>${esc(svc.title)}</h3>
          <p>${esc(svc.description)}</p>
          <div class="tags">${tags}</div>
        </a>`;
    }).join('');
  }

  // ---- Home: work teaser rows ----
  function renderWorkRows(projects) {
    const list = document.querySelector('.work-list');
    if (!list || !projects || !projects.length) return;
    list.innerHTML = projects.slice(0, 3).map((p, i) => {
      const thumb = p.image_url
        ? `<img class="work-thumb" src="${esc(p.image_url)}" alt="${esc(p.title)}" loading="lazy">`
        : `<div class="ph work-thumb" data-label="${esc(p.category)}"></div>`;
      return `
        <a class="work-row card-hover reveal in" href="work.html">
          <div class="work-meta">
            <span class="work-idx">0${i + 1}</span>
            <span class="work-cat">${esc(p.category)}</span>
          </div>
          <div>
            <h3 class="work-name">${esc(p.title)}</h3>
            <p class="work-desc">${esc(p.description)}</p>
          </div>
          ${thumb}
        </a>`;
    }).join('');
  }

  // ---- Home: testimonials ----
  function renderTestimonials(testimonials) {
    const grid = document.querySelector('.quotes');
    if (!grid || !testimonials || !testimonials.length) return;
    grid.innerHTML = testimonials.map((t, i) => `
      <figure class="quote reveal in">
        <blockquote>${esc(t.quote)}</blockquote>
        <figcaption>
          <span class="q-name">${esc(t.name)}</span>
          <span class="q-role">${esc(t.role)}</span>
        </figcaption>
      </figure>`).join('');
  }

  // ---- Work page: case grid ----
  function renderCaseGrid(projects) {
    const grid = document.querySelector('.case-grid');
    if (!grid || !projects || !projects.length) return;
    grid.innerHTML = projects.map((p, i) => {
      const wide = p.featured ? ' wide' : '';
      const thumb = p.image_url
        ? `<img class="case-thumb" src="${esc(p.image_url)}" alt="${esc(p.title)}" loading="lazy">`
        : `<div class="ph case-thumb" data-label="${esc(p.category)}"></div>`;
      const metrics = (p.metrics || []).map(m => `
        <div class="metric">
          <div class="m-num"><span class="text-teal">${esc(m.num)}</span></div>
          <div class="m-label">${esc(m.label)}</div>
        </div>`).join('');
      const stack = (p.tech_stack || []).map(t => `<span>${esc(t)}</span>`).join('');
      return `
        <article class="case-card${wide} reveal in">
          ${thumb}
          <div class="case-body">
            <div class="case-top">
              <span class="case-cat">${esc(p.category)}</span>
              <span class="case-year">${esc(p.year)}</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
            ${metrics ? `<div class="case-metrics">${metrics}</div>` : ''}
            ${stack ? `<div class="case-stack">${stack}</div>` : ''}
          </div>
        </article>`;
    }).join('');
  }

  // ---- Services page: detail grid ----
  function renderSvc2Grid(services) {
    const grid = document.querySelector('.svc2-grid');
    if (!grid || !services || !services.length) return;
    const audienceClass = { Business: 'biz', Startup: 'startup', Both: 'both' };
    grid.innerHTML = services.map(svc => {
      const bc = audienceClass[svc.audience] || 'biz';
      const features = (svc.features || []).map(f => `<li>${esc(f)}</li>`).join('');
      const tags = (svc.tags || []).map(t => `<span>${esc(t)}</span>`).join('');
      return `
        <div class="svc2 reveal in">
          <div class="svc2-top">
            <span class="svc2-no">${esc(svc.number)}</span>
            <span class="badge ${bc}">${esc(svc.audience)}</span>
          </div>
          <h3>${esc(svc.title)}</h3>
          <p>${esc(svc.description)}</p>
          <ul>${features}</ul>
          <div class="svc2-foot">
            <span class="svc2-price from">&#8377;${esc(svc.price)}<small>${esc(svc.price_label)}</small></span>
            <span class="tags">${tags}</span>
          </div>
        </div>`;
    }).join('');
  }

  // ---- Services page: pricing grid ----
  function renderPricingGrid(packages) {
    const grid = document.querySelector('.pricing-grid');
    if (!grid || !packages || !packages.length) return;
    grid.innerHTML = packages.map((pkg, i) => {
      const feat = pkg.featured ? ' feat' : '';
      const flag = pkg.featured ? '<div class="price-flag">Most popular</div>' : '';
      const features = (pkg.features || []).map(f => `<li>${esc(f)}</li>`).join('');
      const btnClass = pkg.featured ? 'btn btn-primary' : 'btn btn-ghost';
      const btnInner = pkg.featured ? `<span>${esc(pkg.cta_label)}</span>` : esc(pkg.cta_label);
      return `
        <div class="price-card${feat} reveal in" style="transition-delay:${i * 0.09}s">
          ${flag}
          <div class="price-name">${esc(pkg.name)}</div>
          <div class="price-amt"><span class="cur">&#8377;</span>${esc(pkg.price)}<small>${esc(pkg.price_label)}</small></div>
          <p>${esc(pkg.description)}</p>
          <ul>${features}</ul>
          <a class="${btnClass}" href="../contact.html">${btnInner}</a>
        </div>`;
    }).join('');
  }

  // ---- Run ----
  const settings = await getSettings();
  if (Object.keys(settings).length) updateAvail(settings);

  if (page === 'Home') {
    const [projects, services, testimonials] = await Promise.all([
      q('projects',     { order: 'sort_order', limit: 3 }),
      q('services',     { order: 'sort_order', limit: 6 }),
      q('testimonials', { order: 'sort_order' }),
    ]);
    if (projects     && projects.length)     renderWorkRows(projects);
    if (services     && services.length)     renderSvcGrid(services);
    if (testimonials && testimonials.length) renderTestimonials(testimonials);
  }

  if (page === 'Work') {
    const projects = await q('projects', { order: 'sort_order' });
    if (projects && projects.length) renderCaseGrid(projects);
  }

  if (page === 'Services') {
    const [services, packages] = await Promise.all([
      q('services', { order: 'sort_order' }),
      q('pricing',  { order: 'sort_order' }),
    ]);
    if (services && services.length) renderSvc2Grid(services);
    if (packages && packages.length) renderPricingGrid(packages);
  }

})();
