// ============================================
// AADYA BEAUTY PARLOUR — SCRIPT
// Smooth scroll + active nav + scroll animations + auto slideshow + price search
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
            const revealSelectors = [
        '.about-text', '.about-image',
        '.feature', '.service-card', '.review-card',
        '.price-intro', '.faq-item',
        '.brands-list', '.contact-grid',
        '.stats-bar', '.radial-diagram',
        '.features-grid h2', '.services-grid', '.reviews-grid'
    ];

    revealSelectors.forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
            el.classList.add('reveal');
        });
    });

    // Stagger delays for grid children
    ['.feature', '.service-card', '.review-card'].forEach(function (sel) {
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

    // ---------- 7. AUTO SLIDESHOW ----------
    const slideshow = document.getElementById('slideshow');
    const track = document.getElementById('slideshow-track');
    const slides = track ? track.querySelectorAll('.slide') : [];
    const prevBtn = document.getElementById('slideshow-prev');
    const nextBtn = document.getElementById('slideshow-next');
    const dotsContainer = document.getElementById('slideshow-dots');
    const captionEl = document.getElementById('slideshow-caption');

    if (slideshow && slides.length > 0) {
        let currentSlide = 0;
        const totalSlides = slides.length;
        const AUTO_DELAY = 3500; // 3.5 seconds
        let autoTimer = null;

        // Create dots
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.className = 'slideshow-dot';
            dot.setAttribute('aria-label', 'Go to photo ' + (i + 1));
            dot.addEventListener('click', function () {
                goToSlide(i);
                resetAutoPlay();
            });
            dotsContainer.appendChild(dot);
        }
        const dots = dotsContainer.querySelectorAll('.slideshow-dot');

        function goToSlide(index) {
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;

            currentSlide = index;
            track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

            dots.forEach(function (dot, i) {
                dot.classList.toggle('active', i === currentSlide);
            });

            const img = slides[currentSlide].querySelector('img');
            if (img && captionEl) {
                captionEl.textContent = img.alt;
            }
        }

        function nextSlide() { goToSlide(currentSlide + 1); }
        function prevSlide() { goToSlide(currentSlide - 1); }

        function startAutoPlay() {
            if (autoTimer) clearInterval(autoTimer);
            autoTimer = setInterval(nextSlide, AUTO_DELAY);
        }

        function stopAutoPlay() {
            if (autoTimer) {
                clearInterval(autoTimer);
                autoTimer = null;
            }
        }

        function resetAutoPlay() {
            stopAutoPlay();
            startAutoPlay();
        }

        nextBtn.addEventListener('click', function () {
            nextSlide();
            resetAutoPlay();
        });

        prevBtn.addEventListener('click', function () {
            prevSlide();
            resetAutoPlay();
        });

        slideshow.addEventListener('mouseenter', stopAutoPlay);
        slideshow.addEventListener('mouseleave', startAutoPlay);

        // Touch swipe on mobile
        let touchStartX = 0;
        let touchEndX = 0;

        slideshow.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        slideshow.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            const swipeDistance = touchEndX - touchStartX;
            if (Math.abs(swipeDistance) < 50) return;
            if (swipeDistance < 0) nextSlide();
            else prevSlide();
            resetAutoPlay();
        }, { passive: true });

        // Start
        goToSlide(0);
        startAutoPlay();
    }

    // ---------- 8. PRICE LIST SEARCH ----------
    const priceSearch = document.getElementById('price-search');
    const priceBlocks = document.querySelectorAll('.price-block');
    const noResults = document.getElementById('price-no-results');

    if (priceSearch && priceBlocks.length > 0) {
        priceSearch.addEventListener('input', function () {
            const query = priceSearch.value.trim().toLowerCase();
            let visibleCount = 0;

            priceBlocks.forEach(function (block) {
                const summary = block.querySelector('summary');
                const categoryName = summary ? summary.textContent.toLowerCase() : '';
                const allText = block.textContent.toLowerCase();

                if (!query) {
                    // Empty search — show all, keep them collapsed (except first)
                    block.style.display = '';
                    block.classList.remove('search-match');
                    block.open = block === priceBlocks[0];
                    visibleCount++;
                    return;
                }

                // If the query matches the category name OR any text inside the block
                const matchesCategory = categoryName.includes(query);
                const matchesContent = allText.includes(query);

                if (matchesCategory || matchesContent) {
                    block.style.display = '';
                    block.classList.add('search-match');
                    block.open = true; // auto-open matched blocks
                    visibleCount++;
                } else {
                    block.style.display = 'none';
                    block.classList.remove('search-match');
                }
            });

            // Show/hide no-results message
            if (noResults) {
                if (visibleCount === 0 && query) {
                    noResults.classList.add('show');
                } else {
                    noResults.classList.remove('show');
                }
            }
        });
    }

});