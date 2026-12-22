/* ========================================
   1. MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// Buka atau tutup menu saat tombol ditekan
if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');

        menuToggle.textContent = isOpen ? '✕' : '☰';
        menuToggle.setAttribute('aria-expanded', String(isOpen));

        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation' : 'Open navigation'
        );
    });

    // Tutup menu setelah salah satu tautan dipilih
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation');
        });
    });
}


/* ========================================
   2. SCROLL REVEAL ANIMATION
======================================== */

const revealElements = document.querySelectorAll(
    '.section-heading, .about-container, .education-history, .skill-card, .project-card, .contact-container'
);

// Tambahkan class reveal ke elemen yang akan dianimasikan
revealElements.forEach((element) => {
    element.classList.add('reveal');
});

// Tampilkan elemen ketika masuk ke area layar
if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {
    // Tampilkan semua elemen jika browser tidak mendukung IntersectionObserver
    revealElements.forEach((element) => {
        element.classList.add('show');
    });
}


/* ========================================
   3. ACTIVE NAVIGATION LINK
======================================== */

const pageSections = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window && pageSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const currentId = entry.target.getAttribute('id');

                    navLinks.forEach((link) => {
                        const isCurrent =
                            link.getAttribute('href') === `#${currentId}`;

                        link.classList.toggle('active', isCurrent);
                    });
                }
            });
        },
        {
            rootMargin: '-35% 0px -55% 0px'
        }
    );

    pageSections.forEach((section) => {
        sectionObserver.observe(section);
    });
}
