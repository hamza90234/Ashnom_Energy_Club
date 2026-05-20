document.addEventListener('DOMContentLoaded', function () {
    const header = document.querySelector('.site-header');
    const nav = document.querySelector('.site-nav');
    const navToggle = document.querySelector('.site-header__toggle');
    const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const fadeTargets = sections;

    // Prepare sections for the fade-in animation.
    fadeTargets.forEach(function (section) {
        section.classList.add('fade-section');
    });

    /**
     * Smoothly scrolls to a target section and accounts for the fixed header.
     */
    function smoothScroll(targetId) {
        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        const top = window.pageYOffset + target.getBoundingClientRect().top - (header ? header.offsetHeight + 12 : 0);

        window.scrollTo({
            top: Math.max(top, 0),
            behavior: 'smooth'
        });
    }

    /**
     * Highlights the navigation item for the section currently in view.
     */
    function highlightActiveNav() {
        const scrollPosition = window.scrollY + (header ? header.offsetHeight : 0) + 140;
        let activeSectionId = sections.length > 0 ? sections[0].id : '';

        sections.forEach(function (section) {
            if (scrollPosition >= section.offsetTop) {
                activeSectionId = section.id;
            }
        });

        navLinks.forEach(function (link) {
            const isActive = link.getAttribute('href') === '#' + activeSectionId;
            link.classList.toggle('is-active', isActive);
        });
    }

    /**
     * Adds the visible state to sections once they enter the viewport.
     */
    function fadeInOnScroll() {
        const revealPoint = window.innerHeight * 0.88;

        fadeTargets.forEach(function (section) {
            if (section.classList.contains('is-visible')) {
                return;
            }

            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop < revealPoint) {
                section.classList.add('is-visible');
            }
        });
    }

    // Handle navigation clicks with smooth scrolling.
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            const href = link.getAttribute('href');

            if (!href || !href.startsWith('#')) {
                return;
            }

            const target = document.querySelector(href);

            if (!target) {
                return;
            }

            event.preventDefault();
            smoothScroll(href);

            if (nav && nav.classList.contains('is-open')) {
                nav.classList.remove('is-open');
            }

            if (navToggle) {
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Toggle the mobile menu.
    if (navToggle && nav) {
        navToggle.addEventListener('click', function () {
            const isOpen = nav.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Update navigation states on scroll and resize.
    window.addEventListener('scroll', function () {
        highlightActiveNav();
        fadeInOnScroll();
    });

    window.addEventListener('resize', function () {
        highlightActiveNav();
        fadeInOnScroll();
    });

    // Run once on load so the initial state is correct.
    highlightActiveNav();
    fadeInOnScroll();
});
