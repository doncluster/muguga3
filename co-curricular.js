document.addEventListener("DOMContentLoaded", () => {
    // Mobile Navigation Menu Toggle
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const open = navLinks.classList.toggle("show");
            menuToggle.setAttribute("aria-expanded", String(open));
        });
    }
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
