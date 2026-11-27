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

// Inquiry form: validation, honeypot, safe mailto dispatch
document.addEventListener("DOMContentLoaded", () => {
    "use strict";
    const form = document.getElementById("inquiry-form");
    if (!form) return;

    const status = document.getElementById("form-status");
    const f = (id) => document.getElementById(id);
    const CATEGORIES = ["Admissions", "Fees", "Academics", "General"];
    const NAME_RE = /^[\p{L}][\p{L} .'\-]{1,99}$/u;
    const EMAIL_RE = /^[^\s@<>"']{1,64}@[A-Za-z0-9.\-]{1,190}\.[A-Za-z]{2,}$/;
    const PHONE_RE = /^\+?[0-9 ()\-]{7,20}$/;
    let busy = false;

    // strip control characters (blocks header injection) and trim
    const clean = (v) => String(v || "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
    const oneLine = (v) => clean(v).replace(/[\r\n]+/g, " ");

    function decodeRecipient() {
        try {
            const v = atob(form.getAttribute("data-recipient") || "");
            return EMAIL_RE.test(v) ? v : "";
        } catch (e) { return ""; }
    }

    function show(msg, ok) {
        if (!status) return;
        status.textContent = msg;
        status.className = "form-status " + (ok ? "ok" : "error");
    }

    function mark(el, bad) {
        if (!el) return;
        el.classList.toggle("input-error", bad);
        el.setAttribute("aria-invalid", bad ? "true" : "false");
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (busy) return;

        // honeypot: real visitors never fill this field
        const trap = f("website_url");
        if (trap && trap.value) return;

        const name = oneLine(f("inq-name") && f("inq-name").value);
        const email = oneLine(f("inq-email") && f("inq-email").value);
        const phone = oneLine(f("inq-phone") && f("inq-phone").value);
        const cat = oneLine(f("inq-category") && f("inq-category").value);
        const msg = clean(f("inq-message") && f("inq-message").value);

        const errors = [];
        const badName = !NAME_RE.test(name);
        const badEmail = !EMAIL_RE.test(email);
        const badPhone = phone !== "" && !PHONE_RE.test(phone);
        const badCat = CATEGORIES.indexOf(cat) === -1;
        const badMsg = msg.length < 10 || msg.length > 1500;
        mark(f("inq-name"), badName); mark(f("inq-email"), badEmail);
        mark(f("inq-phone"), badPhone); mark(f("inq-category"), badCat); mark(f("inq-message"), badMsg);

        if (badName) errors.push("Enter your full name (2-100 letters).");
        if (badEmail) errors.push("Enter a valid email address.");
        if (badPhone) errors.push("Phone number may only contain digits, spaces, + ( ) -.");
        if (badCat) errors.push("Choose an inquiry category.");
        if (badMsg) errors.push("Message must be 10-1500 characters.");
        if (errors.length) { show(errors.join(" "), false); return; }

        const to = decodeRecipient();
        if (!to) { show("The form could not load the school address. Please use the Contact page links instead.", false); return; }

        const subject = "[" + cat + "] Inquiry from " + name;
        const body = "Name: " + name + "\nEmail: " + email + (phone ? "\nPhone: " + phone : "") + "\n\n" + msg;
        busy = true;
        show("Opening your email app. If nothing opens, email the school directly from the details above.", true);
        window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        setTimeout(() => { busy = false; }, 3000);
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
