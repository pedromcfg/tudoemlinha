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
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollDirection = scrollTop > lastScrollTop ? 'down' : 'up';
            
            if (scrollTop > 50) {
                // Scrolling down - hide top navbar and expand bottom navbar
                if (!topNav.classList.contains('scrolled')) {
                    topNav.classList.add('scrolled');
                    topNav.classList.remove('visible');
                    bottomNav.classList.add('expanded');
                    bottomNav.classList.remove('contracted');
                    mainContent.classList.add('navbar-expanded');
                }
            } else {
                // At top - show top navbar and contract bottom navbar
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
    
    // Smooth scroll para links de navegação
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Aqui você pode adicionar lógica para navegar para seções específicas
            console.log('Navegando para:', this.textContent);
        });
    });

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

    // Interação com o botão CTA
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Adicionar efeito de ripple
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            // Remover o ripple após a animação
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Aqui você pode adicionar lógica para redirecionar ou mostrar mais produtos
            console.log('Botão CTA clicado!');
        });
    }

    // Contador do carrinho (simulação)
    const cartCount = document.querySelector('.cart-count');
    let cartItems = 0;

    // Simular adição de itens ao carrinho
    function updateCartCount() {
        cartCount.textContent = cartItems;
        if (cartItems > 0) {
            cartCount.style.background = '#e67e22';
        } else {
            cartCount.style.background = '#e67e22';
        }
    }

    // Adicionar itens ao carrinho quando clicar nos cards
    heroCards.forEach(card => {
        card.addEventListener('click', function() {
            cartItems++;
            updateCartCount();
            
            // Adicionar feedback visual
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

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
});