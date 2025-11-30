document.addEventListener('DOMContentLoaded', function() {

    // 1. Sticky Navigation Bar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Smooth Scrolling for Navigation Links (KRUSIAL untuk Single-Page Layout)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Mencegah lompatan standar
            const targetId = this.getAttribute('href');
            // Melakukan scroll ke elemen target dengan efek mulus
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 3. Simulasi Pengiriman Formulir Kontak
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            // Menggunakan primary color (Cyan) untuk status sukses
            formStatus.textContent = 'Terima kasih, pesan Anda telah terkirim! Saya akan segera menghubungi Anda.';
            formStatus.style.color = 'var(--primary-color)'; 
            
            setTimeout(() => {
                contactForm.reset();
                formStatus.textContent = '';
            }, 3000);
        });
    }

});