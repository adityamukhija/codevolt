/**
 * Shared utilities for templated restaurant site
 */

const THEME_KEY = 'restaurant-theme';
const LAYOUT_KEY = 'restaurant-layout';
const LEGACY_TEMPLATE_KEY = 'restaurant-template';
let restaurantData = null;

async function loadRestaurantData() {
  const base = getBasePath();
  const response = await fetch(`${base}data/restaurant.json`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  restaurantData = await response.json();
  return restaurantData;
}

function getBasePath() {
  const path = window.location.pathname;
  if (path.includes('/')) {
    const parts = path.split('/');
    parts.pop();
    const dir = parts.join('/');
    return dir ? `${dir}/` : '';
  }
  return '';
}

function getAllDishes() {
  if (!restaurantData) return [];
  return restaurantData.menu.categories.flatMap((cat) =>
    cat.items.map((item) => ({ ...item, category: cat.name, categoryId: cat.id }))
  );
}

function getDishById(id) {
  return getAllDishes().find((d) => d.id === id) || null;
}

function getFeaturedDishes() {
  const ids = restaurantData.menu.featuredIds || [];
  return ids.map((id) => getDishById(id)).filter(Boolean);
}

function getThemeConfig(id) {
  return restaurantData?.themes?.find((t) => t.id === id) || restaurantData?.themes?.[0];
}

function getLayoutConfig(id) {
  return restaurantData?.layouts?.find((l) => l.id === id) || restaurantData?.layouts?.[0];
}

function getThemeName(id) {
  return getThemeConfig(id)?.name || id;
}

function getLayoutName(id) {
  return getLayoutConfig(id)?.name || id;
}

function migrateLegacyTemplate() {
  const legacy = localStorage.getItem(LEGACY_TEMPLATE_KEY);
  if (!legacy || localStorage.getItem(THEME_KEY)) return;

  const map = {
    noir: { theme: 'noir', layout: 'classic' },
    bistro: { theme: 'bistro', layout: 'modern' },
    rustic: { theme: 'rustic', layout: 'magazine' },
  };
  const prefs = map[legacy] || { theme: 'noir', layout: 'classic' };
  localStorage.setItem(THEME_KEY, prefs.theme);
  localStorage.setItem(LAYOUT_KEY, prefs.layout);
  localStorage.removeItem(LEGACY_TEMPLATE_KEY);
}

function applyTheme(id) {
  const config = getThemeConfig(id);
  if (!config) return;
  document.documentElement.setAttribute('data-theme', id);
}

function applyLayout(id) {
  const config = getLayoutConfig(id);
  if (!config) return;

  document.documentElement.setAttribute('data-layout', config.id);
  document.documentElement.setAttribute('data-menu-style', config.menuStyle);
  document.documentElement.setAttribute('data-hero-style', config.heroStyle);
  applySectionVisibility(config.sections);
}

function applyAppearance(themeId, layoutId) {
  applyTheme(themeId);
  applyLayout(layoutId);

  document.body.classList.add('template-switching');
  setTimeout(() => document.body.classList.remove('template-switching'), 600);
}

function applySectionVisibility(visibleSections) {
  document.querySelectorAll('[data-section]').forEach((el) => {
    const section = el.dataset.section;
    const show = visibleSections.includes(section);
    el.classList.toggle('section-hidden', !show);
  });
}

function populateAppearanceOptions() {
  const layoutSelect = document.getElementById('layoutSelect');
  const themeSelect = document.getElementById('themeSelect');
  if (!restaurantData) return;

  if (layoutSelect && !layoutSelect.dataset.populated) {
    layoutSelect.innerHTML = restaurantData.layouts
      .map((l) => `<option value="${escapeHtml(l.id)}">${escapeHtml(l.name)}</option>`)
      .join('');
    layoutSelect.dataset.populated = 'true';
  }

  if (themeSelect && !themeSelect.dataset.populated) {
    themeSelect.innerHTML = restaurantData.themes
      .map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`)
      .join('');
    themeSelect.dataset.populated = 'true';
  }
}

function initAppearanceSwitcher(onLayoutChange) {
  migrateLegacyTemplate();
  populateAppearanceOptions();

  const layoutSelect = document.getElementById('layoutSelect');
  const themeSelect = document.getElementById('themeSelect');
  if (!layoutSelect || !themeSelect) return;

  const savedTheme = localStorage.getItem(THEME_KEY) || 'noir';
  const savedLayout = localStorage.getItem(LAYOUT_KEY) || 'classic';

  applyAppearance(savedTheme, savedLayout);
  themeSelect.value = savedTheme;
  layoutSelect.value = savedLayout;

  themeSelect.addEventListener('change', (e) => {
    const theme = e.target.value;
    localStorage.setItem(THEME_KEY, theme);
    applyAppearance(theme, layoutSelect.value);
    showToast(`Theme: ${getThemeName(theme)}`);
  });

  layoutSelect.addEventListener('change', (e) => {
    const layout = e.target.value;
    localStorage.setItem(LAYOUT_KEY, layout);
    applyAppearance(themeSelect.value, layout);
    showToast(`Structure: ${getLayoutName(layout)}`);
    if (onLayoutChange) onLayoutChange(layout);
  });
}

function renderBranding() {
  const { restaurant } = restaurantData;
  document.title = document.title || `${restaurant.name} — Fine Dining`;

  const logoIcon = restaurant.logoIcon || 'fa-utensils';
  document.querySelectorAll('.nav-logo i, .footer-logo i, .loader-icon').forEach((el) => {
    el.className = `fas ${logoIcon}${el.classList.contains('loader-icon') ? ' loader-icon' : ''}`;
  });

  document.querySelectorAll('[data-bind="name"]').forEach((el) => {
    el.textContent = restaurant.name;
  });
  document.querySelectorAll('[data-bind="tagline"]').forEach((el) => {
    el.textContent = restaurant.tagline;
  });
  document.querySelectorAll('[data-bind="year"]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

function dishUrl(id) {
  return `${getBasePath()}dish.html?id=${encodeURIComponent(id)}`;
}

function menuUrl(categoryId) {
  const base = `${getBasePath()}menu.html`;
  return categoryId ? `${base}?cat=${encodeURIComponent(categoryId)}` : base;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = String(str);
  return div.innerHTML;
}

function formatPrice(price) {
  return `$${price}`;
}

function renderDietaryTags(dietary) {
  if (!dietary?.length) return '';
  return `<div class="menu-dietary">${dietary
    .map((d) => `<span class="dietary-tag">${escapeHtml(d)}</span>`)
    .join('')}</div>`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function initLoader() {
  const loader = document.getElementById('loader');
  const hero = document.getElementById('hero');

  const finish = () => {
    loader?.classList.add('hidden');
    hero?.classList.add('loaded');
  };

  window.addEventListener('load', () => setTimeout(finish, 1200));
  setTimeout(finish, 3000);
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const isSubPage = document.body.classList.contains('sub-page');
  if (isSubPage) navbar.classList.add('scrolled');

  window.addEventListener(
    'scroll',
    () => navbar.classList.toggle('scrolled', window.scrollY > 60),
    { passive: true }
  );

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMobileMenu();
      }
    });
  });
}

function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}

function closeMobileMenu() {
  document.getElementById('mobileMenu')?.classList.remove('open');
  document.getElementById('hamburger')?.classList.remove('active');
  document.body.style.overflow = '';
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  const observe = () => {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach((el) => {
      if (!el.closest('.hero')) observer.observe(el);
    });
  };

  observe();
  const mo = new MutationObserver(observe);
  mo.observe(document.body, { childList: true, subtree: true });
}

function initReservationForm() {
  const form = document.getElementById('reservationForm');
  const dateInput = document.getElementById('resDate');
  if (!form || !dateInput) return;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.min = tomorrow.toISOString().split('T')[0];

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.reset();
    showToast('Reservation request received! (Demo only)');
  });
}

function renderSocialLinks(social, containerId = 'socialLinks') {
  const el = document.getElementById(containerId);
  if (!el) return;

  const icons = {
    instagram: 'fab fa-instagram',
    facebook: 'fab fa-facebook-f',
    twitter: 'fab fa-x-twitter',
  };

  el.innerHTML = Object.entries(social)
    .map(
      ([platform, url]) => `
      <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(platform)}">
        <i class="${icons[platform] || 'fas fa-link'}"></i>
      </a>`
    )
    .join('');
}

function renderMarquee(items, containerId = 'marqueeTrack') {
  const track = document.getElementById(containerId);
  if (!track) return;

  const doubled = [...items, ...items];
  track.innerHTML = doubled
    .map(
      (item) => `
      <div class="marquee-item">${escapeHtml(item)}<span class="marquee-dot"></span></div>`
    )
    .join('');
}

function renderDishCard(dish, style = 'card', delay = 0) {
  const url = dishUrl(dish.id);

  if (style === 'list') {
    return `
      <a href="${url}" class="menu-item menu-item--list reveal" style="transition-delay:${delay}s">
        <div class="menu-item-thumb">
          <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(dish.name)}" loading="lazy">
        </div>
        <div class="menu-item-info">
          <h4>${escapeHtml(dish.name)}</h4>
          <p>${escapeHtml(dish.description)}</p>
          ${renderDietaryTags(dish.dietary)}
        </div>
        <div class="menu-item-meta">
          <span class="menu-item-price">${formatPrice(dish.price)}</span>
          <span class="menu-item-link"><i class="fas fa-arrow-right"></i></span>
        </div>
      </a>`;
  }

  if (style === 'masonry') {
    return `
      <a href="${url}" class="dish-card dish-card--masonry reveal-scale" style="transition-delay:${delay}s">
        <div class="dish-card-img">
          <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(dish.name)}" loading="lazy">
        </div>
        <div class="dish-card-body">
          <span class="dish-card-cat">${escapeHtml(dish.category)}</span>
          <h4>${escapeHtml(dish.name)}</h4>
          <p>${escapeHtml(dish.description)}</p>
          <div class="dish-card-footer">
            <span class="menu-item-price">${formatPrice(dish.price)}</span>
            <span class="dish-card-cta">View dish <i class="fas fa-arrow-right"></i></span>
          </div>
        </div>
      </a>`;
  }

  return `
    <a href="${url}" class="dish-card reveal-scale" style="transition-delay:${delay}s">
      <div class="dish-card-img">
        <img src="${escapeHtml(dish.image)}" alt="${escapeHtml(dish.name)}" loading="lazy">
        <div class="dish-card-overlay">
          <span>View Dish</span>
        </div>
      </div>
      <div class="dish-card-body">
        <span class="dish-card-cat">${escapeHtml(dish.category)}</span>
        <h4>${escapeHtml(dish.name)}</h4>
        <p>${escapeHtml(dish.description)}</p>
        <div class="dish-card-footer">
          <span class="menu-item-price">${formatPrice(dish.price)}</span>
          ${renderDietaryTags(dish.dietary)}
        </div>
      </div>
    </a>`;
}

function getCurrentTheme() {
  return localStorage.getItem(THEME_KEY) || 'noir';
}

function getCurrentLayout() {
  return localStorage.getItem(LAYOUT_KEY) || 'classic';
}

function syncAppearanceFromStorage() {
  migrateLegacyTemplate();
  populateAppearanceOptions();

  const theme = getCurrentTheme();
  const layout = getCurrentLayout();
  applyAppearance(theme, layout);

  const themeSelect = document.getElementById('themeSelect');
  const layoutSelect = document.getElementById('layoutSelect');
  if (themeSelect) themeSelect.value = theme;
  if (layoutSelect) layoutSelect.value = layout;
}
