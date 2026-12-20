// ============================================
// AADYA BEAUTY PARLOUR — SCRIPT
// Smooth scroll + active nav + scroll animations
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    // ---------- 1. SMOOTH SCROLL FOR NAV LINKS ----------
    const navLinks = document.querySelectorAll('.nav a');

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            const targetId = link.getAttribute('href');
            if (!targetId || !targetId.startsWith('#')) return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            event.preventDefault();

            const headerOffset = 80;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });

    // ---------- 2. HIGHLIGHT ACTIVE NAV LINK ----------
    const sections = document.querySelectorAll('section[id]');

    function highlightNav() {
        let currentSectionId = '';

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 120;
            if (window.pageYOffset >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSectionId) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNav);
    highlightNav();

    // ---------- 3. AUTO-ADD REVEAL CLASSES ----------
    // Adds "reveal" class to elements we want to animate in.
    // No need to manually edit HTML.
    const revealSelectors = [
        '.about-text', '.about-image',
        '.feature', '.service-card', '.review-card',
        '.gallery-grid img',
        '.price-block', '.price-intro',
        '.brands-list', '.contact-grid',
        '.stats-bar',
        '.features-grid h2', '.services-grid', '.reviews-grid'
    ];

    revealSelectors.forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
            el.classList.add('reveal');
        });
    });

    // Stagger delays for grid children
    ['.feature', '.service-card', '.review-card', '.gallery-grid img'].forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el, index) {
            const delay = (index % 4) + 1;
            el.classList.add('reveal-delay-' + delay);
        });
    });

    // ---------- 4. SCROLL REVEAL OBSERVER ----------
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(function (el) {
        revealObserver.observe(el);
    });

    // ---------- 5. STATS COUNTER ANIMATION ----------
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        const statsSection = document.querySelector('.stats-bar');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
            countersAnimated = true;

            statNumbers.forEach(function (el) {
                const text = el.textContent.trim();
                const match = text.match(/^(\d+)(\.\d+)?(\D*)$/);
                if (!match) return;

                const target = parseFloat(match[1] + (match[2] || ''));
                const suffix = match[3] || '';
                const hasDecimal = !!match[2];
                const duration = 1800;
                const startTime = performance.now();

                function update(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = target * eased;

                    el.textContent = (hasDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(update);
                    } else {
                        el.textContent = (hasDecimal ? target.toFixed(1) : target) + suffix;
                    }
                }

                requestAnimationFrame(update);
            });
        }
    }

    window.addEventListener('scroll', animateCounters);
    animateCounters();

    // ---------- 6. HEADER SHRINK ON SCROLL ----------
    const header = document.querySelector('.header');

    function updateHeader() {
        if (!header) return;
        if (window.pageYOffset > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', updateHeader);
    updateHeader();

});