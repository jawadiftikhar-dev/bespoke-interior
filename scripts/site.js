// bespoke-site.js
// Shared site chrome: navigation, scroll progress, reveals, header state.
(function () {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Only enable the custom cursor where one exists and a mouse is present.
    if (finePointer && document.getElementById("cursorRing")) {
        document.documentElement.classList.add("has-custom-cursor");
    }

    // ========== MOBILE NAVIGATION ==========
    const navToggle = document.getElementById("navToggle");
    const primaryNav = document.getElementById("primaryNav");

    if (navToggle && primaryNav) {
        const setNavOpen = (open) => {
            navToggle.setAttribute("aria-expanded", String(open));
            navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
            primaryNav.classList.toggle("is-open", open);
        };

        navToggle.addEventListener("click", () => {
            setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
        });

        primaryNav.addEventListener("click", (event) => {
            if (event.target.closest("a")) setNavOpen(false);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key !== "Escape") return;
            if (navToggle.getAttribute("aria-expanded") !== "true") return;
            setNavOpen(false);
            navToggle.focus();
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 920) setNavOpen(false);
        }, { passive: true });
    }

    // ========== CURRENT PAGE INDICATION ==========
    const pageKey = document.body.dataset.page;
    if (pageKey) {
        const currentLink = document.querySelector(`.sh-nav a[data-nav="${pageKey}"]`);
        if (currentLink) currentLink.setAttribute("aria-current", "page");
    }

    // ========== HEADER STATE ==========
    const header = document.querySelector(".site-header");
    if (header) {
        const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
        window.addEventListener("scroll", syncHeader, { passive: true });
        syncHeader();
    }

    // ========== SCROLL PROGRESS ==========
    const progressBar = document.getElementById("scrollProgress");
    if (progressBar) {
        let progressTicking = false;
        const updateProgress = () => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            progressBar.style.width = docHeight > 0
                ? ((window.scrollY / docHeight) * 100).toFixed(3) + "%"
                : "0%";
            progressTicking = false;
        };
        window.addEventListener("scroll", () => {
            if (progressTicking) return;
            progressTicking = true;
            requestAnimationFrame(updateProgress);
        }, { passive: true });
        window.addEventListener("resize", updateProgress, { passive: true });
        updateProgress();
    }

    // ========== REVEAL-ON-SCROLL (progressive enhancement) ==========
    const revealTargets = Array.from(document.querySelectorAll(
        ".banner-overline, .banner-title, .banner-sub, .team-card, .testi-card, .faq-item, .pricing-card, .anim-fade-up"
    ));

    if (revealTargets.length) {
        if (!prefersReducedMotion && "IntersectionObserver" in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const delay = parseInt(el.dataset.delay || 0, 10);
                    window.setTimeout(() => el.classList.add("revealed"), delay);
                    observer.unobserve(el);
                });
            }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
            revealTargets.forEach((el) => observer.observe(el));
        } else {
            revealTargets.forEach((el) => el.classList.add("revealed"));
        }
    }

    // ========== FOOTER YEAR ==========
    const yearEl = document.getElementById("footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
