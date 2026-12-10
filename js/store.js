// Do'kon holati: savat, sevimlilar, filtrlar. Hammasi localStorage'da saqlanadi.
const KEYS = { cart: 'novashop.cart', fav: 'novashop.fav', orders: 'novashop.orders' };
const DELIVERY_FEE = 20000;
const FREE_DELIVERY_FROM = 1500000;

const state = {
  cart: {},            // { mahsulotId: soni }
  favorites: [],       // [mahsulotId]
  category: 'Barchasi',
  query: '',
  maxPrice: MAX_PRICE,
  sort: 'popular'
};

/* ---------- localStorage bilan ishlash ---------- */
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveCart() {
  localStorage.setItem(KEYS.cart, JSON.stringify(state.cart));
}

function saveFavorites() {
  localStorage.setItem(KEYS.fav, JSON.stringify(state.favorites));
}

function loadShop() {
  const cart = readJSON(KEYS.cart, {});
  const fav = readJSON(KEYS.fav, []);
  state.cart = cart && typeof cart === 'object' ? cart : {};
  state.favorites = Array.isArray(fav) ? fav : [];
}

/* ---------- Yordamchi funksiyalar ---------- */
function money(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function getProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === Number(id); }) || null;
}

/* ---------- Savat ---------- */
function addToCart(id) {
  const key = String(id);
  state.cart[key] = (state.cart[key] || 0) + 1;
  saveCart();
}

function changeQty(id, delta) {
  const key = String(id);
  const next = (state.cart[key] || 0) + delta;
  if (next <= 0) {
    delete state.cart[key];
  } else {
    state.cart[key] = next;
  }
  saveCart();
}

function removeFromCart(id) {
  delete state.cart[String(id)];
  saveCart();
}

function clearCart() {
  state.cart = {};
  saveCart();
}

function cartItems() {
  return Object.keys(state.cart).map(function (key) {
    const product = getProduct(key);
    return product ? { product: product, qty: state.cart[key] } : null;
  }).filter(Boolean);
}

function cartCount() {
  return Object.values(state.cart).reduce(function (a, b) { return a + b; }, 0);
}

function cartTotal() {
  return cartItems().reduce(function (sum, item) {
    return sum + item.product.price * item.qty;
  }, 0);
}

function deliveryFee() {
  if (cartTotal() === 0) return 0;
  return cartTotal() >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
}

function orderTotal() {
  return cartTotal() + deliveryFee();
}

/* ---------- Sevimlilar ---------- */
function isFavorite(id) {
  return state.favorites.indexOf(Number(id)) !== -1;
}

function toggleFavorite(id) {
  const num = Number(id);
  const index = state.favorites.indexOf(num);
  if (index === -1) {
    state.favorites.push(num);
  } else {
    state.favorites.splice(index, 1);
  }
  saveFavorites();
  return index === -1;
}

/* ---------- Filtr va qidiruv ---------- */
function filteredProducts() {
  const q = state.query.trim().toLowerCase();
  let list = PRODUCTS.filter(function (p) {
    const matchCategory = state.category === 'Barchasi' || p.category === state.category;
    const text = (p.name + ' ' + p.desc + ' ' + p.category).toLowerCase();
    const matchQuery = q === '' || text.indexOf(q) !== -1;
    const matchPrice = p.price <= state.maxPrice;
    return matchCategory && matchQuery && matchPrice;
  });

  const sorters = {
    cheap: function (a, b) { return a.price - b.price; },
    expensive: function (a, b) { return b.price - a.price; },
    rating: function (a, b) { return b.rating - a.rating; },
    popular: function (a, b) { return (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.rating - a.rating; }
  };
  return list.sort(sorters[state.sort] || sorters.popular);
}

function popularProducts() {
  return PRODUCTS
    .filter(function (p) { return p.popular; })
    .sort(function (a, b) { return a.rating - b.rating; })
    .slice(0, 7);
}

/* ---------- Buyurtma ---------- */
function createOrder(formData) {
  const order = {
    number: 'NS-' + String(Date.now()).slice(-6),
    date: new Date().toLocaleString('ru-RU'),
    customer: formData,
    items: cartItems().map(function (i) {
      return { name: i.product.name, qty: i.qty, price: i.product.price };
    }),
    total: orderTotal()
  };
  const orders = readJSON(KEYS.orders, []);
  orders.push(order);
  localStorage.setItem(KEYS.orders, JSON.stringify(orders));
  return order;
}
