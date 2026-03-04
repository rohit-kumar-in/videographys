/* ==========================================
   NexusFilms — Portfolio Page JavaScript
   ========================================== */

// ---- Portfolio Filter ----
function filterPortfolio(category, btn) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active');
        b.classList.add('text-gray-400');
        b.style.borderColor = '';
    });
    btn.classList.add('active');
    btn.classList.remove('text-gray-400');

    // Filter items
    const items = document.querySelectorAll('.portfolio-item');
    items.forEach(item => {
        const cats = item.getAttribute('data-category');
        if (category === 'all' || cats.includes(category)) {
            item.classList.remove('hidden-item');
            item.style.display = '';
        } else {
            item.classList.add('hidden-item');
            setTimeout(() => { item.style.display = 'none'; }, 500);
        }
    });
}

// ---- Lightbox ----
function openLightbox(src, title, desc) {
    const lb = document.getElementById('lightbox');
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightboxTitle').textContent = title || '';
    document.getElementById('lightboxDesc').textContent = desc || '';
    lb.classList.remove('hidden');
    lb.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    lb.classList.add('hidden');
    lb.classList.remove('flex');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
});
