/**
 * feelings - Premium Website Interactions
 * Smooth animations, scroll effects, and micro-interactions
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // Loading Screen
    // =========================================
    const loadingScreen = document.getElementById('loadingScreen');
    
    const hideLoading = () => {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            document.body.style.overflow = '';
        }
    };

    // Prevent scroll during loading
    document.body.style.overflow = 'hidden';

    // Hide loading after animation completes
    setTimeout(hideLoading, 2000);

    // Fallback: hide on window load
    window.addEventListener('load', () => {
        setTimeout(hideLoading, 500);
    });

    // =========================================
    // Custom Cursor (Desktop only)
    // =========================================
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');

    if (cursorDot && cursorRing && window.innerWidth > 1024) {
        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
        });

        // Smooth ring follow
        const animateRing = () => {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            cursorRing.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
            requestAnimationFrame(animateRing);
        };
        animateRing();

        // Hover effect on interactive elements
        const hoverTargets = document.querySelectorAll('a, button, .service__item, .production__card, .news__item, .leaf-node, .diagram-box');
        hoverTargets.forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
        });
    }

    // =========================================
    // Scroll-triggered Animations
    // =========================================
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = parseFloat(el.dataset.delay) || 0;
                
                setTimeout(() => {
                    el.classList.add('is-visible');
                }, delay * 1000);

                animationObserver.unobserve(el);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });

    // =========================================
    // Header Scroll Effect
    // =========================================
    const header = document.getElementById('header');
    let lastScrollY = 0;
    let ticking = false;

    const updateHeader = () => {
        const scrollY = window.scrollY;

        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScrollY = scrollY;
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }, { passive: true });

    // =========================================
    // Mobile Navigation
    // =========================================
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');

    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileNav.classList.toggle('active');
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        });

        // Close on link click
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // =========================================
    // Smooth Scroll for Anchor Links
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =========================================
    // Back to Top Button
    // =========================================
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        const toggleBackToTop = () => {
            if (window.scrollY > 600) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        };

        window.addEventListener('scroll', toggleBackToTop, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // =========================================
    // Parallax Effect on Hero
    // =========================================
    const heroVisual = document.querySelector('.hero__visual');
    const heroOrbs = document.querySelectorAll('.hero__gradient-orb');

    if (heroVisual && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const heroHeight = document.querySelector('.hero').offsetHeight;
            
            if (scrollY < heroHeight) {
                const progress = scrollY / heroHeight;
                heroVisual.style.transform = `translateY(${scrollY * 0.15}px)`;
                
                heroOrbs.forEach((orb, i) => {
                    const speed = 0.05 + (i * 0.03);
                    orb.style.transform = `translateY(${scrollY * speed}px)`;
                });
            }
        }, { passive: true });
    }

    // =========================================
    // Counter Animation for Flow Steps
    // =========================================
    const flowItems = document.querySelectorAll('.flow__item');
    
    const flowObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 80);
                flowObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    flowItems.forEach(item => {
        flowObserver.observe(item);
    });

    // =========================================
    // Staggered Card Animations
    // =========================================
    const cardContainers = document.querySelectorAll('.production__grid, .news__list');
    
    cardContainers.forEach(container => {
        const cards = container.children;
        const cardObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                Array.from(cards).forEach((card, i) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, i * 120);
                });
                cardObserver.unobserve(container);
            }
        }, { threshold: 0.1 });
        
        cardObserver.observe(container);
    });

    // =========================================
    // Active Navigation Highlight
    // =========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.header__item a');

    const highlightNav = () => {
        const scrollY = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

});
