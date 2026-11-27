/* Decodes Base64-protected contact details at runtime so scrapers reading raw HTML do not see them.
   Fallback hrefs point to contact.html, so links still work without JavaScript. */
(function () {
    "use strict";
    var EMAIL_RE = /^[^\s@<>"']{1,64}@[A-Za-z0-9.\-]{1,190}\.[A-Za-z]{2,}$/;
    var PHONE_RE = /^\+?[0-9 ()\-]{7,20}$/;

    function decode(v) {
        try {
            var s = atob(v || "");
            return /[\u0000-\u001F\u007F]/.test(s) ? "" : s;
        } catch (e) { return ""; }
    }
    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

    function run() {
        each("[data-mail]", function (el) {
            var v = decode(el.getAttribute("data-mail"));
            if (!EMAIL_RE.test(v)) return;
            el.setAttribute("href", "mailto:" + v);
            if (el.getAttribute("data-text") === "show") el.textContent = v;
        });
        each("[data-tel]", function (el) {
            var v = decode(el.getAttribute("data-tel"));
            if (!PHONE_RE.test(v)) return;
            el.setAttribute("href", "tel:" + v.replace(/[^0-9+]/g, ""));
            if (el.getAttribute("data-text") === "show") el.textContent = v;
        });
        each("[data-text-b64]", function (el) {
            var v = decode(el.getAttribute("data-text-b64"));
            if (EMAIL_RE.test(v) || PHONE_RE.test(v)) el.textContent = v;
        });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
})();
