/**
 * Checkout - resumo do carrinho, formulário de entrega, gravar encomenda (LocalStorage)
 */
function renderCheckout() {
  var cart = getCart();
  var summaryEl = document.getElementById('checkoutSummary');
  var formBlock = document.getElementById('checkoutFormBlock');
  var successBlock = document.getElementById('checkoutSuccess');
  if (!summaryEl) return;

  if (cart.length === 0) {
    if (formBlock) formBlock.classList.add('hidden');
    if (successBlock) {
      successBlock.classList.remove('hidden');
      successBlock.innerHTML = '<p>O carrinho está vazio.</p><a href="catalog.html" class="cta-button">Ver catálogo</a>';
    }
    return;
  }

  var total = getCartTotal();
  summaryEl.innerHTML = '<h2 class="checkout-summary-title">Resumo</h2>' +
    '<ul class="checkout-summary-list">' +
    cart.map(function(item) {
      var qty = item.quantity || 1;
      return '<li>' + (item.name || '') + ' × ' + qty + ' — ' + ((item.price || 0) * qty).toFixed(2) + ' €</li>';
    }).join('') +
    '</ul>' +
    '<p class="checkout-summary-total"><strong>Total: ' + total.toFixed(2) + ' €</strong></p>';
}

document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  if (typeof updateNavbarAuth !== 'undefined') updateNavbarAuth();
  renderCheckout();

  var form = document.getElementById('checkoutForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var cart = getCart();
      if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
      }
      var delivery = {
        name: document.getElementById('deliveryName').value.trim(),
        email: document.getElementById('deliveryEmail').value.trim(),
        phone: document.getElementById('deliveryPhone').value.trim(),
        address: document.getElementById('deliveryAddress').value.trim()
      };
      saveOrder(delivery);
      document.getElementById('checkoutFormBlock').classList.add('hidden');
      document.getElementById('checkoutSuccess').classList.remove('hidden');
    });
  }
});
