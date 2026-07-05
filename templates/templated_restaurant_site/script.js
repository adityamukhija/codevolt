/**
 * Home page — layout-aware rendering
 */

let activeMenuCategory = 0;
let activeTestimonial = 0;
let testimonialInterval = null;

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await loadRestaurantData();
    initAppearanceSwitcher(onLayoutChange);
    renderSite();
    initLoader();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initReservationForm();
    initTestimonialSlider();
    initMenuTabs();
  } catch (err) {
    console.error('Failed to initialize site:', err);
    document.getElementById('loader')?.classList.add('hidden');
  }
});

function onLayoutChange() {
  renderMenuSection();
  renderFeatured();
  renderGallery();
  renderTestimonials(restaurantData.testimonials);
}

function renderSite() {
  const { restaurant, about, chef, menu, gallery, testimonials, hours, contact, marquee } = restaurantData;

  document.title = `${restaurant.name} — Fine Dining`;

  const heroImg = document.getElementById('heroImg');
  heroImg.src = restaurant.heroImage;
  heroImg.alt = `${restaurant.name} interior`;

  document.getElementById('heroTagline').textContent = restaurant.tagline;
  document.getElementById('heroDesc').textContent = restaurant.description;
  document.getElementById('heroCuisine').textContent = restaurant.cuisine;
  document.getElementById('heroEstablished').textContent = `Est. ${restaurant.established}`;

  renderBranding();
  renderMarquee(marquee);

  document.getElementById('aboutTitle').textContent = about.title;
  document.getElementById('aboutSubtitle').textContent = about.subtitle;
  document.getElementById('aboutImg').src = about.image;

  document.getElementById('aboutParagraphs').innerHTML = about.paragraphs
    .map((p) => `<p class="reveal">${escapeHtml(p)}</p>`)
    .join('');

  document.getElementById('statsGrid').innerHTML = about.stats
    .map(
      (s, i) => `
      <div class="stat-item reveal" style="transition-delay:${i * 0.1}s">
        <div class="stat-value">${escapeHtml(s.value)}</div>
        <div class="stat-label">${escapeHtml(s.label)}</div>
      </div>`
    )
    .join('');

  document.getElementById('aboutChefTitle').textContent = about.title;
  document.getElementById('aboutChefImg1').src = about.image;
  document.getElementById('aboutChefImg2').src = chef.image;
  document.getElementById('aboutChefParagraphs').innerHTML = about.paragraphs
    .map((p) => `<p class="reveal">${escapeHtml(p)}</p>`)
    .join('');
  document.getElementById('aboutChefQuote').textContent = `"${chef.quote}"`;
  document.getElementById('aboutChefSignature').textContent = `— ${chef.name}, ${chef.title}`;

  document.getElementById('menuTitle').textContent = menu.title;
  document.getElementById('menuSubtitle').textContent = menu.subtitle;

  document.getElementById('chefImg').src = chef.image;
  document.getElementById('chefName').textContent = chef.name;
  document.getElementById('chefTitle').textContent = chef.title;
  document.getElementById('chefBio').textContent = chef.bio;
  document.getElementById('chefQuote').textContent = `"${chef.quote}"`;

  renderMenuSection();
  renderFeatured();
  renderGallery(gallery);
  renderTestimonials(testimonials);

  document.getElementById('contactAddress').textContent = contact.address;
  document.getElementById('contactCity').textContent = contact.city;
  document.getElementById('contactPhone').textContent = contact.phone;
  document.getElementById('contactEmail').textContent = contact.email;

  document.getElementById('hoursList').innerHTML = hours
    .map(
      (h) => `<li><span>${escapeHtml(h.day)}</span><span>${escapeHtml(h.hours)}</span></li>`
    )
    .join('');

  renderSocialLinks(contact.social);
}

function renderMenuSection() {
  const config = getLayoutConfig(getCurrentLayout());
  const style = config?.menuStyle || 'list';
  const categories = restaurantData.menu.categories;

  const tabsEl = document.getElementById('menuTabs');
  const contentEl = document.getElementById('menuContent');

  const showTabs = style !== 'masonry';
  tabsEl.style.display = showTabs ? '' : 'none';

  if (showTabs) {
    tabsEl.innerHTML = categories
      .map(
        (cat, i) => `
        <button class="menu-tab${i === activeMenuCategory ? ' active' : ''}" data-index="${i}">
          ${escapeHtml(cat.name)}
        </button>`
      )
      .join('');
  }

  if (style === 'masonry') {
    const allDishes = getAllDishes();
    contentEl.className = 'menu-content menu-masonry';
    contentEl.innerHTML = allDishes
      .map((dish, j) => renderDishCard(dish, 'masonry', j * 0.06))
      .join('');
    return;
  }

  if (style === 'cards') {
    contentEl.className = 'menu-content menu-cards-grid';
    const cat = categories[activeMenuCategory];
    contentEl.innerHTML = cat.items
      .map((item, j) => {
        const dish = { ...item, category: cat.name, categoryId: cat.id };
        return renderDishCard(dish, 'card', j * 0.08);
      })
      .join('');
    return;
  }

  contentEl.className = 'menu-content';
  contentEl.innerHTML = categories
    .map(
      (cat, i) => `
      <div class="menu-category${i === activeMenuCategory ? ' active' : ''}" data-category="${i}">
        ${cat.items
          .map((item, j) => {
            const dish = { ...item, category: cat.name, categoryId: cat.id };
            return renderDishCard(dish, 'list', j * 0.06);
          })
          .join('')}
      </div>`
    )
    .join('');
}

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;

  const dishes = getFeaturedDishes();
  grid.innerHTML = dishes
    .map((dish, i) => renderDishCard(dish, 'card', i * 0.1))
    .join('');
}

function renderGallery(items) {
  const grid = document.getElementById('galleryGrid');
  const scroll = document.getElementById('galleryScroll');
  if (!grid || !scroll) return;

  const galleryItems = items || restaurantData.gallery;
  const html = galleryItems
    .map(
      (item, i) => `
      <div class="gallery-item reveal" style="transition-delay:${i * 0.08}s">
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy">
        <span>${escapeHtml(item.alt)}</span>
      </div>`
    )
    .join('');

  grid.innerHTML = html;
  scroll.innerHTML = html;
}

function renderTestimonials(items) {
  const slider = document.getElementById('testimonialsSlider');
  const cards = document.getElementById('testimonialsCards');
  const dots = document.getElementById('testimonialDots');
  const layout = document.documentElement.getAttribute('data-layout');

  const sliderHtml = items
    .map(
      (t, i) => `
      <div class="testimonial-card${i === 0 ? ' active' : ''}" data-index="${i}">
        <p class="testimonial-text">"${escapeHtml(t.text)}"</p>
        <p class="testimonial-author">${escapeHtml(t.author)}</p>
        <p class="testimonial-role">${escapeHtml(t.role)}</p>
      </div>`
    )
    .join('');

  const cardsHtml = items
    .map(
      (t, i) => `
      <div class="testimonial-card-inline reveal" style="transition-delay:${i * 0.1}s">
        <p class="testimonial-text">"${escapeHtml(t.text)}"</p>
        <p class="testimonial-author">${escapeHtml(t.author)}</p>
        <p class="testimonial-role">${escapeHtml(t.role)}</p>
      </div>`
    )
    .join('');

  slider.innerHTML = sliderHtml;
  cards.innerHTML = cardsHtml;

  dots.innerHTML = items
    .map(
      (_, i) => `
      <button class="testimonial-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Testimonial ${i + 1}"></button>`
    )
    .join('');

  dots.style.display = layout === 'modern' ? 'none' : '';

  dots.querySelectorAll('.testimonial-dot').forEach((dot) => {
    dot.onclick = () => {
      setActiveTestimonial(parseInt(dot.dataset.index, 10));
      resetTestimonialInterval();
    };
  });

  activeTestimonial = 0;
  resetTestimonialInterval();
}

function initMenuTabs() {
  document.getElementById('menuTabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.menu-tab');
    if (!tab) return;

    const index = parseInt(tab.dataset.index, 10);
    if (index === activeMenuCategory) return;
    activeMenuCategory = index;
    renderMenuSection();
  });
}

function initTestimonialSlider() {
  if (testimonialInterval) clearInterval(testimonialInterval);
  const layout = document.documentElement.getAttribute('data-layout');
  if (layout === 'modern') return;

  const count = restaurantData.testimonials.length;
  if (count <= 1) return;

  testimonialInterval = setInterval(() => {
    setActiveTestimonial((activeTestimonial + 1) % count);
  }, 5000);
}

function setActiveTestimonial(index) {
  activeTestimonial = index;
  document.querySelectorAll('.testimonials-slider .testimonial-card').forEach((card) => {
    card.classList.toggle('active', parseInt(card.dataset.index, 10) === index);
  });
  document.querySelectorAll('.testimonial-dot').forEach((dot) => {
    dot.classList.toggle('active', parseInt(dot.dataset.index, 10) === index);
  });
}

function resetTestimonialInterval() {
  if (testimonialInterval) clearInterval(testimonialInterval);
  initTestimonialSlider();
}
