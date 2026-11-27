document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Hamburger Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const open = navLinks.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(open));
        });
    }

    // 2. Sticky Header Background on Scroll
    const header = document.getElementById("main-header");
    window.addEventListener("scroll", () => {
        if (!header) return;
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 3. 4-Slide Hero Slideshow with Zoom-Ins
    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");
    let currentIndex = 0;
    let slideInterval;

    function showHeroSlide(index) {
        if (slides.length === 0) return;

        if (index >= slides.length) currentIndex = 0;
        else if (index < 0) currentIndex = slides.length - 1;
        else currentIndex = index;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active-slide", i === currentIndex);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    function startAutoSlide() {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => {
            currentIndex++;
            showHeroSlide(currentIndex);
        }, 5000);
    }

    // Global controls for arrows and dots
    window.plusHeroSlides = function (n) {
        currentIndex += n;
        showHeroSlide(currentIndex);
        startAutoSlide();
    };

    window.currentHeroSlide = function (n) {
        currentIndex = n - 1;
        showHeroSlide(currentIndex);
        startAutoSlide();
    };

    // Initialize slideshow
    showHeroSlide(0);
    startAutoSlide();
});
    // Custom Page Loader
    window.addEventListener("load", () => {
        let loader = document.getElementById("page-loader");
        if (!loader) {
            loader = document.createElement("div");
            loader.id = "page-loader";
            loader.innerHTML = '<div class="loader-spinner"></div><div class="loader-text">Muguga Comprehensive School</div>';
            document.body.prepend(loader);
        }
        setTimeout(() => {
            loader.classList.add("loaded");
        }, 400);
    });

// Slideshow controls (data attributes replace inline onclick handlers)
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-hero-step]").forEach(function (el) {
        el.addEventListener("click", function () {
            if (window.plusHeroSlides) window.plusHeroSlides(Number(el.getAttribute("data-hero-step")));
        });
    });
    document.querySelectorAll("[data-hero-slide]").forEach(function (el) {
        el.addEventListener("click", function () {
            if (window.currentHeroSlide) window.currentHeroSlide(Number(el.getAttribute("data-hero-slide")));
        });
    });
});
