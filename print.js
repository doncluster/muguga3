/* Print buttons and the admission form's print-on-submit (replaces inline handlers so a strict CSP can be used). */
(function () {
    "use strict";
    document.addEventListener("DOMContentLoaded", function () {
        Array.prototype.forEach.call(document.querySelectorAll("[data-print]"), function (el) {
            el.addEventListener("click", function () { window.print(); });
        });
        Array.prototype.forEach.call(document.querySelectorAll("form[data-print-on-submit]"), function (f) {
            f.addEventListener("submit", function (e) { e.preventDefault(); window.print(); });
        });
    });
})();
