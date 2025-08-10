/* Data */
const PRODUCTS = [
  {
    id: "d1",
    title: "Ava Slip Dress",
    category: "Dresses",
    price: 79,
    originalPrice: 98,
    rating: 4.6,
    colors: ["Black", "Rose", "Olive"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716a?q=80&w=1400&auto=format&fit=crop",
    description: "Bias-cut satin slip with adjustable straps and a fluid drape.",
    createdAt: "2025-08-01"
  },
  {
    id: "t1",
    title: "Maya Knit Top",
    category: "Tops",
    price: 48,
    rating: 4.4,
    colors: ["Ivory", "Mocha", "Sage"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1520975922327-27f8c5f66973?q=80&w=1400&auto=format&fit=crop",
    description: "Fine rib crewneck in breathable stretch knit.",
    createdAt: "2025-07-20"
  },
  {
    id: "o1",
    title: "Nova Trench Coat",
    category: "Outerwear",
    price: 159,
    originalPrice: 189,
    rating: 4.8,
    colors: ["Camel", "Stone"],
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1400&auto=format&fit=crop",
    description: "Water-resistant double-breasted trench with removable belt.",
    createdAt: "2025-08-10"
  },
  {
    id: "b1",
    title: "Rhea Wide-Leg Pant",
    category: "Bottoms",
    price: 89,
    rating: 4.3,
    colors: ["Charcoal", "Oat"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1400&auto=format&fit=crop",
    description: "Drapey twill with a tailored high-rise and full-length leg.",
    createdAt: "2025-06-29"
  },
  {
    id: "a1",
    title: "Sera Leather Crossbody",
    category: "Accessories",
    price: 118,
    rating: 4.7,
    colors: ["Black", "Cognac"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1584916201218-ab77b8e0130d?q=80&w=1400&auto=format&fit=crop",
    description: "Minimal crossbody with interior pocket and magnetic closure.",
    createdAt: "2025-07-02"
  },
  {
    id: "d2",
    title: "Isla Floral Midi",
    category: "Dresses",
    price: 96,
    rating: 4.5,
    colors: ["Floral"],
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1400&auto=format&fit=crop",
    description: "Romantic v-neck midi with smocked back and flowy skirt.",
    createdAt: "2025-08-08"
  },
  {
    id: "t2",
    title: "Noa Linen Shirt",
    category: "Tops",
    price: 64,
    rating: 4.2,
    colors: ["White", "Sky"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1551854838-f2b5b3f87de1?q=80&w=1400&auto=format&fit=crop",
    description: "Relaxed linen button-up for warm days and easy layers.",
    createdAt: "2025-07-18"
  },
  {
    id: "o2",
    title: "Aria Cropped Jacket",
    category: "Outerwear",
    price: 129,
    rating: 4.1,
    colors: ["Olive", "Stone"],
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1509635022189-4fc1d3221044?q=80&w=1400&auto=format&fit=crop",
    description: "Boxy cropped jacket with utility pockets and snap closure.",
    createdAt: "2025-06-10"
  },
  {
    id: "b2",
    title: "Eden Midi Skirt",
    category: "Bottoms",
    price: 72,
    rating: 4.0,
    colors: ["Black", "Floral"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1400&auto=format&fit=crop",
    description: "Cut on the bias for a flattering drape with side zip.",
    createdAt: "2025-05-28"
  },
  {
    id: "a2",
    title: "Paloma Wool Scarf",
    category: "Accessories",
    price: 38,
    rating: 4.6,
    colors: ["Blush", "Oat"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1548686304-840f371403ea?q=80&w=1400&auto=format&fit=crop",
    description: "Soft merino blend scarf with fringe detail.",
    createdAt: "2025-08-05"
  }
];

const CATEGORIES = ["New", "Dresses", "Tops", "Bottoms", "Outerwear", "Accessories", "Sale"];
const SIZES = ["XS", "S", "M", "L", "XL", "One Size"];
const COLORS = ["Black", "Ivory", "Rose", "Olive", "Camel", "Stone", "Charcoal", "Oat", "Cognac", "Sage", "White", "Sky", "Floral", "Blush"];

/* State */
const state = {
  searchQuery: "",
  selectedCategories: new Set(),
  selectedSizes: new Set(),
  selectedColors: new Set(),
  minPrice: null,
  maxPrice: null,
  sort: "featured",
  cart: loadCart()
};

/* Elements */
const el = {
  productGrid: document.getElementById("productGrid"),
  resultsCount: document.getElementById("resultsCount"),
  sortSelect: document.getElementById("sortSelect"),
  searchInput: document.getElementById("searchInput"),
  clearSearch: document.getElementById("clearSearch"),
  categoryChips: document.getElementById("categoryChips"),
  sizeChips: document.getElementById("sizeChips"),
  colorChips: document.getElementById("colorChips"),
  minPrice: document.getElementById("minPrice"),
  maxPrice: document.getElementById("maxPrice"),
  applyPrice: document.getElementById("applyPrice"),
  clearFilters: document.getElementById("clearFilters"),
  cartDrawer: document.getElementById("cartDrawer"),
  openCart: document.getElementById("openCart"),
  cartItems: document.getElementById("cartItems"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartCount: document.getElementById("cartCount"),
  checkoutButton: document.getElementById("checkoutButton"),
  quickView: document.getElementById("quickView"),
  qvImage: document.getElementById("qvImage"),
  qvTitle: document.getElementById("qvTitle"),
  qvPrice: document.getElementById("qvPrice"),
  qvDesc: document.getElementById("qvDesc"),
  qvSize: document.getElementById("qvSize"),
  qvColor: document.getElementById("qvColor"),
  qvQty: document.getElementById("qvQty"),
  qvAdd: document.getElementById("qvAdd"),
  backdrop: document.getElementById("backdrop"),
  mobileNav: document.getElementById("mobileNav"),
  mobileNavToggle: document.querySelector(".mobile-nav-toggle"),
  year: document.getElementById("year")
};

/* Utils */
function formatMoney(value) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(value);
}

function debounce(fn, delay = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function saveCart(cart) {
  localStorage.setItem("luna_cart", JSON.stringify(cart));
}

function loadCart() {
  try { return JSON.parse(localStorage.getItem("luna_cart")) ?? []; } catch { return []; }
}

function getCartSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/* Render filter chips */
function renderChips(container, list, selectedSet) {
  container.innerHTML = "";
  list.forEach(label => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = label;
    btn.setAttribute("aria-pressed", selectedSet.has(label) ? "true" : "false");
    btn.addEventListener("click", () => {
      if (selectedSet.has(label)) selectedSet.delete(label); else selectedSet.add(label);
      btn.setAttribute("aria-pressed", selectedSet.has(label) ? "true" : "false");
      renderProducts();
    });
    container.appendChild(btn);
  });
}

/* Product card */
function createProductCard(product) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-media">
      ${hasDiscount ? '<span class="badge-corner">Sale</span>' : ''}
      <img src="${product.image}" alt="${product.title}" />
    </div>
    <div class="product-info">
      <p class="product-title">${product.title}</p>
      <div class="rating">${"★".repeat(Math.round(product.rating))}${"☆".repeat(5 - Math.round(product.rating))}</div>
      <div class="price">${formatMoney(product.price)} ${hasDiscount ? `<del>${formatMoney(product.originalPrice)}</del>` : ""}</div>
    </div>
    <div class="product-actions">
      <button class="btn btn-primary" data-add> Add to Cart</button>
      <button class="btn" data-quick>Quick View</button>
    </div>
  `;

  card.querySelector('[data-add]').addEventListener('click', () => addToCart(product, { size: product.sizes[0], color: product.colors[0], quantity: 1 }));
  card.querySelector('[data-quick]').addEventListener('click', () => openQuickView(product));
  card.querySelector('.product-media img').addEventListener('click', () => openQuickView(product));

  return card;
}

/* Filtering */
function applyFilters(items) {
  return items.filter(p => {
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const hay = `${p.title} ${p.category} ${p.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.selectedCategories.size && !state.selectedCategories.has(p.category)) return false;
    if (state.selectedSizes.size && !p.sizes.some(s => state.selectedSizes.has(s))) return false;
    if (state.selectedColors.size && !p.colors.some(c => state.selectedColors.has(c))) return false;
    if (state.minPrice !== null && p.price < state.minPrice) return false;
    if (state.maxPrice !== null && p.price > state.maxPrice) return false;
    return true;
  });
}

/* Sorting */
function applySort(items) {
  const arr = [...items];
  switch (state.sort) {
    case "price-asc": arr.sort((a,b) => a.price - b.price); break;
    case "price-desc": arr.sort((a,b) => b.price - a.price); break;
    case "rating-desc": arr.sort((a,b) => b.rating - a.rating); break;
    case "newest": arr.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
    default: /* featured */ arr.sort((a,b) => b.rating - a.rating); break;
  }
  return arr;
}

/* Render products */
function renderProducts() {
  const filtered = applyFilters(PRODUCTS);
  const sorted = applySort(filtered);
  el.productGrid.innerHTML = "";
  sorted.forEach(p => el.productGrid.appendChild(createProductCard(p)));
  el.resultsCount.textContent = `${sorted.length} item${sorted.length !== 1 ? 's' : ''}`;
}

/* Cart */
function addToCart(product, { size, color, quantity }) {
  const existing = state.cart.find(it => it.id === product.id && it.size === size && it.color === color);
  if (existing) existing.quantity += quantity; else state.cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, size, color, quantity });
  saveCart(state.cart);
  renderCart();
  openCart();
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  saveCart(state.cart);
  renderCart();
}

function changeQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + delta);
  saveCart(state.cart);
  renderCart();
}

function renderCart() {
  el.cartItems.innerHTML = "";
  if (state.cart.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'Your bag is empty.';
    el.cartItems.appendChild(empty);
  } else {
    state.cart.forEach((it, idx) => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${it.image}" alt="${it.title}" />
        <div class="meta">
          <strong>${it.title}</strong>
          <span class="muted">${it.color} · ${it.size}</span>
          <div class="qty">
            <button class="btn btn-sm" data-dec>-</button>
            <span>${it.quantity}</span>
            <button class="btn btn-sm" data-inc>+</button>
          </div>
        </div>
        <div>
          <div>${formatMoney(it.price * it.quantity)}</div>
          <button class="link" data-remove>Remove</button>
        </div>
      `;
      row.querySelector('[data-inc]').addEventListener('click', () => changeQty(idx, +1));
      row.querySelector('[data-dec]').addEventListener('click', () => changeQty(idx, -1));
      row.querySelector('[data-remove]').addEventListener('click', () => removeFromCart(idx));
      el.cartItems.appendChild(row);
    });
  }

  const subtotal = getCartSubtotal(state.cart);
  el.cartSubtotal.textContent = formatMoney(subtotal);
  el.cartCount.textContent = String(state.cart.reduce((n, it) => n + it.quantity, 0));
  el.checkoutButton.disabled = state.cart.length === 0;
}

function openCart() {
  el.cartDrawer.hidden = false;
  el.cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  el.cartDrawer.hidden = true;
  el.cartDrawer.setAttribute('aria-hidden', 'true');
}

/* Quick View */
let quickViewProduct = null;
function openQuickView(product) {
  quickViewProduct = product;
  el.qvImage.src = product.image;
  el.qvImage.alt = product.title;
  el.qvTitle.textContent = product.title;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  el.qvPrice.innerHTML = `${formatMoney(product.price)} ${hasDiscount ? `<del>${formatMoney(product.originalPrice)}</del>` : ''}`;
  el.qvDesc.textContent = product.description;
  el.qvQty.value = '1';
  renderChips(el.qvSize, product.sizes, new Set([product.sizes[0]]));
  renderChips(el.qvColor, product.colors, new Set([product.colors[0]]));
  el.quickView.removeAttribute('hidden');
  if (typeof el.quickView.showModal === 'function') el.quickView.showModal();
}

function closeQuickView() {
  if (typeof el.quickView.close === 'function') el.quickView.close();
  el.quickView.setAttribute('hidden', '');
}

/* Events */
function wireEvents() {
  // Header
  el.sortSelect.addEventListener('change', () => { state.sort = el.sortSelect.value; renderProducts(); });
  el.searchInput.addEventListener('input', debounce(() => { state.searchQuery = el.searchInput.value.trim(); renderProducts(); }, 250));
  el.clearSearch.addEventListener('click', () => { el.searchInput.value = ''; state.searchQuery = ''; renderProducts(); });

  // Filters
  renderChips(el.categoryChips, CATEGORIES.filter(c => c !== 'New' && c !== 'Sale'), state.selectedCategories);
  renderChips(el.sizeChips, SIZES, state.selectedSizes);
  renderChips(el.colorChips, COLORS, state.selectedColors);
  el.applyPrice.addEventListener('click', () => {
    const min = el.minPrice.value ? Number(el.minPrice.value) : null;
    const max = el.maxPrice.value ? Number(el.maxPrice.value) : null;
    state.minPrice = Number.isFinite(min) ? min : null;
    state.maxPrice = Number.isFinite(max) ? max : null;
    renderProducts();
  });
  document.getElementById('clearFilters').addEventListener('click', () => {
    state.selectedCategories.clear();
    state.selectedSizes.clear();
    state.selectedColors.clear();
    state.minPrice = null; state.maxPrice = null;
    el.minPrice.value = ''; el.maxPrice.value = '';
    renderChips(el.categoryChips, CATEGORIES.filter(c => c !== 'New' && c !== 'Sale'), state.selectedCategories);
    renderChips(el.sizeChips, SIZES, state.selectedSizes);
    renderChips(el.colorChips, COLORS, state.selectedColors);
    renderProducts();
  });

  // Category links
  document.querySelectorAll('[data-category]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = link.getAttribute('data-category');
      state.selectedCategories = new Set(cat ? [cat] : []);
      renderChips(el.categoryChips, CATEGORIES.filter(c => c !== 'New' && c !== 'Sale'), state.selectedCategories);
      renderProducts();
      window.scrollTo({ top: document.getElementById('products').offsetTop - 40, behavior: 'smooth' });
    });
  });

  // Cart drawer
  document.querySelectorAll('#cartDrawer [data-close]').forEach(btn => btn.addEventListener('click', closeCart));
  el.openCart.addEventListener('click', openCart);

  // Quick view
  el.qvAdd.addEventListener('click', () => {
    if (!quickViewProduct) return;
    const selectedSize = Array.from(el.qvSize.querySelectorAll('.chip')).find(c => c.getAttribute('aria-pressed') === 'true')?.textContent || quickViewProduct.sizes[0];
    const selectedColor = Array.from(el.qvColor.querySelectorAll('.chip')).find(c => c.getAttribute('aria-pressed') === 'true')?.textContent || quickViewProduct.colors[0];
    const quantity = Math.max(1, Number(el.qvQty.value) || 1);
    addToCart(quickViewProduct, { size: selectedSize, color: selectedColor, quantity });
    closeQuickView();
  });
  el.quickView.addEventListener('close', () => el.quickView.setAttribute('hidden', ''));
  el.quickView.addEventListener('click', (e) => { if (e.target.classList.contains('modal')) closeQuickView(); });
  document.querySelector('.modal-close').addEventListener('click', (e) => { e.preventDefault(); closeQuickView(); });

  // Mobile nav
  el.mobileNavToggle.addEventListener('click', () => { el.mobileNav.hidden = false; });
  el.mobileNav.querySelector('[data-close]').addEventListener('click', () => { el.mobileNav.hidden = true; });

  // Newsletter
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = /** @type {HTMLInputElement} */(document.getElementById('email')).value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email.');
      return;
    }
    e.target.reset();
    alert('Thanks for subscribing!');
  });
}

/* Init */
function init() {
  wireEvents();
  renderProducts();
  renderCart();
  if (el.year) el.year.textContent = String(new Date().getFullYear());
}

document.addEventListener('DOMContentLoaded', init);