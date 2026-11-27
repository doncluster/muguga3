/* Community popup: appears 10 s after the site is opened, stays 4 s, then returns every 10 minutes (on every page). */
(function () {
    "use strict";

    // Set this to the school's website domain once it is live (e.g. "example.ac.ke").
    // While empty, the first button opens a Google search for the school instead.
    var PREFERRED_SOURCE_DOMAIN = "";

    var SCHOOL_QUERY = "Muguga Green Junior School Nairobi";
    var PREF_URL = PREFERRED_SOURCE_DOMAIN
        ? "https://www.google.com/preferences/source?q=" + encodeURIComponent(PREFERRED_SOURCE_DOMAIN)
        : "https://www.google.com/search?q=" + encodeURIComponent(SCHOOL_QUERY);
    var MAPS_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SCHOOL_QUERY);

    var FIRST_DELAY = 10000, VISIBLE_MS = 4000, REPEAT_MS = 10 * 60 * 1000, KEY = "mugugaPopupLastShown";
    var box, backdrop, hideTimer, nextTimer;

    function getLast() { try { return Number(localStorage.getItem(KEY)) || 0; } catch (e) { return 0; } }
    function setLast(t) { try { localStorage.setItem(KEY, String(t)); } catch (e) { /* storage blocked */ } }

    function build() {
        backdrop = document.createElement("div");
        backdrop.className = "engage-backdrop";
        backdrop.addEventListener("click", hide);
        document.body.appendChild(backdrop);

        box = document.createElement("div");
        box.className = "engage-popup";
        box.setAttribute("role", "dialog");
        box.setAttribute("aria-label", "Help families find Muguga Green");
        box.setAttribute("aria-hidden", "true");
        box.innerHTML =
            '<button type="button" class="engage-close" aria-label="Close">&times;</button>' +
            '<h2>Help families find Muguga Green</h2>' +
            '<p>Add us as a preferred source on Google and rank the school on Google Maps.</p>' +
            '<div class="engage-actions">' +
            '<a class="engage-btn engage-pref" target="_blank" rel="noopener noreferrer">Google Preferred Sources</a>' +
            '<a class="engage-btn engage-maps" target="_blank" rel="noopener noreferrer">Google Maps Ranking</a>' +
            '</div>';
        box.querySelector(".engage-pref").setAttribute("href", PREF_URL);
        box.querySelector(".engage-maps").setAttribute("href", MAPS_URL);
        box.querySelector(".engage-close").addEventListener("click", hide);
        // pause the 4 s countdown while the visitor is interacting with the popup
        box.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
        box.addEventListener("focusin", function () { clearTimeout(hideTimer); });
        box.addEventListener("mouseleave", function () { hideTimer = setTimeout(hide, VISIBLE_MS); });
        document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
        document.body.appendChild(box);
    }

    function show() {
        if (!box) build();
        setLast(Date.now());
        box.setAttribute("aria-hidden", "false");
        box.classList.add("show");
        backdrop.classList.add("show");
        clearTimeout(hideTimer);
        hideTimer = setTimeout(hide, VISIBLE_MS);
        clearTimeout(nextTimer);
        nextTimer = setTimeout(show, REPEAT_MS);
    }

    function hide() {
        if (!box) return;
        clearTimeout(hideTimer);
        box.classList.remove("show");
        if (backdrop) backdrop.classList.remove("show");
        box.setAttribute("aria-hidden", "true");
    }

    // On the home page the popup appears on every visit and every reload.
    function isHome() {
        var p = window.location.pathname;
        return p === "/" || p === "" || /(^|\/)index\.html$/.test(p);
    }

    function start() {
        var last = getLast();
        var wait = (last && !isHome()) ? Math.max(last + REPEAT_MS - Date.now(), FIRST_DELAY) : FIRST_DELAY;
        nextTimer = setTimeout(show, wait);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
