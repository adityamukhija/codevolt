/* ═══════════════════════════════════════════════════════
   CORNER & CO — Script
   ═══════════════════════════════════════════════════════ */

const PRODUCTS = [
  { id: 1, name: "Wild Forest Honey", price: 349, icon: "fa-jar", gradient: "linear-gradient(135deg, #d9a441, #c1653b)", badge: "Bestseller" },
  { id: 2, name: "Single-Origin Filter Coffee", price: 425, icon: "fa-mug-hot", gradient: "linear-gradient(135deg, #6b4a34, #392f28)", badge: "New" },
  { id: 3, name: "Handmade Oatmeal Soap", price: 180, icon: "fa-pump-soap", gradient: "linear-gradient(135deg, #b8c99a, #5c6b46)", badge: "" },
  { id: 4, name: "Sandalwood Soy Candle", price: 599, icon: "fa-fire", gradient: "linear-gradient(135deg, #e0885d, #a34f2c)", badge: "" },
  { id: 5, name: "Masala Chai Tin", price: 275, icon: "fa-mug-saucer", gradient: "linear-gradient(135deg, #d9a441, #8a5a2c)", badge: "Bestseller" },
  { id: 6, name: "Linen Table Runner", price: 899, icon: "fa-scroll", gradient: "linear-gradient(135deg, #e7d7bd, #8a9a6b)", badge: "" },
  { id: 7, name: "Stoneware Mug Set of 2", price: 749, icon: "fa-mug-hot", gradient: "linear-gradient(135deg, #8a9a6b, #414c33)", badge: "" },
  { id: 8, name: "Ready-to-Gift Snack Hamper", price: 1250, icon: "fa-gift", gradient: "linear-gradient(135deg, #c1653b, #d9a441)", badge: "Popular" }
];

function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

/* ── STICKY NAV SHADOW ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.style.boxShadow = window.scrollY > 20 ? '0 6px 20px rgba(57,47,40,0.08)' : 'none';
  }
});

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

/* ── SMOOTH SCROLL FOR ANCHOR LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

/* ── SCROLL REVEAL ── */
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}

/* ── RENDER PRODUCTS ── */
let cartCount = 0;

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map((p, i) => `
    <div class="product-card reveal" style="transition-delay:${(i % 4) * 0.06}s">
      <div class="product-image" style="background:${p.gradient}">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <i class="fas ${p.icon}"></i>
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">${formatPrice(p.price)}</div>
        <button class="add-to-cart-btn" data-name="${p.name}">
          <i class="fas fa-basket-shopping"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');

  initReveal();
  attachCartHandlers();
}

/* ── ADD TO CART TOAST ── */
function attachCartHandlers() {
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      cartCount++;
      const badge = document.getElementById('cartBadge');
      if (badge) badge.textContent = cartCount;
      showToast(`Added "${btn.dataset.name}" to cart`);
    });
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.innerHTML = `<i class="fas fa-circle-check"></i> ${message}`;
  toast.classList.add('visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2200);
}

/* ── NEWSLETTER FORM ── */
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const confirm = document.getElementById('newsletterConfirm');
    if (confirm) confirm.classList.add('visible');
    if (emailInput) emailInput.value = '';
  });
}

/* ── INIT ── */
renderProducts();
initReveal();
