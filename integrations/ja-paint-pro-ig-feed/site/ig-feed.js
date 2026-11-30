/* JA Paint Pro: "Recent work" from Instagram (the 10 newest photos).
   Load after app.js and live.js:  <script src="js/ig-feed.js"></script>
   It reads /api/ig-feed (kept fresh by the ig-sniffer function), shows the photos in the
   existing gallery and lightbox, and checks again every 10 minutes while the page is open. */
(function () {
  "use strict";
  var FEED = "/api/ig-feed", CHECK_MS = 10 * 60 * 1000, last = "";
  window.JA_IG_MODE = true;                       /* tells live.js not to use the old before/after set */
  var wrap = document.getElementById("gallery");
  if (!wrap || !window.JA_setGallery) return;

  function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }
  var TX = { en: { title: "Recent work", ig: "Follow us on Instagram" }, es: { title: "Trabajos recientes", ig: "Síguenos en Instagram" } };
  function label() {
    var h = wrap.querySelector(".gal-head h3"), a = wrap.querySelector(".gal-ig");
    if (h) { h.textContent = TX[lang()].title; h.setAttribute("data-pv", ""); }
    if (a && a.lastChild && a.lastChild.nodeType === 3) { a.lastChild.textContent = TX[lang()].ig; a.setAttribute("data-pv", ""); }
  }

  function load() {
    fetch(FEED, { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (feed) {
      if (!feed || !feed.items || !feed.items.length) return;          /* nothing yet: section stays hidden */
      var sig = feed.items.map(function (i) { return i.id; }).join(",");
      if (sig === last) return;                                          /* no new posts */
      last = sig;
      wrap.classList.remove("is-off");
      wrap.classList.add("ig-mode");
      window.JA_setGallery(feed.items.slice(0, 10).map(function (i) {
        return { src: i.src, alt: i.alt, cat: "recent", kind: "image", link: i.permalink };
      }));
      label();
    }).catch(function () { /* offline or not set up yet: keep whatever is showing */ });
  }

  var css = document.createElement("style");
  css.textContent = "#gallery.ig-mode .gal-filters{display:none}#gallery.ig-mode .gal-item span:empty{display:none}";
  document.head.appendChild(css);

  load();
  setInterval(function () { if (!document.hidden) load(); }, CHECK_MS);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) load(); });
  new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
