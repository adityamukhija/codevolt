/* ============================================================
   CodeVolt Admin — dashboard logic
   ============================================================ */
(async function () {

  // ---- Auth guard ----
  if (!window.sb) {
    document.getElementById('section-content').innerHTML =
      '<div class="loading-state" style="color:#ff4d6a">Supabase not configured. Update assets/supabase-client.js.</div>';
    return;
  }

  const { data: { session } } = await window.sb.auth.getSession();
  if (!session) { window.location.href = 'index.html'; return; }

  // ---- State ----
  let currentSection = 'availability';
  let modalSaveHandler = null;

  // ---- Sidebar nav ----
  document.querySelectorAll('.sb-link').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.sb-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      showSection(link.dataset.section);
    });
  });

  document.getElementById('logoutBtn').addEventListener('click', async () => {
    await window.sb.auth.signOut();
    window.location.href = 'index.html';
  });

  // ---- Modal ----
  function openModal(title, bodyHTML, onSave) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHTML;
    modalSaveHandler = onSave;
    document.getElementById('modal').classList.remove('hidden');
  }
  function closeModal() {
    document.getElementById('modal').classList.add('hidden');
    document.getElementById('modal-body').innerHTML = '';
    modalSaveHandler = null;
  }
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-cancel').addEventListener('click', closeModal);
  document.getElementById('modal-save').addEventListener('click', () => {
    if (modalSaveHandler) modalSaveHandler();
  });
  document.getElementById('modal').addEventListener('click', e => {
    if (e.target === document.getElementById('modal')) closeModal();
  });

  // ---- Toast ----
  function toast(msg, type = 'success') {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.className = `toast ${type}`;
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 2800);
  }

  // ---- Helper: get form values ----
  function formVal(id)  { return (document.getElementById(id) || {}).value || ''; }
  function formCheck(id){ return (document.getElementById(id) || {}).checked || false; }

  function arrayInput(val) {
    return (val || '').split(',').map(s => s.trim()).filter(Boolean);
  }

  // ---- Section router ----
  function showSection(name) {
    currentSection = name;
    const map = {
      availability: loadAvailability,
      projects:     loadProjects,
      services:     loadServices,
      pricing:      loadPricing,
      testimonials: loadTestimonials,
    };
    (map[name] || (() => {}))();
  }

  // ============================================================
  // AVAILABILITY
  // ============================================================
  async function loadAvailability() {
    const el = document.getElementById('section-content');
    el.innerHTML = '<div class="loading-state">Loading…</div>';

    const { data } = await window.sb.from('site_settings').select('*');
    const s = {};
    (data || []).forEach(r => s[r.key] = r.value);
    const isOpen = s.availability_open !== 'false';

    el.innerHTML = `
      <div class="section-hd">
        <div><h2>Availability</h2><p>Controls the availability pill across the site.</p></div>
      </div>
      <div class="avail-form">
        <div class="avail-status">
          <div class="toggle-wrap" id="toggleWrap">
            <div class="toggle ${isOpen ? 'on' : ''}" id="toggleEl"></div>
            <span class="toggle-label" id="toggleLabel">${isOpen ? 'Open for projects' : 'Currently closed'}</span>
          </div>
        </div>
        <div class="field">
          <label>Pill text</label>
          <input id="av_text" type="text" value="${esc(s.availability_text || '')}">
        </div>
        <div class="field">
          <label>Sub-text (on contact page)</label>
          <input id="av_sub" type="text" value="${esc(s.availability_sub || '')}">
        </div>
        <div style="margin-top:1.5rem">
          <button class="btn-save" id="saveAvailBtn">Save changes</button>
        </div>
      </div>`;

    let open = isOpen;
    document.getElementById('toggleWrap').addEventListener('click', () => {
      open = !open;
      document.getElementById('toggleEl').classList.toggle('on', open);
      document.getElementById('toggleLabel').textContent = open ? 'Open for projects' : 'Currently closed';
    });

    document.getElementById('saveAvailBtn').addEventListener('click', async () => {
      const btn = document.getElementById('saveAvailBtn');
      btn.disabled = true; btn.textContent = 'Saving…';
      const upserts = [
        { key: 'availability_open', value: String(open), updated_at: new Date().toISOString() },
        { key: 'availability_text', value: formVal('av_text'), updated_at: new Date().toISOString() },
        { key: 'availability_sub',  value: formVal('av_sub'),  updated_at: new Date().toISOString() },
      ];
      const { error } = await window.sb.from('site_settings').upsert(upserts, { onConflict: 'key' });
      if (error) { toast(error.message, 'error'); }
      else { toast('Availability saved ✓'); }
      btn.disabled = false; btn.textContent = 'Save changes';
    });
  }

  // ============================================================
  // PROJECTS
  // ============================================================
  async function loadProjects() {
    const el = document.getElementById('section-content');
    el.innerHTML = '<div class="loading-state">Loading…</div>';

    const { data: projects } = await window.sb.from('projects').select('*').order('sort_order');

    el.innerHTML = `
      <div class="section-hd">
        <div><h2>Projects</h2><p>${(projects || []).length} case studies</p></div>
        <button class="btn-primary-sm" id="addProjectBtn">+ Add project</button>
      </div>
      <div class="item-list" id="projectsList">
        ${renderProjectsList(projects || [])}
      </div>`;

    document.getElementById('addProjectBtn').addEventListener('click', () => openProjectForm());
    bindProjectActions();
  }

  function renderProjectsList(projects) {
    if (!projects.length) return '<div class="empty-state">No projects yet. Add one to get started.</div>';
    return projects.map(p => `
      <div class="item-row" data-id="${p.id}">
        <div class="item-row-info">
          <div class="item-row-title">${esc(p.title)}</div>
          <div class="item-row-meta">${esc(p.category)} · ${esc(p.year)} ${p.featured ? '· <span style="color:var(--teal)">Featured</span>' : ''}</div>
        </div>
        <span class="vis-badge ${p.visible ? 'on' : 'off'}">${p.visible ? 'Visible' : 'Hidden'}</span>
        <div class="item-row-actions">
          <button class="btn-edit"   data-action="edit-project"   data-id="${p.id}">Edit</button>
          <button class="btn-delete" data-action="delete-project" data-id="${p.id}">Delete</button>
        </div>
      </div>`).join('');
  }

  function bindProjectActions() {
    document.querySelectorAll('[data-action="edit-project"]').forEach(btn => {
      btn.addEventListener('click', () => openProjectForm(btn.dataset.id));
    });
    document.querySelectorAll('[data-action="delete-project"]').forEach(btn => {
      btn.addEventListener('click', () => confirmDelete('projects', btn.dataset.id, loadProjects));
    });
  }

  async function openProjectForm(id) {
    let p = { featured: false, visible: true, metrics: [], tech_stack: [], sort_order: 0 };
    if (id) {
      const { data } = await window.sb.from('projects').select('*').eq('id', id).single();
      if (data) p = data;
    }
    const metrics = (p.metrics || []);
    const metricRows = metrics.map(m => metricRow(m.num, m.label)).join('') || metricRow('', '');

    openModal(id ? 'Edit Project' : 'Add Project', `
      <div class="field">
        <label>Title</label>
        <input id="pf_title" type="text" value="${esc(p.title || '')}">
      </div>
      <div class="field-row">
        <div class="field">
          <label>Category</label>
          <input id="pf_category" type="text" value="${esc(p.category || '')}" placeholder="Restaurant · Ordering">
        </div>
        <div class="field">
          <label>Year</label>
          <input id="pf_year" type="text" value="${esc(p.year || new Date().getFullYear())}" placeholder="2025">
        </div>
      </div>
      <div class="field">
        <label>Description</label>
        <textarea id="pf_desc">${esc(p.description || '')}</textarea>
      </div>
      <div class="field">
        <label>Image URL <span class="field-hint" style="display:inline">(paste URL or upload below)</span></label>
        <input id="pf_img" type="url" value="${esc(p.image_url || '')}" placeholder="https://…">
        ${p.image_url ? `<div class="img-preview"><img src="${esc(p.image_url)}" alt="preview"></div>` : ''}
      </div>
      <div class="field">
        <label>Upload image (overwrites URL field)</label>
        <input id="pf_file" type="file" accept="image/*">
        <span class="field-hint">Requires Storage bucket "project-images" to be set up in Supabase.</span>
      </div>
      <div class="field">
        <label>Metrics</label>
        <div class="metrics-list" id="metricsRows">${metricRows}</div>
        <button type="button" class="btn-add-row" id="addMetricBtn">+ Add metric</button>
      </div>
      <div class="field">
        <label>Tech stack <span class="field-hint" style="display:inline">(comma-separated)</span></label>
        <input id="pf_stack" type="text" value="${esc((p.tech_stack || []).join(', '))}" placeholder="React, Node, Postgres">
      </div>
      <div class="field-row">
        <div class="field">
          <label>Sort order</label>
          <input id="pf_order" type="number" value="${p.sort_order || 0}">
        </div>
        <div class="field" style="justify-content:flex-end;padding-top:.5rem">
          <label class="check-label"><input id="pf_featured" type="checkbox" ${p.featured ? 'checked' : ''}> Featured (wide card)</label>
          <label class="check-label" style="margin-top:.5rem"><input id="pf_visible" type="checkbox" ${p.visible !== false ? 'checked' : ''}> Visible</label>
        </div>
      </div>`, async () => {

      const btn = document.getElementById('modal-save');
      btn.disabled = true; btn.textContent = 'Saving…';

      let imgUrl = formVal('pf_img');
      const file = document.getElementById('pf_file').files[0];
      if (file) {
        imgUrl = await uploadImage(file) || imgUrl;
      }

      const rows = document.querySelectorAll('.metric-row');
      const metricsData = [...rows].map(r => ({
        num:   r.querySelector('[data-mfield="num"]').value.trim(),
        label: r.querySelector('[data-mfield="label"]').value.trim(),
      })).filter(m => m.num || m.label);

      const payload = {
        title:      formVal('pf_title'),
        category:   formVal('pf_category'),
        year:       formVal('pf_year'),
        description:formVal('pf_desc'),
        image_url:  imgUrl || null,
        featured:   formCheck('pf_featured'),
        visible:    formCheck('pf_visible'),
        metrics:    metricsData,
        tech_stack: arrayInput(formVal('pf_stack')),
        sort_order: parseInt(formVal('pf_order')) || 0,
        updated_at: new Date().toISOString(),
      };

      let error;
      if (id) {
        ({ error } = await window.sb.from('projects').update(payload).eq('id', id));
      } else {
        ({ error } = await window.sb.from('projects').insert(payload));
      }

      if (error) { toast(error.message, 'error'); btn.disabled = false; btn.textContent = 'Save'; return; }
      toast('Project saved ✓');
      closeModal();
      loadProjects();
    });

    document.getElementById('addMetricBtn').addEventListener('click', () => {
      document.getElementById('metricsRows').insertAdjacentHTML('beforeend', metricRow('', ''));
    });
    document.addEventListener('click', function handler(e) {
      if (e.target.classList.contains('btn-remove-row')) {
        e.target.closest('.metric-row').remove();
      }
    });
  }

  function metricRow(num, label) {
    return `
      <div class="metric-row">
        <input type="text" data-mfield="num"   value="${esc(num)}"   placeholder="+28%">
        <input type="text" data-mfield="label" value="${esc(label)}" placeholder="Orders / Table">
        <button type="button" class="btn-remove-row">&times;</button>
      </div>`;
  }

  async function uploadImage(file) {
    const path = `${Date.now()}-${file.name.replace(/\s/g, '_')}`;
    const { data, error } = await window.sb.storage.from('project-images').upload(path, file, { upsert: true });
    if (error) { toast('Image upload failed: ' + error.message, 'error'); return null; }
    const { data: { publicUrl } } = window.sb.storage.from('project-images').getPublicUrl(data.path);
    return publicUrl;
  }

  // ============================================================
  // SERVICES
  // ============================================================
  async function loadServices() {
    const el = document.getElementById('section-content');
    el.innerHTML = '<div class="loading-state">Loading…</div>';
    const { data: services } = await window.sb.from('services').select('*').order('sort_order');

    el.innerHTML = `
      <div class="section-hd">
        <div><h2>Services</h2><p>The 8 service detail cards.</p></div>
      </div>
      <div class="item-list">
        ${(services || []).map(s => `
          <div class="item-row">
            <div class="item-row-info">
              <div class="item-row-title">${esc(s.number)} — ${esc(s.title)}</div>
              <div class="item-row-meta">${esc(s.audience)} · from ₹${esc(s.price)}</div>
            </div>
            <span class="tag ${s.audience.toLowerCase()}">${esc(s.audience)}</span>
            <span class="vis-badge ${s.visible ? 'on' : 'off'}">${s.visible ? 'Visible' : 'Hidden'}</span>
            <div class="item-row-actions">
              <button class="btn-edit" data-action="edit-service" data-id="${s.id}">Edit</button>
            </div>
          </div>`).join('')}
      </div>`;

    document.querySelectorAll('[data-action="edit-service"]').forEach(btn => {
      btn.addEventListener('click', () => openServiceForm(btn.dataset.id));
    });
  }

  async function openServiceForm(id) {
    const { data: s } = await window.sb.from('services').select('*').eq('id', id).single();
    if (!s) return;

    openModal('Edit Service', `
      <div class="field-row">
        <div class="field">
          <label>Number</label>
          <input id="sf_num" type="text" value="${esc(s.number)}">
        </div>
        <div class="field">
          <label>Audience</label>
          <select id="sf_audience">
            <option ${s.audience==='Business'?'selected':''}>Business</option>
            <option ${s.audience==='Startup'?'selected':''}>Startup</option>
            <option ${s.audience==='Both'?'selected':''}>Both</option>
          </select>
        </div>
      </div>
      <div class="field">
        <label>Title</label>
        <input id="sf_title" type="text" value="${esc(s.title)}">
      </div>
      <div class="field">
        <label>Description</label>
        <textarea id="sf_desc">${esc(s.description)}</textarea>
      </div>
      <div class="field">
        <label>Features <span class="field-hint" style="display:inline">(one per line)</span></label>
        <textarea id="sf_features" style="min-height:110px">${esc((s.features||[]).join('\n'))}</textarea>
      </div>
      <div class="field-row">
        <div class="field">
          <label>Price (e.g. 18k)</label>
          <input id="sf_price" type="text" value="${esc(s.price)}">
        </div>
        <div class="field">
          <label>Price label</label>
          <input id="sf_plabel" type="text" value="${esc(s.price_label)}">
        </div>
      </div>
      <div class="field">
        <label>Tags <span class="field-hint" style="display:inline">(comma-separated)</span></label>
        <input id="sf_tags" type="text" value="${esc((s.tags||[]).join(', '))}">
      </div>
      <div class="field-row">
        <div class="field">
          <label>Sort order</label>
          <input id="sf_order" type="number" value="${s.sort_order||0}">
        </div>
        <div class="field" style="justify-content:flex-end;padding-top:.5rem">
          <label class="check-label"><input id="sf_visible" type="checkbox" ${s.visible!==false?'checked':''}> Visible</label>
        </div>
      </div>`, async () => {

      const btn = document.getElementById('modal-save');
      btn.disabled = true; btn.textContent = 'Saving…';

      const { error } = await window.sb.from('services').update({
        number:      formVal('sf_num'),
        audience:    formVal('sf_audience'),
        title:       formVal('sf_title'),
        description: formVal('sf_desc'),
        features:    formVal('sf_features').split('\n').map(l=>l.trim()).filter(Boolean),
        price:       formVal('sf_price'),
        price_label: formVal('sf_plabel'),
        tags:        arrayInput(formVal('sf_tags')),
        sort_order:  parseInt(formVal('sf_order'))||0,
        visible:     formCheck('sf_visible'),
      }).eq('id', id);

      if (error) { toast(error.message, 'error'); btn.disabled=false; btn.textContent='Save'; return; }
      toast('Service saved ✓');
      closeModal(); loadServices();
    });
  }

  // ============================================================
  // PRICING
  // ============================================================
  async function loadPricing() {
    const el = document.getElementById('section-content');
    el.innerHTML = '<div class="loading-state">Loading…</div>';
    const { data: packages } = await window.sb.from('pricing').select('*').order('sort_order');

    el.innerHTML = `
      <div class="section-hd">
        <div><h2>Pricing</h2><p>The 4 pricing package cards.</p></div>
        <button class="btn-primary-sm" id="addPkgBtn">+ Add package</button>
      </div>
      <div class="item-list">
        ${(packages||[]).map(pkg => `
          <div class="item-row">
            <div class="item-row-info">
              <div class="item-row-title">${esc(pkg.name)}</div>
              <div class="item-row-meta">₹${esc(pkg.price)} · ${esc(pkg.price_label)}${pkg.featured ? ' · Featured' : ''}</div>
            </div>
            ${pkg.featured ? '<span class="tag featured">Popular</span>' : ''}
            <span class="vis-badge ${pkg.visible?'on':'off'}">${pkg.visible?'Visible':'Hidden'}</span>
            <div class="item-row-actions">
              <button class="btn-edit"   data-action="edit-pkg"   data-id="${pkg.id}">Edit</button>
              <button class="btn-delete" data-action="delete-pkg" data-id="${pkg.id}">Delete</button>
            </div>
          </div>`).join('')}
      </div>`;

    document.getElementById('addPkgBtn').addEventListener('click', () => openPricingForm());
    document.querySelectorAll('[data-action="edit-pkg"]').forEach(btn => {
      btn.addEventListener('click', () => openPricingForm(btn.dataset.id));
    });
    document.querySelectorAll('[data-action="delete-pkg"]').forEach(btn => {
      btn.addEventListener('click', () => confirmDelete('pricing', btn.dataset.id, loadPricing));
    });
  }

  async function openPricingForm(id) {
    let pkg = { featured: false, visible: true, sort_order: 0, cta_label: 'Get started' };
    if (id) {
      const { data } = await window.sb.from('pricing').select('*').eq('id', id).single();
      if (data) pkg = data;
    }

    openModal(id ? 'Edit Package' : 'Add Package', `
      <div class="field">
        <label>Package name</label>
        <input id="pk_name" type="text" value="${esc(pkg.name||'')}">
      </div>
      <div class="field-row">
        <div class="field">
          <label>Price (e.g. 45k)</label>
          <input id="pk_price" type="text" value="${esc(pkg.price||'')}">
        </div>
        <div class="field">
          <label>Price label</label>
          <input id="pk_plabel" type="text" value="${esc(pkg.price_label||'One-time, from')}">
        </div>
      </div>
      <div class="field">
        <label>Description</label>
        <textarea id="pk_desc">${esc(pkg.description||'')}</textarea>
      </div>
      <div class="field">
        <label>Features <span class="field-hint" style="display:inline">(one per line)</span></label>
        <textarea id="pk_features" style="min-height:110px">${esc((pkg.features||[]).join('\n'))}</textarea>
      </div>
      <div class="field">
        <label>CTA button label</label>
        <input id="pk_cta" type="text" value="${esc(pkg.cta_label||'Get started')}">
      </div>
      <div class="field-row">
        <div class="field">
          <label>Sort order</label>
          <input id="pk_order" type="number" value="${pkg.sort_order||0}">
        </div>
        <div class="field" style="justify-content:flex-end;padding-top:.5rem">
          <label class="check-label"><input id="pk_featured" type="checkbox" ${pkg.featured?'checked':''}> Featured ("Most popular")</label>
          <label class="check-label" style="margin-top:.5rem"><input id="pk_visible" type="checkbox" ${pkg.visible!==false?'checked':''}> Visible</label>
        </div>
      </div>`, async () => {

      const btn = document.getElementById('modal-save');
      btn.disabled = true; btn.textContent = 'Saving…';

      const payload = {
        name:        formVal('pk_name'),
        price:       formVal('pk_price'),
        price_label: formVal('pk_plabel'),
        description: formVal('pk_desc'),
        features:    formVal('pk_features').split('\n').map(l=>l.trim()).filter(Boolean),
        cta_label:   formVal('pk_cta'),
        featured:    formCheck('pk_featured'),
        visible:     formCheck('pk_visible'),
        sort_order:  parseInt(formVal('pk_order'))||0,
      };

      let error;
      if (id) { ({ error } = await window.sb.from('pricing').update(payload).eq('id', id)); }
      else    { ({ error } = await window.sb.from('pricing').insert(payload)); }

      if (error) { toast(error.message,'error'); btn.disabled=false; btn.textContent='Save'; return; }
      toast('Package saved ✓');
      closeModal(); loadPricing();
    });
  }

  // ============================================================
  // TESTIMONIALS
  // ============================================================
  async function loadTestimonials() {
    const el = document.getElementById('section-content');
    el.innerHTML = '<div class="loading-state">Loading…</div>';
    const { data: testimonials } = await window.sb.from('testimonials').select('*').order('sort_order');

    el.innerHTML = `
      <div class="section-hd">
        <div><h2>Testimonials</h2><p>${(testimonials||[]).length} quotes</p></div>
        <button class="btn-primary-sm" id="addTestBtn">+ Add testimonial</button>
      </div>
      <div class="item-list">
        ${(testimonials||[]).length
          ? testimonials.map(t => `
              <div class="item-row">
                <div class="item-row-info">
                  <div class="item-row-title" style="font-size:1rem;font-family:var(--body);font-weight:400">"${esc(t.quote.slice(0,80))}${t.quote.length>80?'…':''}"</div>
                  <div class="item-row-meta">${esc(t.name)} · ${esc(t.role)}</div>
                </div>
                <span class="vis-badge ${t.visible?'on':'off'}">${t.visible?'Visible':'Hidden'}</span>
                <div class="item-row-actions">
                  <button class="btn-edit"   data-action="edit-test"   data-id="${t.id}">Edit</button>
                  <button class="btn-delete" data-action="delete-test" data-id="${t.id}">Delete</button>
                </div>
              </div>`).join('')
          : '<div class="empty-state">No testimonials yet.</div>'}
      </div>`;

    document.getElementById('addTestBtn').addEventListener('click', () => openTestimonialForm());
    document.querySelectorAll('[data-action="edit-test"]').forEach(btn => {
      btn.addEventListener('click', () => openTestimonialForm(btn.dataset.id));
    });
    document.querySelectorAll('[data-action="delete-test"]').forEach(btn => {
      btn.addEventListener('click', () => confirmDelete('testimonials', btn.dataset.id, loadTestimonials));
    });
  }

  async function openTestimonialForm(id) {
    let t = { visible: true, sort_order: 0 };
    if (id) {
      const { data } = await window.sb.from('testimonials').select('*').eq('id', id).single();
      if (data) t = data;
    }

    openModal(id ? 'Edit Testimonial' : 'Add Testimonial', `
      <div class="field">
        <label>Quote</label>
        <textarea id="tf_quote" style="min-height:100px">${esc(t.quote||'')}</textarea>
      </div>
      <div class="field-row">
        <div class="field">
          <label>Name</label>
          <input id="tf_name" type="text" value="${esc(t.name||'')}" placeholder="Rahul M.">
        </div>
        <div class="field">
          <label>Role</label>
          <input id="tf_role" type="text" value="${esc(t.role||'')}" placeholder="Owner, Spice Route · Pune">
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label>Sort order</label>
          <input id="tf_order" type="number" value="${t.sort_order||0}">
        </div>
        <div class="field" style="justify-content:flex-end;padding-top:.5rem">
          <label class="check-label"><input id="tf_visible" type="checkbox" ${t.visible!==false?'checked':''}> Visible</label>
        </div>
      </div>`, async () => {

      const btn = document.getElementById('modal-save');
      btn.disabled = true; btn.textContent = 'Saving…';

      const payload = {
        quote:      formVal('tf_quote'),
        name:       formVal('tf_name'),
        role:       formVal('tf_role'),
        sort_order: parseInt(formVal('tf_order'))||0,
        visible:    formCheck('tf_visible'),
      };

      let error;
      if (id) { ({ error } = await window.sb.from('testimonials').update(payload).eq('id', id)); }
      else    { ({ error } = await window.sb.from('testimonials').insert(payload)); }

      if (error) { toast(error.message,'error'); btn.disabled=false; btn.textContent='Save'; return; }
      toast('Testimonial saved ✓');
      closeModal(); loadTestimonials();
    });
  }

  // ============================================================
  // Shared delete confirm
  // ============================================================
  async function confirmDelete(table, id, reload) {
    if (!confirm('Delete this item? This cannot be undone.')) return;
    const { error } = await window.sb.from(table).delete().eq('id', id);
    if (error) toast(error.message, 'error');
    else { toast('Deleted ✓'); reload(); }
  }

  // ---- Escape HTML ----
  function esc(s) {
    const d = document.createElement('div');
    d.textContent = String(s || '');
    return d.innerHTML;
  }

  // ---- Boot ----
  showSection('availability');

})();
