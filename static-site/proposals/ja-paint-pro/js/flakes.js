/* JA Paint Pro: all 24 Simiron Decorative Chip blends, a tap-to-enlarge grid in the epoxy section.
   Swatches are drawn in code (crisp at any size). To use a real photo for a blend,
   add  photo: "images/flakes/<file>.jpg"  to it and the photo is shown instead. */
(function () {
  "use strict";
  var BLENDS = [
    { id: "autumn-brown", en: "Autumn Brown", es: "Autumn Brown", code: "013", base: "#a99279", c: ["#857566", "#665b52", "#c3af99", "#ece1d2", "#413c38"] },
    { id: "cabin-fever", en: "Cabin Fever", es: "Cabin Fever", code: "127", base: "#c1baab", c: ["#d5cdbd", "#f2ede1", "#a09b91", "#76726b", "#474541"] },
    { id: "coyote", en: "Coyote", es: "Coyote", code: "513", base: "#d9d0c1", c: ["#c5bbac", "#eee6d8", "#ada396", "#8d8074", "#5e5650"] },
    { id: "creekbed", en: "Creekbed", es: "Creekbed", code: "716", base: "#afa18c", c: ["#beaf9c", "#cfc1af", "#e8dcca", "#9a8c76", "#786a5a"] },
    { id: "domino", en: "Domino", es: "Domino", code: "411", base: "#bbb7ad", c: ["#d4d0c6", "#f3efe4", "#9c9890", "#75726c", "#484542"] },
    { id: "feather-gray", en: "Feather Gray", es: "Feather Gray", code: "905", base: "#cec8be", c: ["#ded9cf", "#beb9b0", "#f5f0e6", "#8f8a83", "#57534e"] },
    { id: "glacier", en: "Glacier", es: "Glacier", code: "015", base: "#6e6d6c", c: ["#585756", "#868684", "#393938", "#a0a09f", "#b5b4b3"] },
    { id: "gravel", en: "Gravel", es: "Gravel", code: "414", base: "#cfc9bf", c: ["#bbb7ae", "#e0dad1", "#f6f1e7", "#9d9b94", "#7d7d79"] },
    { id: "nightfall", en: "Nightfall", es: "Nightfall", code: "715", base: "#898781", c: ["#7b7974", "#97948e", "#65645f", "#aaa7a0", "#464542"] },
    { id: "orbit", en: "Orbit", es: "Orbit", code: "310", base: "#a9aeb2", c: ["#808997", "#e5e4de", "#63676d", "#415d8a", "#3b3f43"] },
    { id: "outback", en: "Outback", es: "Outback", code: "517", base: "#e8caa4", c: ["#d1b08d", "#b89777", "#927c66", "#625449", "#f8e8d3"] },
    { id: "safari", en: "Safari", es: "Safari", code: "504", base: "#bfa082", c: ["#b29475", "#caac8f", "#d5b79b", "#e2c5a9", "#8b725e"] },
    { id: "shoreline", en: "Shoreline", es: "Shoreline", code: "421", base: "#d9c4a8", c: ["#e8d4b8", "#f9e9cc", "#c6b094", "#a89177", "#5f574f"] },
    { id: "stargazer", en: "Stargazer", es: "Stargazer", code: "908", base: "#d1cac1", c: ["#c4beb5", "#dfd8cf", "#f6efe6", "#b3ada4", "#948f86"] },
    { id: "stonewash", en: "Stonewash", es: "Stonewash", code: "708", base: "#a79f95", c: ["#b8ada2", "#8b8c8c", "#cbc0b5", "#e2d8cb", "#636a72"] },
    { id: "tidal-wave", en: "Tidal Wave", es: "Tidal Wave", code: "807", base: "#d1cac1", c: ["#e3dbd0", "#beb9b3", "#f7f0e6", "#9ea0a2", "#767f83"] },
    { id: "wombat", en: "Wombat", es: "Wombat", code: "616", base: "#84827c", c: ["#9a9791", "#bcb8b1", "#6f6d67", "#e5e1d9", "#474542"] },
    { id: "denali", en: "Denali", es: "Denali", code: "", base: "#a29a8f", c: ["#999287", "#a9a196", "#857e76", "#b5ada2", "#57534f"] },
    { id: "limestone", en: "Limestone", es: "Limestone", code: "", base: "#e3d9cd", c: ["#ece2d6", "#d8cec1", "#f6ece0", "#c5bbaf", "#9a9188"] },
    { id: "syncopation", en: "Syncopation", es: "Syncopation", code: "", base: "#cfc5b8", c: ["#d8cdc1", "#c5baae", "#e2d7cb", "#f0e6da", "#938a7f"] },
    { id: "basalt", en: "Basalt", es: "Basalt", code: "", base: "#8e8d8d", c: ["#838282", "#989696", "#a2a1a0", "#747474", "#b3b1b1"] },
    { id: "carbon", en: "Carbon", es: "Carbon", code: "", base: "#4b4947", c: ["#565452", "#413f3e", "#373534", "#676563", "#292725"] },
    { id: "dolerite", en: "Dolerite", es: "Dolerite", code: "", base: "#9f958a", c: ["#aba095", "#948a81", "#887e76", "#baafa5", "#766e69"] },
    { id: "pumice", en: "Pumice", es: "Pumice", code: "", base: "#b9a797", c: ["#c3b0a0", "#af9d8d", "#cebbab", "#9f8f80", "#decbba"] }
  ];
  window.JA_FLAKES = BLENDS;

  var grid = document.getElementById("fpGrid"); if (!grid) return;
  var TX = {
    en: { title: "24 flake blends", hint: "Tap a blend to see it bigger", book: "Book this blend", close: "Close", prev: "Previous blend", next: "Next blend", note: "Simiron Decorative Chip. Screen colors are close, not exact. Ask Javier for a real sample." },
    es: { title: "24 combinaciones de hojuelas", hint: "Toca una combinación para verla más grande", book: "Reservar esta combinación", close: "Cerrar", prev: "Anterior", next: "Siguiente", note: "Simiron Decorative Chip. Los colores en pantalla son aproximados. Pídele a Javier una muestra real." }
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
    box.querySelector(".fp-info small").textContent = (b.code ? "#" + b.code + " · " : "") + (cur + 1) + " / " + BLENDS.length + " · " + t.note;
    box.querySelector(".fp-book").textContent = t.book;
    box.querySelector(".fp-x").setAttribute("aria-label", t.close);
    box.querySelector('[data-a="prev"]').setAttribute("aria-label", t.prev);
    box.querySelector('[data-a="next"]').setAttribute("aria-label", t.next);
    box.setAttribute("aria-label", b[L]);
  }
  function open(i) { lastFocus = document.activeElement; show(i); box.hidden = false; document.documentElement.classList.add("fp-open"); box.querySelector(".fp-x").focus(); }
  function close() { box.hidden = true; document.documentElement.classList.remove("fp-open"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function book() {
    var name = BLENDS[cur][lang()] + " (Simiron" + (BLENDS[cur].code ? " #" + BLENDS[cur].code : "") + ")"; close();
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
