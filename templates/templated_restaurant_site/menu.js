/**
 * Full menu page
 */

let activeFilter = 'all';

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await loadRestaurantData();
    syncAppearanceFromStorage();
    initAppearanceSwitcher(renderMenuPage);
    renderBranding();

    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    if (cat) activeFilter = cat;

    document.getElementById('pageMenuTitle').textContent = restaurantData.menu.title;
    document.getElementById('pageMenuSubtitle').textContent = restaurantData.menu.subtitle;
    document.title = `Menu — ${restaurantData.restaurant.name}`;

    renderMenuPage();
    initLoader();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
  } catch (err) {
    console.error('Failed to load menu:', err);
    document.getElementById('loader')?.classList.add('hidden');
  }
});

function renderMenuPage() {
  const categories = restaurantData.menu.categories;
  const config = getLayoutConfig(getCurrentLayout());
  const style = config?.menuStyle === 'list' ? 'card' : config?.menuStyle || 'card';

  const filtersEl = document.getElementById('menuPageFilters');
  filtersEl.innerHTML = `
    <button class="menu-tab${activeFilter === 'all' ? ' active' : ''}" data-cat="all">All</button>
    ${categories
      .map(
        (cat) => `
      <button class="menu-tab${activeFilter === cat.id ? ' active' : ''}" data-cat="${escapeHtml(cat.id)}">
        ${escapeHtml(cat.name)}
      </button>`
      )
      .join('')}`;

  filtersEl.querySelectorAll('.menu-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.cat;
      renderMenuPage();
    });
  });

  const dishes =
    activeFilter === 'all'
      ? getAllDishes()
      : getAllDishes().filter((d) => d.categoryId === activeFilter);

  const grid = document.getElementById('menuPageGrid');
  grid.className = `menu-page-grid menu-page-grid--${style}`;
  grid.innerHTML = dishes
    .map((dish, i) => renderDishCard(dish, style === 'masonry' ? 'masonry' : 'card', i * 0.05))
    .join('');
}
