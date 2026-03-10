/**
 * Página do carrinho - listar itens, totais, link para checkout
 */
function renderCartPage() {
  var cart = getCart();
  var container = document.getElementById('cartItems');
  var emptyEl = document.getElementById('cartEmpty');
  var footerEl = document.getElementById('cartFooter');
  var totalEl = document.getElementById('cartTotalValue');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '';
    if (emptyEl) emptyEl.classList.remove('hidden');
    if (footerEl) footerEl.classList.add('hidden');
    return;
  }

  if (emptyEl) emptyEl.classList.add('hidden');
  if (footerEl) footerEl.classList.remove('hidden');
  if (totalEl) totalEl.textContent = getCartTotal().toFixed(2) + ' €';

  container.innerHTML = cart.map(function(item, i) {
    var qty = item.quantity || 1;
    var folderParts = (item.folder || '').split('/').map(function(p) { return encodeURIComponent(p); });
    var imgPath = item.imagePath || (item.folder && item.image ? ('img/roupa/' + folderParts.join('/') + '/' + encodeURIComponent(item.image)) : '');
    if (!imgPath) imgPath = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80"%3E%3Crect fill="%23eee" width="80" height="80"/%3E%3C/svg%3E';
    return '<div class="cart-row" data-index="' + i + '">' +
      '<div class="cart-row-image">' +
      '<img src="' + imgPath + '" alt="' + (item.name || '').replace(/"/g, '&quot;') + '">' +
      '</div>' +
      '<div class="cart-row-info">' +
      '<h3 class="cart-row-name">' + (item.name || '') + '</h3>' +
      (item.size ? '<p class="cart-row-size">Tamanho: ' + item.size + '</p>' : '') +
      '<p class="cart-row-price">' + (item.price || 0) + ' € × ' + qty + ' = ' + ((item.price || 0) * qty).toFixed(2) + ' €</p>' +
      '<div class="cart-row-qty">' +
      '<button type="button" class="qty-btn" data-action="minus">−</button>' +
      '<span class="qty-value">' + qty + '</span>' +
      '<button type="button" class="qty-btn" data-action="plus">+</button>' +
      '</div>' +
      '</div>' +
      '<button type="button" class="cart-row-remove" title="Remover"><i class="fas fa-trash-alt"></i></button>' +
      '</div>';
  }).join('');

  container.querySelectorAll('.qty-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var row = this.closest('.cart-row');
      var idx = parseInt(row.getAttribute('data-index'), 10);
      var action = this.getAttribute('data-action');
      var cart = getCart();
      var qty = cart[idx].quantity || 1;
      if (action === 'plus') setQuantity(idx, qty + 1);
      else if (action === 'minus') setQuantity(idx, qty - 1);
      renderCartPage();
    });
  });
  container.querySelectorAll('.cart-row-remove').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var row = this.closest('.cart-row');
      var idx = parseInt(row.getAttribute('data-index'), 10);
      removeFromCart(idx);
      renderCartPage();
    });
  });
}

if (typeof getCart !== 'undefined' && typeof updateCartCount !== 'undefined') {
  updateCartCount();
}
if (typeof updateNavbarAuth !== 'undefined') updateNavbarAuth();
document.addEventListener('DOMContentLoaded', function() {
  renderCartPage();
});
