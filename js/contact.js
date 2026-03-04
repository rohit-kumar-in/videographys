/* ==========================================
   NexusFilms — Contact Page JavaScript
   ========================================== */

// ---- Form Submission Handler ----
function handleSubmit(e) {
    e.preventDefault();
    const form = document.getElementById('contactForm');
    const btn = document.getElementById('submitBtn');
    const success = document.getElementById('successMessage');

    // Simulate sending
    btn.textContent = 'Sending...';
    btn.disabled = true;
    btn.style.opacity = '0.6';

    setTimeout(() => {
        form.style.display = 'none';
        success.classList.remove('hidden');
    }, 1500);
}
