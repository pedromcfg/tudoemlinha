// JavaScript para interatividade da página
document.addEventListener('DOMContentLoaded', function() {
    
    // Navbar scroll effects
    const topNav = document.getElementById('topNav');
    const bottomNav = document.querySelector('.bottom-nav');
    const mainContent = document.querySelector('.main-content');
    let lastScrollTop = 0;
    let isScrolling = false;
    
    function handleScroll() {
        if (isScrolling) return;
        
        isScrolling = true;
        requestAnimationFrame(() => {
            var isMobile = window.innerWidth <= 768;
            if (isMobile) {
                lastScrollTop = window.pageYOffset || document.documentElement.scrollTop;
                isScrolling = false;
                return;
            }
            
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollDirection = scrollTop > lastScrollTop ? 'down' : 'up';
            
            if (scrollTop > 50) {
                if (!topNav.classList.contains('scrolled')) {
                    topNav.classList.add('scrolled');
                    topNav.classList.remove('visible');
                    bottomNav.classList.add('expanded');
                    bottomNav.classList.remove('contracted');
                    mainContent.classList.add('navbar-expanded');
                }
            } else {
                if (topNav.classList.contains('scrolled')) {
                    topNav.classList.remove('scrolled');
                    topNav.classList.add('visible');
                    bottomNav.classList.remove('expanded');
                    bottomNav.classList.add('contracted');
                    mainContent.classList.remove('navbar-expanded');
                }
            }
            
            lastScrollTop = scrollTop;
            isScrolling = false;
        });
    }
    
    // Throttled scroll event
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(handleScroll, 10);
    });
    
    // Initialize navbar state
    topNav.classList.add('visible');
    bottomNav.classList.add('contracted');
    
    // Links da navbar navegam normalmente (index.html, catalog.html, âncoras #destaques, #novidades)

    // Animação dos brushstrokes
    const brushstrokes = document.querySelectorAll('.brushstroke');
    
    // Adicionar animação flutuante aos brushstrokes
    brushstrokes.forEach((stroke, index) => {
        stroke.style.animation = `float ${3 + index * 0.5}s ease-in-out infinite`;
        stroke.style.animationDelay = `${index * 0.2}s`;
    });

    // Efeito parallax suave nos cards
    const heroCards = document.querySelectorAll('.hero-card');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        heroCards.forEach((card, index) => {
            const speed = 0.1 + (index * 0.05);
            card.style.transform = `translateY(${rate * speed}px)`;
        });
    });

    // CTA "Explorar Coleções" e botão Novidades são links para catalog.html (sem lógica extra)

    // Carrinho e auth são geridos por cart.js e auth.js (LocalStorage)

    // Animações de entrada dos elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.hero-card, .nav-link');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Efeito de hover nos ícones sociais
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(5deg)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Adicionar CSS para animações
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(2deg); }
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .social-icon {
            transition: transform 0.3s ease;
        }
    `;
    document.head.appendChild(style);
});

// Função para adicionar mais interatividade se necessário
function addProductToCart(productName) {
    console.log(`Produto "${productName}" adicionado ao carrinho!`);
    // Aqui você pode integrar com um sistema de carrinho real
}

// Função para mostrar notificação
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #e67e22;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Carousel functionality
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Remove active class from all slides and dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Add active class to current slide and dot
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function startCarousel() {
        slideInterval = setInterval(nextSlide, 4000); // Change slide every 4 seconds
    }

    function stopCarousel() {
        clearInterval(slideInterval);
    }

    // Initialize carousel
    if (slides.length > 0) {
        showSlide(0);
        startCarousel();

        // Add click event to dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                stopCarousel();
                showSlide(index);
                startCarousel();
            });
        });

        // Pause carousel on hover
        const carouselContainer = document.querySelector('.carousel-container');
        if (carouselContainer) {
            carouselContainer.addEventListener('mouseenter', stopCarousel);
            carouselContainer.addEventListener('mouseleave', startCarousel);
        }
    }

    // Catálogo - pesquisa, filtros, ordenação, slider de preços, links para produto
    if (typeof CATALOG !== 'undefined') {
        const catalogGrid = document.getElementById('catalogGrid');
        const catalogEmpty = document.getElementById('catalogEmpty');
        const catalogSearchInput = document.getElementById('catalogSearchInput');
        const catalogCategorySelect = document.getElementById('catalogCategorySelect');
        const catalogSortSelect = document.getElementById('catalogSortSelect');
        const catalogPriceMinSlider = document.getElementById('catalogPriceMinSlider');
        const catalogPriceMaxSlider = document.getElementById('catalogPriceMaxSlider');
        const catalogPriceMinLabel = document.getElementById('catalogPriceMin');
        const catalogPriceMaxLabel = document.getElementById('catalogPriceMax');

        function getImagePath(folder, imageName) {
            var folderParts = (folder || '').split('/').map(function(p) { return encodeURIComponent(p); });
            return 'img/roupa/' + folderParts.join('/') + '/' + encodeURIComponent(imageName);
        }

        function getCatalogEntries() {
            var list = [];
            CATALOG.forEach(function(category, catIndex) {
                category.items.forEach(function(item, itemIndex) {
                    list.push({ category: category, catIndex: catIndex, item: item, itemIndex: itemIndex });
                });
            });
            return list;
        }

        function getFilteredAndSorted() {
            var categoryId = catalogCategorySelect ? catalogCategorySelect.value : '';
            var search = (catalogSearchInput && catalogSearchInput.value) ? catalogSearchInput.value.toLowerCase().trim() : '';
            var sort = catalogSortSelect ? catalogSortSelect.value : 'default';
            var priceMin = catalogPriceMinSlider ? parseInt(catalogPriceMinSlider.value, 10) : 0;
            var priceMax = catalogPriceMaxSlider ? parseInt(catalogPriceMaxSlider.value, 10) : 200;
            var list = getCatalogEntries();
            if (categoryId) list = list.filter(function(e) { return e.category.id === categoryId; });
            if (search) list = list.filter(function(e) {
                return e.item.name.toLowerCase().indexOf(search) !== -1 || e.category.name.toLowerCase().indexOf(search) !== -1;
            });
            list = list.filter(function(e) { return e.item.price >= priceMin && e.item.price <= priceMax; });
            if (sort === 'price-asc') list.sort(function(a, b) { return a.item.price - b.item.price; });
            else if (sort === 'price-desc') list.sort(function(a, b) { return b.item.price - a.item.price; });
            else if (sort === 'name-asc') list.sort(function(a, b) { return (a.item.name || '').localeCompare(b.item.name || ''); });
            else if (sort === 'name-desc') list.sort(function(a, b) { return (b.item.name || '').localeCompare(a.item.name || ''); });
            return list;
        }

        function renderCatalog() {
            if (!catalogGrid) return;
            var list = getFilteredAndSorted();
            catalogGrid.innerHTML = '';
            list.forEach(function(entry) {
                var category = entry.category;
                var item = entry.item;
                var imgPath = getImagePath(category.folder, item.image);
                var productUrl = 'product.html?cat=' + entry.catIndex + '&idx=' + entry.itemIndex;
                var card = document.createElement('div');
                card.className = 'catalog-card';
                card.innerHTML =
                    '<a href="' + productUrl + '" class="catalog-card-link">' +
                    '<div class="catalog-card-image">' +
                    '<img src="' + imgPath + '" alt="' + (item.name || '').replace(/"/g, '&quot;') + '" loading="lazy" onerror="this.style.background=\'#eee\';this.onerror=null;">' +
                    '</div>' +
                    '<div class="catalog-card-info">' +
                    '<h3 class="catalog-card-name">' + (item.name || '') + '</h3>' +
                    '<p class="catalog-card-price">' + item.price + ' €</p>' +
                    '</div></a>' +
                    '<button type="button" class="add-to-cart-btn catalog-card-add">Adicionar ao carrinho</button>';
                catalogGrid.appendChild(card);
                var addBtn = card.querySelector('.catalog-card-add');
                if (addBtn && typeof addToCart === 'function') {
                    addBtn.addEventListener('click', function(ev) {
                        ev.preventDefault();
                        ev.stopPropagation();
                        addToCart({ name: item.name, price: item.price, image: item.image, folder: category.folder });
                    });
                }
            });
            if (catalogEmpty) catalogEmpty.classList.toggle('hidden', list.length > 0);
        }

        function initCatalogToolbar() {
            if (catalogCategorySelect) {
                CATALOG.forEach(function(category) {
                    if (category.items.length === 0) return;
                    var opt = document.createElement('option');
                    opt.value = category.id;
                    opt.textContent = category.name;
                    catalogCategorySelect.appendChild(opt);
                });
                // Pré-seleção da categoria a partir do URL (ex.: catalog.html?category=bikinis)
                var params = new URLSearchParams(window.location.search);
                var initialCategory = params.get('category');
                if (initialCategory) {
                    for (var i = 0; i < catalogCategorySelect.options.length; i++) {
                        if (catalogCategorySelect.options[i].value === initialCategory) {
                            catalogCategorySelect.value = initialCategory;
                            break;
                        }
                    }
                }
            }
            var maxPrice = 200;
            getCatalogEntries().forEach(function(e) { if (e.item.price > maxPrice) maxPrice = e.item.price; });
            if (catalogPriceMinSlider) { catalogPriceMinSlider.max = maxPrice; }
            if (catalogPriceMaxSlider) { catalogPriceMaxSlider.max = maxPrice; catalogPriceMaxSlider.value = maxPrice; }
            if (catalogPriceMaxLabel) catalogPriceMaxLabel.textContent = maxPrice;
            function updatePriceLabels() {
                if (catalogPriceMinLabel) catalogPriceMinLabel.textContent = catalogPriceMinSlider ? catalogPriceMinSlider.value : 0;
                if (catalogPriceMaxLabel) catalogPriceMaxLabel.textContent = catalogPriceMaxSlider ? catalogPriceMaxSlider.value : maxPrice;
            }
            if (catalogPriceMinSlider) catalogPriceMinSlider.addEventListener('input', function() { updatePriceLabels(); renderCatalog(); });
            if (catalogPriceMaxSlider) catalogPriceMaxSlider.addEventListener('input', function() { updatePriceLabels(); renderCatalog(); });
            if (catalogSearchInput) catalogSearchInput.addEventListener('input', function() { renderCatalog(); });
            if (catalogCategorySelect) catalogCategorySelect.addEventListener('change', function() { renderCatalog(); });
            if (catalogSortSelect) catalogSortSelect.addEventListener('change', function() { renderCatalog(); });
        }

        initCatalogToolbar();
        renderCatalog();
    }
});