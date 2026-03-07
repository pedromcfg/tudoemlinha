/**
 * Menu lateral (hamburger) – inicialização em todas as páginas com header
 */
document.addEventListener('DOMContentLoaded', function() {
    var navHamburger = document.getElementById('navHamburger');
    var mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    var mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
    var mobileMenuClose = document.getElementById('mobileMenuClose');
    if (!navHamburger || !mobileMenuDrawer) return;

    function openMobileMenu() {
        document.body.classList.add('mobile-menu-open');
        if (mobileMenuOverlay) mobileMenuOverlay.setAttribute('aria-hidden', 'false');
        if (mobileMenuDrawer) mobileMenuDrawer.setAttribute('aria-hidden', 'false');
        navHamburger.setAttribute('aria-expanded', 'true');
    }
    function closeMobileMenu() {
        document.body.classList.remove('mobile-menu-open');
        if (mobileMenuOverlay) mobileMenuOverlay.setAttribute('aria-hidden', 'true');
        if (mobileMenuDrawer) mobileMenuDrawer.setAttribute('aria-hidden', 'true');
        navHamburger.setAttribute('aria-expanded', 'false');
    }

    navHamburger.addEventListener('click', openMobileMenu);
    if (mobileMenuOverlay) mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('.mobile-menu-link').forEach(function(link) {
        link.addEventListener('click', function() {
            closeMobileMenu();
        });
    });
});
