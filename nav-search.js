/**
 * Pesquisa na navbar - sugestões com links para páginas de produto
 */
function getAllProducts() {
  var list = [];
  if (typeof CATALOG === 'undefined') return list;
  for (var c = 0; c < CATALOG.length; c++) {
    for (var i = 0; i < CATALOG[c].items.length; i++) {
      list.push({
        cat: c,
        idx: i,
        name: CATALOG[c].items[i].name,
        categoryName: CATALOG[c].name,
        price: CATALOG[c].items[i].price
      });
    }
  }
  return list;
}

function searchProducts(query) {
  if (!query || query.length < 2) return [];
  var q = query.toLowerCase().trim();
  return getAllProducts().filter(function(p) {
    return p.name.toLowerCase().indexOf(q) !== -1 || p.categoryName.toLowerCase().indexOf(q) !== -1;
  }).slice(0, 8);
}

function initNavSearch() {
  var container = document.getElementById('navSearchContainer');
  if (!container) return;
  container.innerHTML = '<div class="nav-search-wrap">' +
    '<button type="button" class="nav-search-btn" id="navSearchBtn" aria-label="Pesquisar"><i class="fas fa-search"></i></button>' +
    '<div class="nav-search-box hidden" id="navSearchBox">' +
    '<input type="text" class="nav-search-input" id="navSearchInput" placeholder="Pesquisar produtos..." autocomplete="off">' +
    '<div class="nav-search-suggestions" id="navSearchSuggestions"></div>' +
    '</div></div>';
  var btn = document.getElementById('navSearchBtn');
  var box = document.getElementById('navSearchBox');
  var input = document.getElementById('navSearchInput');
  var suggestions = document.getElementById('navSearchSuggestions');
  if (!btn || !box || !input) return;
  btn.addEventListener('click', function() {
    box.classList.toggle('hidden');
    if (!box.classList.contains('hidden')) input.focus();
  });
  document.addEventListener('click', function(e) {
    if (!container.contains(e.target)) box.classList.add('hidden');
  });
  input.addEventListener('input', function() {
    var q = this.value;
    var results = searchProducts(q);
    if (results.length === 0) {
      suggestions.innerHTML = q.length >= 2 ? '<p class="nav-search-no">Nenhum resultado</p>' : '';
      suggestions.classList.toggle('hidden', true);
      return;
    }
    suggestions.innerHTML = results.map(function(p) {
      return '<a href="product.html?cat=' + p.cat + '&idx=' + p.idx + '" class="nav-search-item">' +
        '<span class="nav-search-item-name">' + p.name + '</span>' +
        '<span class="nav-search-item-meta">' + p.categoryName + ' · ' + p.price + ' €</span></a>';
    }).join('');
    suggestions.classList.remove('hidden');
  });
  input.addEventListener('blur', function() {
    setTimeout(function() {
      var active = document.querySelector('.nav-search-item:hover');
      if (!active) suggestions.classList.add('hidden');
    }, 150);
  });
}
