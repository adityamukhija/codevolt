/**
 * Individual dish detail page
 */

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await loadRestaurantData();
    syncAppearanceFromStorage();
    initAppearanceSwitcher();
    renderBranding();

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const dish = id ? getDishById(id) : null;

    if (!dish) {
      document.getElementById('dishDetail').innerHTML = `
        <div class="container" style="padding: 8rem 0; text-align: center;">
          <h1 class="section-title">Dish Not Found</h1>
          <p class="section-subtitle" style="margin: 1rem auto 2rem;">This dish may have left the seasonal menu.</p>
          <a href="menu.html" class="btn btn-primary">Browse Menu</a>
        </div>`;
      initLoader();
      return;
    }

    renderDish(dish);
    renderRelated(dish);
    initLoader();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
  } catch (err) {
    console.error('Failed to load dish:', err);
    document.getElementById('loader')?.classList.add('hidden');
  }
});

function renderDish(dish) {
  document.title = `${dish.name} — ${restaurantData.restaurant.name}`;

  document.getElementById('dishImage').src = dish.image;
  document.getElementById('dishImage').alt = dish.name;
  document.getElementById('dishBreadcrumbCurrent').textContent = dish.name;
  document.getElementById('dishBreadcrumbMenu').href = menuUrl(dish.categoryId);
  document.getElementById('dishBackMenu').href = menuUrl(dish.categoryId);
  document.getElementById('dishCategory').textContent = dish.category;
  document.getElementById('dishName').textContent = dish.name;
  document.getElementById('dishPrice').textContent = formatPrice(dish.price);
  document.getElementById('dishDietary').innerHTML = renderDietaryTags(dish.dietary);
  document.getElementById('dishDesc').textContent = dish.longDescription || dish.description;
  document.getElementById('dishWine').textContent = dish.winePairing || 'Ask your server';
  document.getElementById('dishChefNote').textContent = dish.chefNote || '';

  const ingredientsEl = document.getElementById('dishIngredients');
  ingredientsEl.innerHTML = (dish.ingredients || [])
    .map((ing) => `<li>${escapeHtml(ing)}</li>`)
    .join('');
}

function renderRelated(currentDish) {
  const related = getAllDishes()
    .filter((d) => d.categoryId === currentDish.categoryId && d.id !== currentDish.id)
    .slice(0, 3);

  const grid = document.getElementById('relatedDishes');
  if (!related.length) {
    grid.closest('.related-dishes-section').style.display = 'none';
    return;
  }

  grid.innerHTML = related
    .map((dish, i) => renderDishCard(dish, 'card', i * 0.1))
    .join('');
}
