/* JA Paint Pro: 15 popular flake blends, a tap-to-enlarge grid in the epoxy section.
   Swatches are drawn in code (crisp at any size). To use a real photo for a blend,
   add  photo: "images/flakes/<file>.jpg"  to it and the photo is shown instead. */
(function () {
  "use strict";
  var BLENDS = [
    { id: "domino",    en: "Domino",          es: "Dominó",          base: "#2b2c30", c: ["#f4f4f2", "#111214", "#8c8f96"] },
    { id: "gravel",    en: "Gravel",          es: "Grava",           base: "#6b6e73", c: ["#1c1c1e", "#d8d6d0", "#a58f6e", "#45484d"] },
    { id: "granite",   en: "Granite Gray",    es: "Granito gris",    base: "#8d9096", c: ["#2a2b2e", "#e6e6e3", "#5d6066", "#b9bbbf"] },
    { id: "charcoal",  en: "Charcoal Storm",  es: "Tormenta carbón", base: "#3a3c41", c: ["#121214", "#7c8088", "#c7c9cc", "#5a5d63"] },
    { id: "sandstone", en: "Sandstone",       es: "Arenisca",        base: "#b9a588", c: ["#efe6d6", "#7a634a", "#d3c2a4", "#3d342b"] },
    { id: "desert",    en: "Desert Tan",      es: "Tostado desierto",base: "#a88f6a", c: ["#5c4632", "#e3d3b5", "#1f1b17", "#c4ab84"] },
    { id: "mocha",     en: "Mocha",           es: "Moca",            base: "#5a4636", c: ["#2a1f18", "#b89a78", "#ede3d4", "#7d6450"] },
    { id: "coastal",   en: "Coastal Blue",    es: "Azul costero",    base: "#5f7387", c: ["#22364b", "#dfe6ec", "#9fb1c2", "#3e4c5a"] },
    { id: "arctic",    en: "Arctic White",    es: "Blanco ártico",   base: "#d9dadb", c: ["#ffffff", "#9fa3a8", "#3a3c40", "#c2c4c7"] },
    { id: "slate",     en: "Slate",           es: "Pizarra",         base: "#55606a", c: ["#2b3238", "#a3adb6", "#e8ebee", "#7b8791"] },
    { id: "midnight",  en: "Midnight",        es: "Medianoche",      base: "#1c1f26", c: ["#3f4a5c", "#0b0c0f", "#8a93a3", "#c8cdd6"] },
    { id: "earth",     en: "Earth Tone",      es: "Tono tierra",     base: "#7a6a55", c: ["#3b3125", "#c9b691", "#5f6b4a", "#ece2cf"] },
    { id: "pewter",    en: "Pewter",          es: "Peltre",          base: "#7d8187", c: ["#b8bcc1", "#3d4045", "#e1e3e5", "#5c6066"] },
    { id: "smoke",     en: "Smoke",           es: "Humo",            base: "#a6a9ad", c: ["#ececea", "#707378", "#c9cbcd", "#2f3134"] },
    { id: "cardinal",  en: "Cardinal",        es: "Cardenal",        base: "#3c3e43", c: ["#b5232a", "#111214", "#9a9ea5", "#e9e9e7"] }
  ];
  window.JA_FLAKES = BLENDS;

  var grid = document.getElementById("fpGrid"); if (!grid) return;
  var TX = {
    en: { title: "15 popular flake blends", hint: "Tap a blend to see it bigger", book: "Book this blend", close: "Close", prev: "Previous blend", next: "Next blend", note: "Colors on screen are close, not exact. Ask Javier for a real sample." },
    es: { title: "15 combinaciones populares", hint: "Toca una combinación para verla más grande", book: "Reservar esta combinación", close: "Cerrar", prev: "Anterior", next: "Siguiente", note: "Los colores en pantalla son aproximados. Pídele a Javier una muestra real." }
  };
  function lang() { return document.documentElement.lang === "es" ? "es" : "en"; }

  /* seeded random so every swatch looks the same on every visit */
  function rng(seed) { var s = 0; for (var i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function swatchSVG(b, count, minS, maxS) {
    var r = rng(b.id), out = [];
    for (var i = 0; i < count; i++) {
      var x = r() * 104 - 2, y = r() * 104 - 2, s = minS + r() * (maxS - minS), n = 4 + Math.floor(r() * 3), a0 = r() * 6.283, pts = [];
      for (var k = 0; k < n; k++) { var a = a0 + k * 6.283 / n + (r() - .5) * .9, d = s * (.55 + r() * .5); pts.push((x + Math.cos(a) * d).toFixed(2) + "," + (y + Math.sin(a) * d).toFixed(2)); }
      out.push('<polygon points="' + pts.join(" ") + '" fill="' + b.c[Math.floor(r() * b.c.length)] + '"/>');
    }
    return '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="100" fill="' + b.base + '"/>' + out.join("") +
      '<rect width="100" height="100" fill="url(#fpGloss)"/></svg>';
  }
  function media(b, big) {
    if (b.photo) return '<img src="' + b.photo + '" alt="" loading="lazy">';
    return big ? swatchSVG(b, 900, .9, 2.1) : swatchSVG(b, 260, 1.6, 3.6);
  }
  var defs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="fpGloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs></svg>';
  document.body.insertAdjacentHTML("beforeend", defs);

  function render() {
    var L = lang(), t = TX[L];
    var head = document.querySelector(".flake-pick .fp-head");
    if (head) head.innerHTML = '<b data-pv>' + t.title + '</b><small data-pv>' + t.hint + '</small>';
    grid.innerHTML = BLENDS.map(function (b, i) {
      return '<button type="button" class="fp-tile" data-i="' + i + '" aria-label="' + b[L] + '">' + media(b) + '<span data-pv>' + b[L] + '</span></button>';
    }).join("");
  }

  /* viewer */
  var box = document.createElement("div"); box.className = "fp-view"; box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
  box.innerHTML = '<div class="fp-card"><button type="button" class="fp-x" data-a="close"></button><div class="fp-big"></div>' +
    '<div class="fp-bar"><button type="button" class="fp-nav" data-a="prev"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>' +
    '<div class="fp-info"><b data-pv></b><small data-pv></small></div>' +
    '<button type="button" class="fp-nav" data-a="next"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button></div>' +
    '<button type="button" class="fp-book" data-a="book" data-pv></button></div>';
  document.body.appendChild(box);
  var cur = 0, lastFocus = null;
  function show(i) {
    cur = (i + BLENDS.length) % BLENDS.length;
    var b = BLENDS[cur], L = lang(), t = TX[L];
    box.querySelector(".fp-big").innerHTML = media(b, true);
    box.querySelector(".fp-info b").textContent = b[L];
    box.querySelector(".fp-info small").textContent = (cur + 1) + " / " + BLENDS.length + " · " + t.note;
    box.querySelector(".fp-book").textContent = t.book;
    box.querySelector(".fp-x").setAttribute("aria-label", t.close);
    box.querySelector('[data-a="prev"]').setAttribute("aria-label", t.prev);
    box.querySelector('[data-a="next"]').setAttribute("aria-label", t.next);
    box.setAttribute("aria-label", b[L]);
  }
  function open(i) { lastFocus = document.activeElement; show(i); box.hidden = false; document.documentElement.classList.add("fp-open"); box.querySelector(".fp-x").focus(); }
  function close() { box.hidden = true; document.documentElement.classList.remove("fp-open"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function book() {
    var name = BLENDS[cur][lang()]; close();
    var btn = document.querySelector('.svc-feature .svc-book'); if (btn) btn.click();
    setTimeout(function () {
      var note = document.querySelector('textarea[name="notes"]');
      if (note && note.value.indexOf(name) < 0) note.value = (note.value ? note.value + "\n" : "") + (lang() === "es" ? "Combinación de hojuelas: " : "Flake blend: ") + name;
    }, 350);
  }
  grid.addEventListener("click", function (e) { var t = e.target.closest(".fp-tile"); if (t) open(+t.dataset.i); });
  box.addEventListener("click", function (e) {
    if (e.target === box) return close();
    var a = e.target.closest("[data-a]"); if (!a) return;
    ({ close: close, prev: function () { show(cur - 1); }, next: function () { show(cur + 1); }, book: book })[a.dataset.a]();
  });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") show(cur - 1); else if (e.key === "ArrowRight") show(cur + 1);
  });
  var sx = null;
  box.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 45) show(cur + (dx < 0 ? 1 : -1)); sx = null; });

  render();
  new MutationObserver(function () { render(); if (!box.hidden) show(cur); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
