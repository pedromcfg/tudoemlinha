/**
 * Carrinho demonstrativo (LocalStorage)
 * Tudo em Linha - uso apenas educativo/demonstrativo
 */
const CART_KEY = 'tudoemlinha_cart';
const ORDERS_KEY = 'tudoemlinha_orders';

function getCart() {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find(x =>
    x.name === item.name &&
    x.price === item.price &&
    (x.image === item.image || !item.image) &&
    (x.size || '') === (item.size || '')
  );
  if (existing) existing.quantity = (existing.quantity || 1) + 1;
  else cart.push({
    name: item.name,
    price: item.price,
    image: item.image || '',
    folder: item.folder || '',
    size: item.size || '',
    quantity: 1
  });
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function setQuantity(index, quantity) {
  const cart = getCart();
  if (quantity < 1) { cart.splice(index, 1); } else { cart[index].quantity = quantity; }
  saveCart(cart);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + (item.quantity || 1), 0);
}

function clearCart() {
  saveCart([]);
}

function updateCartCount() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(function(el) { el.textContent = count; });
}

function saveOrder(deliveryInfo) {
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
  orders.push({
    id: Date.now(),
    items: getCart(),
    total: getCartTotal(),
    delivery: deliveryInfo,
    date: new Date().toISOString()
  });
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  clearCart();
}
