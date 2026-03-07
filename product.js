/**
 * Página de produto individual - lê ?cat= & idx= da URL
 */
function getProductFromUrl() {
  var params = new URLSearchParams(window.location.search);
  var cat = parseInt(params.get('cat'), 10);
  var idx = parseInt(params.get('idx'), 10);
  if (isNaN(cat) || isNaN(idx) || !CATALOG[cat] || !CATALOG[cat].items[idx]) return null;
  return { category: CATALOG[cat], categoryIndex: cat, item: CATALOG[cat].items[idx], itemIndex: idx };
}

function getImagePath(folder, imageName) {
  var folderParts = (folder || '').split('/').map(function(p) { return encodeURIComponent(p); });
  return 'img/roupa/' + folderParts.join('/') + '/' + encodeURIComponent(imageName);
}

function renderProductPage() {
  var product = getProductFromUrl();
  var contentEl = document.getElementById('productContent');
  var notFoundEl = document.getElementById('productNotFound');
  if (!contentEl) return;
  if (!product) {
    contentEl.classList.add('hidden');
    if (notFoundEl) notFoundEl.classList.remove('hidden');
    return;
  }
  if (notFoundEl) notFoundEl.classList.add('hidden');
  contentEl.classList.remove('hidden');
  var c = product.category;
  var item = product.item;
  var imgPath = getImagePath(c.folder, item.image);
  contentEl.innerHTML =
    '<div class="product-detail">' +
    '<div class="product-detail-image">' +
    '<img src="' + imgPath + '" alt="' + (item.name || '').replace(/"/g, '&quot;') + '">' +
    '</div>' +
    '<div class="product-detail-info">' +
    '<p class="product-detail-category">' + (c.name || '') + '</p>' +
    '<h1 class="product-detail-name">' + (item.name || '') + '</h1>' +
    '<p class="product-detail-price">' + (item.price || 0) + ' €</p>' +
    '<button type="button" class="cta-button add-to-cart-btn" id="productAddToCart">Adicionar ao carrinho</button>' +
    '<a href="catalog.html" class="product-detail-back">← Voltar ao catálogo</a>' +
    '</div>' +
    '</div>';
  document.title = (item.name || 'Produto') + ' - Tudo em Linha';
  var btn = document.getElementById('productAddToCart');
  if (btn) btn.addEventListener('click', function() {
    addToCart({ name: item.name, price: item.price, image: item.image, folder: c.folder });
  });
}
