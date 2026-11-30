/* JA Paint Pro: 15 popular flake blends, a tap-to-enlarge grid in the epoxy section.
   Swatches are drawn in code (crisp at any size). To use a real photo for a blend,
   add  photo: "images/flakes/<file>.jpg"  to it and the photo is shown instead. */
(function () {
  "use strict";
  var BLENDS = [
    { id: "mackerel", en: "Mackerel", es: "Mackerel", code: "FB518", base: "#b8b8b3", c: ["#d3d2ce", "#93918e", "#636160", "#302f2e"] },
    { id: "black-bean", en: "Black Bean", es: "Black Bean", code: "FB520", base: "#222121", c: ["#424242", "#2f2f2f", "#5b5a5c", "#989798"] },
    { id: "rhino", en: "Rhino", es: "Rhino", code: "FB532", base: "#bcbbb9", c: ["#a4a3a2", "#8c8b8e", "#747379", "#5a5867"] },
    { id: "husky-gray", en: "Husky Gray", es: "Husky Gray", code: "FB513", base: "#b6b5b4", c: ["#a7a7a6", "#bebebc", "#908f90", "#68686a"] },
    { id: "gray-squirrel", en: "Gray Squirrel", es: "Gray Squirrel", code: "FB517", base: "#a6a29e", c: ["#b7b4b0", "#c8c6c2", "#908d8b", "#dcdad8"] },
    { id: "bottlenose", en: "Bottlenose", es: "Bottlenose", code: "FB525", base: "#d0cec9", c: ["#dfddd9", "#bbbab8", "#94959a", "#59606f"] },
    { id: "meteorite", en: "Meteorite", es: "Meteorite", code: "FB527", base: "#7d7c7e", c: ["#8e8e91", "#a3a5a7", "#6b6b6d", "#c6c5c5"] },
    { id: "gray-parrot", en: "Gray Parrot", es: "Gray Parrot", code: "FB514", base: "#969694", c: ["#8c8b89", "#7c7b7a", "#a7a6a4", "#bdbcba"] },
    { id: "moon", en: "Moon", es: "Moon", code: "FB509", base: "#d4d3d1", c: ["#cbc9c6", "#c2c0bc", "#b6b4b0", "#aaa9a4"] },
    { id: "almond-milk", en: "Almond Milk", es: "Almond Milk", code: "FB501", base: "#cbc6c0", c: ["#d7d5d2", "#b5aca3", "#e1e0df", "#8e7f74"] },
    { id: "plover", en: "Plover", es: "Plover", code: "FB502", base: "#b0a99e", c: ["#b8b2a8", "#a59c91", "#938a7a", "#c4c0ba"] },
    { id: "flaxseed", en: "Flaxseed", es: "Flaxseed", code: "FB505", base: "#baac9b", c: ["#aea08e", "#9f907e", "#c2b8a8", "#877866"] },
    { id: "moose", en: "Moose", es: "Moose", code: "FB506", base: "#beafa0", c: ["#af9c8b", "#98816e", "#6f584a", "#c8c2b9"] },
    { id: "ocelot", en: "Ocelot", es: "Ocelot", code: "FB503", base: "#a39484", c: ["#988979", "#897b6c", "#766a5e", "#b6a897"] },
    { id: "burnt-wood", en: "Burnt Wood", es: "Burnt Wood", code: "FB504", base: "#3f3533", c: ["#382e2c", "#4d4340", "#635954", "#887c74"] }
  ];
  window.JA_FLAKES = BLENDS;

  var grid = document.getElementById("fpGrid"); if (!grid) return;
  var TX = {
    en: { title: "15 popular flake blends", hint: "Tap a blend to see it bigger", book: "Book this blend", close: "Close", prev: "Previous blend", next: "Next blend", note: "Sherwin-Williams Deco Flake. Screen colors are close, not exact. Ask Javier for a real sample." },
    es: { title: "15 combinaciones populares", hint: "Toca una combinación para verla más grande", book: "Reservar esta combinación", close: "Cerrar", prev: "Anterior", next: "Siguiente", note: "Sherwin-Williams Deco Flake. Los colores en pantalla son aproximados. Pídele a Javier una muestra real." }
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
    box.querySelector(".fp-info small").textContent = b.code + " · " + (cur + 1) + " / " + BLENDS.length + " · " + t.note;
    box.querySelector(".fp-book").textContent = t.book;
    box.querySelector(".fp-x").setAttribute("aria-label", t.close);
    box.querySelector('[data-a="prev"]').setAttribute("aria-label", t.prev);
    box.querySelector('[data-a="next"]').setAttribute("aria-label", t.next);
    box.setAttribute("aria-label", b[L]);
  }
  function open(i) { lastFocus = document.activeElement; show(i); box.hidden = false; document.documentElement.classList.add("fp-open"); box.querySelector(".fp-x").focus(); }
  function close() { box.hidden = true; document.documentElement.classList.remove("fp-open"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function book() {
    var name = BLENDS[cur][lang()] + " (SW " + BLENDS[cur].code + ")"; close();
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
