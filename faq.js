document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const open = navLinks.classList.toggle("show");
            menuToggle.setAttribute("aria-expanded", String(open));
        });
    }

    // 2. FAQ Accordion Toggle
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        const questionBtn = item.querySelector(".faq-question");
        if (!questionBtn) return;
        questionBtn.setAttribute("aria-expanded", "false");
        questionBtn.addEventListener("click", () => {
            // Optional: Close others
            faqItems.forEach(other => {
                if (other !== item) other.classList.remove("active");
            });
            item.classList.toggle("active");
            faqItems.forEach(el => {
                const b = el.querySelector(".faq-question");
                if (b) b.setAttribute("aria-expanded", String(el.classList.contains("active")));
            });
        });
    });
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
