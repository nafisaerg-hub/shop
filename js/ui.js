// Sahifa ko'rinishini chizuvchi funksiyalar (DOM bilan ishlash).
const $ = function (selector) { return document.querySelector(selector); };

const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9Z"/></svg>';

/* ---------- Mahsulot kartochkasi ---------- */
function productCard(p) {
  const fav = isFavorite(p.id) ? ' is-fav' : '';
  const tag = p.popular ? '<span class="card__tag">Top</span>' : '';
  const old = p.oldPrice ? '<s>' + money(p.oldPrice) + "</s>" : '';
  const photo = p.img
    ? '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" onerror="this.remove()">'
    : '';

  return '<article class="card" data-id="' + p.id + '" style="animation-delay:' + (p.id % 6) * 40 + 'ms">' +
    '<div class="card__media">' +
      '<span class="card__emoji">' + p.emoji + '</span>' +
      photo + tag +
      '<button class="card__fav' + fav + '" data-fav="' + p.id + '" aria-label="Sevimlilarga qo\'shish">' + HEART + '</button>' +
    '</div>' +
    '<div class="card__body">' +
      '<span class="card__cat">' + p.category + '</span>' +
      '<h3 class="card__title">' + p.name + '</h3>' +
      '<p class="card__desc">' + p.desc + '</p>' +
      '<span class="card__rating">★ ' + p.rating.toFixed(1) + '</span>' +
      '<div class="card__foot">' +
        '<div class="card__price">' + money(p.price) + " so'm" + old + '</div>' +
        '<button class="btn btn--primary btn--sm" data-add="' + p.id + '">Savatga</button>' +
      '</div>' +
    '</div>' +
  '</article>';
}

/* ---------- To'rlar ---------- */
function renderGrid(products, target, emptyEl) {
  target.innerHTML = products.map(productCard).join('');
  if (emptyEl) emptyEl.hidden = products.length > 0;
}

function renderHome() {
  renderGrid(popularProducts(), $('#popularGrid'));
}

function renderCatalog() {
  const list = filteredProducts();
  renderGrid(list, $('#catalogGrid'), $('#catalogEmpty'));
  $('#resultCount').textContent = list.length + ' ta mahsulot';
  $('#priceLabel').textContent = money(state.maxPrice);
  $('#priceRange').value = state.maxPrice;
  $('#sortSelect').value = state.sort;
  $('#categoryChips').querySelectorAll('.chip').forEach(function (chip) {
    chip.classList.toggle('is-active', chip.dataset.cat === state.category);
  });
}

function renderFavorites() {
  const favs = PRODUCTS.filter(function (p) { return isFavorite(p.id); });
  renderGrid(favs, $('#favGrid'), $('#favEmpty'));
  $('#favInfo').textContent = favs.length + ' ta mahsulot';
}

/* ---------- Badge'lar ---------- */
function updateBadges() {
  $('#cartCount').textContent = cartCount();
  $('#favCount').textContent = state.favorites.length;
}

/* ---------- Savat ---------- */
function cartRow(item) {
  const p = item.product;
  const media = p.img
    ? '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" onerror="this.remove()">'
    : p.emoji;
  return '<div class="cart-item" data-id="' + p.id + '">' +
    '<div class="cart-item__media">' + media + '</div>' +
    '<div>' +
      '<div class="cart-item__title">' + p.name + '</div>' +
      '<div class="cart-item__price">' + money(p.price) + " so'm</div>" +
      '<div class="qty">' +
        '<button data-qty="-1" data-id="' + p.id + '" aria-label="Kamaytirish">−</button>' +
        '<span>' + item.qty + '</span>' +
        '<button data-qty="1" data-id="' + p.id + '" aria-label="Ko\'paytirish">+</button>' +
      '</div>' +
    '</div>' +
    '<div class="cart-item__right">' +
      '<span class="cart-item__sum">' + money(p.price * item.qty) + " so'm</span>" +
      '<button class="remove" data-remove="' + p.id + '">O\'chirish</button>' +
    '</div>' +
  '</div>';
}

function renderCart() {
  const items = cartItems();
  $('#cartItems').innerHTML = items.map(cartRow).join('');
  const empty = items.length === 0;
  $('#cartLayout').hidden = empty;
  $('#cartEmpty').hidden = !empty;

  const fee = deliveryFee();
  $('#sumItems').textContent = cartCount() + ' dona';
  $('#sumDelivery').textContent = fee === 0 ? 'Bepul' : money(fee) + " so'm";
  $('#sumTotal').textContent = money(orderTotal()) + " so'm";
  $('#toCheckout').disabled = empty;
}

/* ---------- Buyurtma sahifasi ---------- */
function renderCheckout() {
  const items = cartItems();
  $('#checkoutList').innerHTML = items.map(function (i) {
    return '<div class="summary__mini"><span>' + i.product.name + ' × ' + i.qty +
      '</span><b>' + money(i.product.price * i.qty) + '</b></div>';
  }).join('');

  const fee = deliveryFee();
  $('#coItems').textContent = cartCount() + ' dona';
  $('#coDelivery').textContent = fee === 0 ? 'Bepul' : money(fee) + " so'm";
  $('#coTotal').textContent = money(orderTotal()) + " so'm";
}

/* ---------- Xabar (toast) ---------- */
let toastTimer = null;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2200);
}
