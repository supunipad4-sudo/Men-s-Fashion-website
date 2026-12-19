/* =====================================================
   YASH FASHION — Interactive Storefront Logic
   ===================================================== */

const FREE_SHIPPING_LKR = 15000;
const SHIPPING_FEE_LKR = 550;
const LKR_TO_USD = 1 / 300;
const PROMO_CODE = 'YASH10';
const PROMO_RATE = 0.1;
const WHATSAPP_NUMBER = '94770000000';

const CATEGORIES = [
  {
    id: 'mens-fashion',
    name: 'Men’s Fashion',
    subtitle: 'Tailored & streetwear',
    image: 'assets/cat-mens-fashion.jpg',
  },
  {
    id: 'watches',
    name: 'Watches',
    subtitle: 'Chronograph & dress',
    image: 'assets/cat-watches.jpg',
  },
  {
    id: 'sunglasses',
    name: 'Sunglasses',
    subtitle: 'Polarized UV400',
    image: 'assets/cat-sunglasses.jpg',
  },
  {
    id: 'gym-wear',
    name: 'Gym Wear',
    subtitle: 'Performance essentials',
    image: 'assets/cat-gym-wear.jpg',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    subtitle: 'Leather & daily carry',
    image: 'assets/cat-accessories.jpg',
  },
];

const PRODUCTS = [
  {
    id: 'yf-overshirt-01',
    name: 'Olive Charcoal Overshirt',
    category: 'mens-fashion',
    priceLKR: 7450,
    compareLKR: 8900,
    rating: 4.9,
    reviews: 84,
    badge: 'Best Seller',
    badgeTone: 'gold',
    isNew: true,
    image: 'assets/cat-mens-fashion.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Olive Charcoal', 'Matte Black'],
    description:
      'Structured cotton-twill overshirt built for clean layering. Pairs effortlessly over heavyweight tees from weekday errands to evening outings.',
  },
  {
    id: 'yf-watch-01',
    name: 'Obsidian Chrono Watch',
    category: 'watches',
    priceLKR: 14900,
    compareLKR: 18500,
    rating: 5.0,
    reviews: 142,
    badge: 'Trending',
    badgeTone: 'gold',
    isNew: true,
    image: 'assets/cat-watches.jpg',
    sizes: ['42mm'],
    colors: ['Black / Steel', 'Gold Bezel'],
    description:
      'Brushed stainless-steel case with burnished gold markers, precision quartz chronograph movement, scratch-resistant mineral glass, and 5 ATM water resistance.',
  },
  {
    id: 'yf-shades-01',
    name: 'Solstice Gold Round Shades',
    category: 'sunglasses',
    priceLKR: 5600,
    compareLKR: 6800,
    rating: 4.8,
    reviews: 67,
    badge: 'UV400',
    badgeTone: 'dark',
    isNew: true,
    image: 'assets/cat-sunglasses.jpg',
    sizes: ['Standard'],
    colors: ['Brushed Gold', 'Matte Black'],
    description:
      'Ultra-light gold metal round frame equipped with dark green-slate polarized UV400 lenses. A clean architectural silhouette built for bright tropical days.',
  },
  {
    id: 'yf-gym-01',
    name: 'Apex Compression Tee',
    category: 'gym-wear',
    priceLKR: 4200,
    compareLKR: 4950,
    rating: 4.9,
    reviews: 118,
    badge: 'New Drop',
    badgeTone: 'gold',
    isNew: true,
    image: 'assets/cat-gym-wear.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Obsidian', 'Graphite'],
    description:
      'Four-way stretch sweat-wicking fabric sculpted for athletic movement. Breathable flatlock seams keep you locked in through heavy sessions.',
  },
  {
    id: 'yf-acc-01',
    name: 'Executive Leather Set',
    category: 'accessories',
    priceLKR: 6900,
    compareLKR: 8200,
    rating: 4.9,
    reviews: 53,
    badge: 'Gift Pick',
    badgeTone: 'dark',
    isNew: false,
    image: 'assets/cat-accessories.jpg',
    sizes: ['One Size'],
    colors: ['Pebbled Black'],
    description:
      'Curated daily-carry kit featuring a slim pebbled leather bifold wallet, matte silver chain bracelet, and minimalist cardholder in a gift-ready box.',
  },
  {
    id: 'yf-shirt-02',
    name: 'Sand Tailored Linen Shirt',
    category: 'mens-fashion',
    priceLKR: 6250,
    compareLKR: 0,
    rating: 4.8,
    reviews: 49,
    badge: 'Essential',
    badgeTone: 'dark',
    isNew: false,
    image: 'assets/prod-linen-shirt.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Warm Sand', 'Ivory'],
    description:
      'Breathable premium linen blend tailored with a relaxed shoulder and crisp collar — made for tropical warmth without sacrificing polish.',
  },
  {
    id: 'yf-watch-02',
    name: 'Champagne Leather Dress Watch',
    category: 'watches',
    priceLKR: 12800,
    compareLKR: 15200,
    rating: 4.9,
    reviews: 76,
    badge: 'Limited',
    badgeTone: 'gold',
    isNew: false,
    image: 'assets/prod-gold-watch.jpg',
    sizes: ['40mm'],
    colors: ['Espresso Leather'],
    description:
      'Ultra-slim brushed champagne-gold case paired with a genuine espresso leather strap and sunburst dial. Designed to slide neatly under any cuff.',
  },
  {
    id: 'yf-gym-02',
    name: 'Heather Studio Pullover Hoodie',
    category: 'gym-wear',
    priceLKR: 8400,
    compareLKR: 9800,
    rating: 5.0,
    reviews: 91,
    badge: 'Best Seller',
    badgeTone: 'dark',
    isNew: true,
    image: 'assets/prod-hoodie.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: ['Heather Grey', 'Charcoal'],
    description:
      '420 GSM French-terry cotton hoodie with relaxed shoulders and structured double-lined hood. Ideal for warm-ups, rest days, and outdoor streetwear.',
  },
  {
    id: 'yf-acc-02',
    name: 'Stealth Gym Duffel & Flask',
    category: 'accessories',
    priceLKR: 9750,
    compareLKR: 11500,
    rating: 4.9,
    reviews: 62,
    badge: 'Combo',
    badgeTone: 'gold',
    isNew: true,
    image: 'assets/prod-duffel.jpg',
    sizes: ['35L Kit'],
    colors: ['Matte Black'],
    description:
      'Water-resistant ballistic nylon cylindrical duffel with ventilated shoe compartment, bundled with a 750ml matte insulated steel flask.',
  },
  {
    id: 'yf-shades-02',
    name: 'Noir Polarized Wayfarers',
    category: 'sunglasses',
    priceLKR: 5200,
    compareLKR: 0,
    rating: 4.7,
    reviews: 41,
    badge: 'New',
    badgeTone: 'dark',
    isNew: false,
    image: 'assets/prod-amber-sunglasses.jpg',
    sizes: ['Standard'],
    colors: ['Gloss Black'],
    description:
      'Classic sculpted black acetate wayfarer frames with crisp polarized dark lenses. An effortless daily staple that sharpens both casual and smart outfits.',
  },
];

// -------- Persistent State --------
const state = {
  category: 'all',
  sort: 'featured',
  search: '',
  currency: loadStorage('yf_currency', 'LKR'),
  promoApplied: loadStorage('yf_promo', false),
  cart: loadStorage('yf_cart', []),
  wishlist: loadStorage('yf_wishlist', []),
  qvProduct: null,
  qvSize: '',
  qvColor: '',
};

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

// -------- Currency Formatting --------
function formatPrice(lkrAmount) {
  if (state.currency === 'USD') {
    const usd = lkrAmount * LKR_TO_USD;
    return `$${usd.toFixed(2)}`;
  }
  return `LKR ${Math.round(lkrAmount).toLocaleString('en-US')}`;
}

function getCategoryLabel(catId) {
  const found = CATEGORIES.find((c) => c.id === catId);
  return found ? found.name : catId;
}

// -------- DOM Helpers --------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function showToast(message) {
  const stack = $('#toastStack');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2600);
}

// -------- Render Categories --------
function renderCategories() {
  const grid = $('#categoriesGrid');
  grid.innerHTML = CATEGORIES.map((cat) => {
    const count = PRODUCTS.filter((p) => p.category === cat.id).length;
    return `
      <button type="button" class="cat-card" data-jump-category="${cat.id}" aria-label="Shop ${cat.name}">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
        <div class="cat-card-info">
          <div>
            <h3>${cat.name}</h3>
            <span>${cat.subtitle} • ${count} ${count === 1 ? 'item' : 'items'}</span>
          </div>
          <span class="cat-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </button>
    `;
  }).join('');
}

// -------- Render Filter Pills --------
function renderFilters() {
  const container = $('#filterPills');
  const options = [{ id: 'all', name: 'All' }, ...CATEGORIES];
  container.innerHTML = options
    .map(
      (opt) => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.category === opt.id}"
        class="filter-pill ${state.category === opt.id ? 'is-active' : ''}"
        data-filter="${opt.id}"
      >
        ${opt.name}
      </button>
    `
    )
    .join('');
}

// -------- Filter & Sort Products --------
function getFilteredProducts() {
  const term = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((item) => {
    const matchCat = state.category === 'all' || item.category === state.category;
    const matchSearch =
      !term ||
      item.name.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term) ||
      getCategoryLabel(item.category).toLowerCase().includes(term);
    return matchCat && matchSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.priceLKR - b.priceLKR);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.priceLKR - a.priceLKR);
  } else if (state.sort === 'newest') {
    list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
  }
  return list;
}

// -------- Render Products --------
function renderProducts() {
  const grid = $('#productsGrid');
  const empty = $('#emptyState');
  const countEl = $('#resultsCount');
  const list = getFilteredProducts();

  countEl.textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'}`;

  if (list.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = list
    .map((p) => {
      const saved = state.wishlist.includes(p.id);
      return `
      <article class="product-card">
        <div class="product-media">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          ${
            p.badge
              ? `<span class="product-badge ${p.badgeTone === 'gold' ? 'is-gold' : ''}">${p.badge}</span>`
              : ''
          }
          <button
            type="button"
            class="wishlist-toggle ${saved ? 'is-saved' : ''}"
            data-wishlist="${p.id}"
            aria-label="${saved ? 'Remove from wishlist' : 'Save to wishlist'}"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round">
              <path d="M12 20.5s-7.5-4.7-9.4-9.1C1.1 7.9 3.4 4.5 7 4.5c2 0 3.6 1 5 2.7 1.4-1.7 3-2.7 5-2.7 3.6 0 5.9 3.4 4.4 6.9-1.9 4.4-9.4 9.1-9.4 9.1Z" />
            </svg>
          </button>
          <div class="quick-actions">
            <button type="button" class="qa-btn qa-add" data-quick-add="${p.id}">Add to Bag</button>
            <button type="button" class="qa-btn qa-view" data-quick-view="${p.id}">View</button>
          </div>
        </div>
        <div class="product-info">
          <span class="product-cat">${getCategoryLabel(p.category)}</span>
          <button type="button" class="product-title" data-quick-view="${p.id}">${p.name}</button>
          <div class="product-meta">
            <div class="price-group">
              <span class="price-now">${formatPrice(p.priceLKR)}</span>
              ${
                p.compareLKR > p.priceLKR
                  ? `<span class="price-old">${formatPrice(p.compareLKR)}</span>`
                  : ''
              }
            </div>
            <span class="rating-mini"><span>★</span> ${p.rating.toFixed(1)}</span>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

// -------- Cart Calculations & Rendering --------
function getCartTotals() {
  const subtotal = state.cart.reduce((sum, entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    return sum + (product ? product.priceLKR * entry.qty : 0);
  }, 0);
  const discount = state.promoApplied ? Math.round(subtotal * PROMO_RATE) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_LKR ? 0 : SHIPPING_FEE_LKR;
  const total = afterDiscount + shipping;
  const totalQty = state.cart.reduce((sum, e) => sum + e.qty, 0);
  return { subtotal, discount, afterDiscount, shipping, total, totalQty };
}

function addToCart(productId, size, color, openDrawerAfter = true) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenSize = size || product.sizes[0];
  const chosenColor = color || product.colors[0];
  const key = `${productId}__${chosenSize}__${chosenColor}`;
  const existing = state.cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: product.id,
      size: chosenSize,
      color: chosenColor,
      qty: 1,
    });
  }

  saveStorage('yf_cart', state.cart);
  renderCart();
  showToast(`Added ${product.name} to bag`);
  if (openDrawerAfter) openCart();
}

function renderCart() {
  const { subtotal, discount, afterDiscount, shipping, total, totalQty } = getCartTotals();

  $('#cartCount').textContent = String(totalQty);
  $('#cartItemLabel').textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'items'}`;

  // Free shipping progress
  const remaining = Math.max(0, FREE_SHIPPING_LKR - afterDiscount);
  const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_LKR) * 100);
  $('#shippingBar').style.width = `${pct}%`;
  $('#shippingText').innerHTML =
    subtotal === 0
      ? `Free express delivery on orders over <strong>${formatPrice(FREE_SHIPPING_LKR)}</strong>`
      : remaining === 0
      ? `<strong>Unlocked!</strong> You qualify for free express delivery.`
      : `Add <strong>${formatPrice(remaining)}</strong> more for free express delivery.`;

  const container = $('#cartItems');
  const foot = $('#cartFoot');

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="drawer-empty">
        <p>Your shopping bag is currently empty.</p>
        <button type="button" class="btn btn-dark btn-sm" id="cartStartShopping">Start Shopping</button>
      </div>
    `;
    foot.hidden = true;
    const startBtn = $('#cartStartShopping');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        closeCart();
        document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
      });
    }
    return;
  }

  foot.hidden = false;
  container.innerHTML = state.cart
    .map((entry) => {
      const p = PRODUCTS.find((item) => item.id === entry.id);
      if (!p) return '';
      return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <strong>${p.name}</strong>
            <button type="button" class="remove-btn" data-remove-cart="${entry.key}">Remove</button>
          </div>
          <span class="cart-item-variant">${entry.color} • ${entry.size}</span>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button type="button" data-qty-minus="${entry.key}" aria-label="Decrease quantity">−</button>
              <span>${entry.qty}</span>
              <button type="button" data-qty-plus="${entry.key}" aria-label="Increase quantity">+</button>
            </div>
            <strong>${formatPrice(p.priceLKR * entry.qty)}</strong>
          </div>
        </div>
      </div>
    `;
    })
    .join('');

  $('#cartSubtotal').textContent = formatPrice(subtotal);
  $('#discountRow').hidden = !state.promoApplied;
  $('#cartDiscount').textContent = `-${formatPrice(discount)}`;
  $('#cartShipping').textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
  $('#cartTotal').textContent = formatPrice(total);
}

// -------- Wishlist --------
function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const p = PRODUCTS.find((item) => item.id === productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed from saved items`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved ${p ? p.name : 'item'} to wishlist`);
  }
  saveStorage('yf_wishlist', state.wishlist);
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  const count = state.wishlist.length;
  $('#wishlistCount').textContent = String(count);
  $('#wishlistItemLabel').textContent = `${count} saved`;

  const container = $('#wishlistItems');
  if (count === 0) {
    container.innerHTML = `
      <div class="drawer-empty">
        <p>No saved items yet. Tap the heart icon on any piece to keep it here.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist
    .map((id) => {
      const p = PRODUCTS.find((item) => item.id === id);
      if (!p) return '';
      return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <strong>${p.name}</strong>
            <button type="button" class="remove-btn" data-wishlist="${p.id}">Remove</button>
          </div>
          <span class="cart-item-variant">${getCategoryLabel(p.category)} • ${formatPrice(p.priceLKR)}</span>
          <div class="cart-item-bottom" style="margin-top:0.55rem;">
            <button type="button" class="btn btn-dark btn-sm" data-move-to-bag="${p.id}">Move to Bag</button>
          </div>
        </div>
      </div>
    `;
    })
    .join('');
}

// -------- Quick View Modal --------
function openQuickView(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  state.qvProduct = p;
  state.qvSize = p.sizes[0];
  state.qvColor = p.colors[0];

  renderQuickView();
  $('#quickViewModal').hidden = false;
  document.body.classList.add('no-scroll');
}

function renderQuickView() {
  const p = state.qvProduct;
  if (!p) return;
  const saved = state.wishlist.includes(p.id);

  $('#qvContent').innerHTML = `
    <div class="qv-media">
      <img src="${p.image}" alt="${p.name}" />
    </div>
    <div class="qv-body">
      <span class="product-cat">${getCategoryLabel(p.category)}</span>
      <h3 id="qvTitle">${p.name}</h3>
      <div class="qv-price">
        <span>${formatPrice(p.priceLKR)}</span>
        ${
          p.compareLKR > p.priceLKR
            ? `<span class="price-old" style="font-size:0.95rem;">${formatPrice(p.compareLKR)}</span>`
            : ''
        }
      </div>
      <div class="rating-mini"><span>★★★★★</span> ${p.rating.toFixed(1)} (${p.reviews} reviews)</div>
      <p class="qv-desc">${p.description}</p>

      <div>
        <span class="option-label">Color: ${state.qvColor}</span>
        <div class="option-pills">
          ${p.colors
            .map(
              (c) => `
            <button type="button" class="option-pill ${c === state.qvColor ? 'is-selected' : ''}" data-qv-color="${c}">${c}</button>
          `
            )
            .join('')}
        </div>
      </div>

      <div>
        <span class="option-label">Size: ${state.qvSize}</span>
        <div class="option-pills">
          ${p.sizes
            .map(
              (s) => `
            <button type="button" class="option-pill ${s === state.qvSize ? 'is-selected' : ''}" data-qv-size="${s}">${s}</button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="qv-actions">
        <button type="button" class="btn btn-primary btn-block" id="qvAddBtn">Add to Bag</button>
        <button type="button" class="btn btn-dark" data-wishlist="${p.id}" aria-label="Save item">
          ${saved ? 'Saved' : 'Save'}
        </button>
      </div>
    </div>
  `;
}

function closeQuickView() {
  $('#quickViewModal').hidden = true;
  document.body.classList.remove('no-scroll');
}

// -------- Drawers --------
function openCart() {
  $('#cartBackdrop').hidden = false;
  $('#cartDrawer').classList.add('is-open');
  $('#cartDrawer').setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeCart() {
  $('#cartBackdrop').hidden = true;
  $('#cartDrawer').classList.remove('is-open');
  $('#cartDrawer').setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function openWishlist() {
  $('#wishlistBackdrop').hidden = false;
  $('#wishlistDrawer').classList.add('is-open');
  $('#wishlistDrawer').setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeWishlist() {
  $('#wishlistBackdrop').hidden = true;
  $('#wishlistDrawer').classList.remove('is-open');
  $('#wishlistDrawer').setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

// -------- WhatsApp Order --------
function openWhatsAppOrder() {
  const { total, shipping, discount } = getCartTotals();
  const lines = state.cart.map((entry) => {
    const p = PRODUCTS.find((i) => i.id === entry.id);
    return `• ${p.name} (${entry.color}, ${entry.size}) × ${entry.qty} — ${formatPrice(p.priceLKR * entry.qty)}`;
  });
  const text = [
    'Hi Yash Fashion! I would like to order:',
    '',
    ...lines,
    '',
    discount > 0 ? `Discount (YASH10): -${formatPrice(discount)}` : null,
    `Delivery: ${shipping === 0 ? 'Free' : formatPrice(shipping)}`,
    `Total: ${formatPrice(total)}`,
  ]
    .filter(Boolean)
    .join('\n');

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// -------- Checkout Modal --------
function openCheckout() {
  closeCart();
  const { subtotal, discount, shipping, total, totalQty } = getCartTotals();
  $('#checkoutForm').hidden = false;
  $('#orderSuccess').hidden = true;
  $('#checkoutSummary').innerHTML = `
    <div class="summary-line"><span>Items (${totalQty})</span><strong>${formatPrice(subtotal)}</strong></div>
    ${discount > 0 ? `<div class="summary-line"><span>Promo (YASH10)</span><strong>-${formatPrice(discount)}</strong></div>` : ''}
    <div class="summary-line"><span>Express Delivery</span><strong>${shipping === 0 ? 'Free' : formatPrice(shipping)}</strong></div>
    <div class="summary-line" style="padding-top:0.35rem;border-top:1px solid var(--line);">
      <strong>Total Due</strong><strong>${formatPrice(total)}</strong>
    </div>
  `;
  $('#checkoutModal').hidden = false;
  document.body.classList.add('no-scroll');
}

function closeCheckout() {
  $('#checkoutModal').hidden = true;
  document.body.classList.remove('no-scroll');
}

// -------- Currency Sync --------
function setCurrency(curr) {
  state.currency = curr;
  saveStorage('yf_currency', curr);
  $$('.currency-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.currency === curr);
  });
  renderProducts();
  renderCart();
  renderWishlist();
  if (!$('#quickViewModal').hidden) renderQuickView();
}

// -------- Jump to Category --------
function jumpToCategory(catId) {
  state.category = catId;
  state.search = '';
  $('#searchInput').value = '';
  renderFilters();
  renderProducts();
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// -------- Events --------
function bindEvents() {
  // Sticky header shadow
  const header = $('#siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  });

  // Currency switch
  $$('.currency-btn').forEach((btn) => {
    btn.addEventListener('click', () => setCurrency(btn.dataset.currency));
  });

  // Mobile nav
  const mobileOverlay = $('#mobileNavOverlay');
  $('#mobileMenuBtn').addEventListener('click', () => {
    mobileOverlay.hidden = false;
    $('#mobileMenuBtn').setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
  });
  const closeMobileNav = () => {
    mobileOverlay.hidden = true;
    $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  };
  $('#mobileNavClose').addEventListener('click', closeMobileNav);
  mobileOverlay.addEventListener('click', (e) => {
    if (e.target === mobileOverlay) closeMobileNav();
  });
  $$('.mobile-nav-links a').forEach((a) => a.addEventListener('click', closeMobileNav));
  $('#mobileOpenCartBtn').addEventListener('click', () => {
    closeMobileNav();
    openCart();
  });

  // Search toggle
  const searchDrawer = $('#searchDrawer');
  const searchInput = $('#searchInput');
  $('#searchToggleBtn').addEventListener('click', () => {
    searchDrawer.hidden = !searchDrawer.hidden;
    if (!searchDrawer.hidden) searchInput.focus();
  });
  $('#searchCloseBtn').addEventListener('click', () => {
    searchDrawer.hidden = true;
    state.search = '';
    searchInput.value = '';
    renderProducts();
  });
  searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProducts();
    if (window.scrollY < 450 && state.search.length >= 2) {
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Sort select
  $('#sortSelect').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Reset filters
  $('#resetFiltersBtn').addEventListener('click', () => {
    state.category = 'all';
    state.search = '';
    state.sort = 'featured';
    searchInput.value = '';
    $('#sortSelect').value = 'featured';
    renderFilters();
    renderProducts();
  });

  // Cart & Wishlist open/close
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartCloseBtn').addEventListener('click', closeCart);
  $('#cartBackdrop').addEventListener('click', closeCart);

  $('#wishlistBtn').addEventListener('click', openWishlist);
  $('#wishlistCloseBtn').addEventListener('click', closeWishlist);
  $('#wishlistBackdrop').addEventListener('click', closeWishlist);

  // Quick View & Checkout close
  $('#qvCloseBtn').addEventListener('click', closeQuickView);
  $('#quickViewModal').addEventListener('click', (e) => {
    if (e.target.id === 'quickViewModal') closeQuickView();
  });

  $('#checkoutOpenBtn').addEventListener('click', openCheckout);
  $('#whatsappCartBtn').addEventListener('click', openWhatsAppOrder);
  $('#checkoutCloseBtn').addEventListener('click', closeCheckout);
  $('#checkoutModal').addEventListener('click', (e) => {
    if (e.target.id === 'checkoutModal') closeCheckout();
  });
  $('#orderDoneBtn').addEventListener('click', closeCheckout);

  // Promo form
  $('#promoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = $('#promoInput').value.trim().toUpperCase();
    const fb = $('#promoFeedback');
    fb.hidden = false;
    if (code === PROMO_CODE) {
      state.promoApplied = true;
      saveStorage('yf_promo', true);
      fb.classList.remove('is-error');
      fb.textContent = 'YASH10 applied — 10% off your order!';
      renderCart();
    } else {
      fb.classList.add('is-error');
      fb.textContent = 'Invalid code. Try YASH10 for 10% off.';
    }
  });

  // Checkout submit
  $('#checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#custName').value.trim();
    const phone = $('#custPhone').value.trim();
    const address = $('#custAddress').value.trim();
    const city = $('#custCity').value.trim();
    if (!name || !phone || !address || !city) {
      showToast('Please fill in all delivery fields.');
      return;
    }
    const ref = `YF-${Math.floor(100000 + Math.random() * 900000)}`;
    $('#orderRef').textContent = `Order Ref: ${ref}`;
    $('#orderSuccessMsg').textContent = `Thank you, ${name}! We’ve received your order for delivery to ${city}.`;
    $('#checkoutForm').hidden = true;
    $('#orderSuccess').hidden = false;
    state.cart = [];
    state.promoApplied = false;
    saveStorage('yf_cart', []);
    saveStorage('yf_promo', false);
    renderCart();
  });

  // Newsletter submit
  $('#newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#newsletterEmail');
    const val = input.value.trim();
    if (!val || !val.includes('@')) {
      showToast('Please enter a valid email address.');
      return;
    }
    input.value = '';
    showToast('Welcome! Use code YASH10 at checkout for 10% off.');
  });

  // Delegated clicks
  document.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-category]');
    if (jumpBtn) {
      jumpToCategory(jumpBtn.dataset.jumpCategory);
      return;
    }

    const filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) {
      state.category = filterBtn.dataset.filter;
      renderFilters();
      renderProducts();
      return;
    }

    const qaAdd = e.target.closest('[data-quick-add]');
    if (qaAdd) {
      addToCart(qaAdd.dataset.quickAdd);
      return;
    }

    const qaView = e.target.closest('[data-quick-view]');
    if (qaView) {
      openQuickView(qaView.dataset.quickView);
      return;
    }

    const wishBtn = e.target.closest('[data-wishlist]');
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.wishlist);
      if (!$('#quickViewModal').hidden) renderQuickView();
      return;
    }

    const moveBtn = e.target.closest('[data-move-to-bag]');
    if (moveBtn) {
      const id = moveBtn.dataset.moveToBag;
      state.wishlist = state.wishlist.filter((w) => w !== id);
      saveStorage('yf_wishlist', state.wishlist);
      renderWishlist();
      renderProducts();
      closeWishlist();
      addToCart(id);
      return;
    }

    const qvSize = e.target.closest('[data-qv-size]');
    if (qvSize) {
      state.qvSize = qvSize.dataset.qvSize;
      renderQuickView();
      return;
    }

    const qvColor = e.target.closest('[data-qv-color]');
    if (qvColor) {
      state.qvColor = qvColor.dataset.qvColor;
      renderQuickView();
      return;
    }

    if (e.target.closest('#qvAddBtn') && state.qvProduct) {
      const p = state.qvProduct;
      const sz = state.qvSize;
      const col = state.qvColor;
      closeQuickView();
      addToCart(p.id, sz, col, true);
      return;
    }

    const rmCart = e.target.closest('[data-remove-cart]');
    if (rmCart) {
      state.cart = state.cart.filter((i) => i.key !== rmCart.dataset.removeCart);
      saveStorage('yf_cart', state.cart);
      renderCart();
      return;
    }

    const plusBtn = e.target.closest('[data-qty-plus]');
    if (plusBtn) {
      const item = state.cart.find((i) => i.key === plusBtn.dataset.qtyPlus);
      if (item) {
        item.qty += 1;
        saveStorage('yf_cart', state.cart);
        renderCart();
      }
      return;
    }

    const minusBtn = e.target.closest('[data-qty-minus]');
    if (minusBtn) {
      const item = state.cart.find((i) => i.key === minusBtn.dataset.qtyMinus);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) {
          state.cart = state.cart.filter((i) => i.key !== item.key);
        }
        saveStorage('yf_cart', state.cart);
        renderCart();
      }
    }
  });

  // Escape key closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeWishlist();
      closeQuickView();
      closeCheckout();
      closeMobileNav();
    }
  });
}

// -------- Scroll Reveal --------
function initReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

// -------- Boot --------
function init() {
  $$('.currency-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.currency === state.currency);
  });
  renderCategories();
  renderFilters();
  renderProducts();
  renderCart();
  renderWishlist();
  bindEvents();
  initReveal();
}

document.addEventListener('DOMContentLoaded', init);
