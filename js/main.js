/* ==========================================
   NexusFilms — Global JavaScript
   ========================================== */

// ---- Mobile Menu Toggle ----
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');
    menu.classList.toggle('hidden');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
}

// ---- Navbar Scroll Effect ----
(function () {
    const nav = document.getElementById('navbar');
    if (!nav) return;

    // Only apply dynamic scroll effect on the home page (hero present)
    const hasHero = document.getElementById('home');
    if (hasHero) {
        window.addEventListener('scroll', () => {
            nav.classList.toggle('bg-dark-500/95', window.scrollY > 50);
            nav.classList.toggle('nav-blur', window.scrollY > 50);
            nav.classList.toggle('shadow-lg', window.scrollY > 50);
        });
    }
})();

// ---- Fade-In on Scroll (Intersection Observer) ----
(function () {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
})();
