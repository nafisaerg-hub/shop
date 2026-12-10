// Asosiy mantiq: sahifalar, qidiruv, filtrlar, savat, sevimlilar, buyurtma.
const pages = ['home', 'catalog', 'favorites', 'cart', 'checkout'];

function showPage(name) {
  if (pages.indexOf(name) === -1) name = 'home';

  pages.forEach(function (page) {
    const el = document.getElementById('page-' + page);
    if (el) el.classList.toggle('is-active', page === name);
  });

  document.querySelectorAll('.nav__link').forEach(function (link) {
    link.classList.toggle('is-active', link.dataset.nav === name);
  });

  if (name === 'catalog') renderCatalog();
  if (name === 'favorites') renderFavorites();
  if (name === 'cart') renderCart();
  if (name === 'checkout') {
    renderCheckout();
    if (cartItems().length === 0) {
      showPage('cart');
      toast('Avval savatga mahsulot qo\'shing');
      return;
    }
    resetCheckout();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Kategoriya tugmalari ---------- */
function buildCategoryChips() {
  $('#categoryChips').innerHTML = CATEGORIES.map(function (cat) {
    return '<button class="chip" data-cat="' + cat + '">' + cat + '</button>';
  }).join('');
}

/* ---------- Buyurtma formasini tayyorlash ---------- */
function resetCheckout() {
  $('#checkoutBody').hidden = false;
  $('#orderSuccess').hidden = true;
}

function setError(input, message) {
  const field = input.closest('.field');
  field.classList.toggle('has-error', Boolean(message));
  const errorBox = field.querySelector('.field__error');
  if (errorBox) errorBox.textContent = message || '';
}

function validateOrder() {
  const name = $('#fName');
  const phone = $('#fPhone');
  const address = $('#fAddress');
  let ok = true;

  if (name.value.trim().length < 3) {
    setError(name, 'Ismingizni to\'liq yozing (kamida 3 harf)');
    ok = false;
  } else setError(name, '');

  const digits = phone.value.replace(/\D/g, '');
  if (digits.length < 9) {
    setError(phone, 'Telefon raqam noto\'g\'ri (masalan: +998 90 123 45 67)');
    ok = false;
  } else setError(phone, '');

  if (address.value.trim().length < 8) {
    setError(address, 'Manzilni batafsil yozing');
    ok = false;
  } else setError(address, '');

  return ok;
}

function submitOrder(event) {
  event.preventDefault();
  if (!validateOrder()) {
    toast('Formada xatolar bor, tekshiring');
    return;
  }

  const payEl = document.querySelector('input[name="pay"]:checked');
  const order = createOrder({
    name: $('#fName').value.trim(),
    phone: $('#fPhone').value.trim(),
    address: $('#fAddress').value.trim(),
    note: $('#fNote').value.trim(),
    pay: payEl ? payEl.value : 'Naqd'
  });

  $('#orderNumber').textContent = order.number;
  $('#orderInfo').textContent = order.items.length + ' ta mahsulot, jami ' +
    money(order.total) + " so'm. " + order.customer.pay + " bilan to'lov. " +
    order.customer.address + ' manziliga yetkazamiz.';

  clearCart();
  updateBadges();
  renderCart();
  $('#checkoutBody').hidden = true;
  $('#orderSuccess').hidden = false;
  $('#orderForm').reset();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  toast('Buyurtmangiz qabul qilindi!');
}

/* ---------- Bosish hodisalari ---------- */
function handleClick(event) {
  const navBtn = event.target.closest('[data-nav]');
  if (navBtn) {
    event.preventDefault();
    showPage(navBtn.dataset.nav);
    return;
  }

  const addBtn = event.target.closest('[data-add]');
  if (addBtn) {
    const product = getProduct(addBtn.dataset.add);
    addToCart(addBtn.dataset.add);
    updateBadges();
    renderCart();
    toast(product.name + ' savatga qo\'shildi');
    addBtn.textContent = 'Qo\'shildi ✓';
    setTimeout(function () { addBtn.textContent = 'Savatga'; }, 1000);
    return;
  }

  const favBtn = event.target.closest('[data-fav]');
  if (favBtn) {
    const added = toggleFavorite(favBtn.dataset.fav);
    favBtn.classList.toggle('is-fav', added);
    updateBadges();
    if (document.getElementById('page-favorites').classList.contains('is-active')) renderFavorites();
    toast(added ? 'Sevimlilarga qo\'shildi 💜' : 'Sevimlilardan olib tashlandi');
    return;
  }

  const qtyBtn = event.target.closest('[data-qty]');
  if (qtyBtn) {
    changeQty(qtyBtn.dataset.id, Number(qtyBtn.dataset.qty));
    updateBadges();
    renderCart();
    if (document.getElementById('page-checkout').classList.contains('is-active')) renderCheckout();
    return;
  }

  const removeBtn = event.target.closest('[data-remove]');
  if (removeBtn) {
    removeFromCart(removeBtn.dataset.remove);
    updateBadges();
    renderCart();
    toast('Mahsulot savatdan olib tashlandi');
    return;
  }

  const chip = event.target.closest('.chip');
  if (chip) {
    state.category = chip.dataset.cat;
    renderCatalog();
  }
}

/* ---------- Boshlash ---------- */
function init() {
  loadShop();
  buildCategoryChips();
  renderHome();
  renderCatalog();
  renderFavorites();
  renderCart();
  updateBadges();
  showPage('home');

  document.addEventListener('click', handleClick);
  $('#orderForm').addEventListener('submit', submitOrder);

  $('#search').addEventListener('input', function (e) {
    state.query = e.target.value;
    renderCatalog();
    if (state.query.trim() !== '') showPage('catalog');
  });

  $('#priceRange').addEventListener('input', function (e) {
    state.maxPrice = Number(e.target.value);
    renderCatalog();
  });

  $('#sortSelect').addEventListener('change', function (e) {
    state.sort = e.target.value;
    renderCatalog();
  });

  $('#resetFilters').addEventListener('click', function () {
    state.category = 'Barchasi';
    state.query = '';
    state.maxPrice = MAX_PRICE;
    state.sort = 'popular';
    $('#search').value = '';
    renderCatalog();
    toast('Filtrlar tozalandi');
  });

  $('#toCheckout').addEventListener('click', function () {
    showPage('checkout');
  });

  $('#clearCart').addEventListener('click', function () {
    if (cartCount() === 0) return;
    clearCart();
    updateBadges();
    renderCart();
    toast('Savat bo\'shatildi');
  });

  ['#fName', '#fPhone', '#fAddress'].forEach(function (selector) {
    $(selector).addEventListener('input', function (e) { setError(e.target, ''); });
  });
}

document.addEventListener('DOMContentLoaded', init);
