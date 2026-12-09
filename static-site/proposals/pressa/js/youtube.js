/* Pressa · YouTube videos added from the back office (Photos & videos page).
   Stored in localStorage "pressa-youtube": { main: {vid,title} | null, list: [{id,vid,title,hidden}] }.
   Videos play inside the site (pop-up player or in place), never by sending visitors to YouTube. */
(function () {
  "use strict";
  var KEY = "pressa-youtube";
  function read() {
    try { var d = JSON.parse(localStorage.getItem(KEY) || "null"); if (d && typeof d === "object") return { main: d.main && d.main.vid ? d.main : null, list: Array.isArray(d.list) ? d.list : [] }; } catch (e) {}
    return { main: null, list: [] };
  }
  function ok(id) { return /^[A-Za-z0-9_-]{11}$/.test(id || ""); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function lang() { return document.documentElement.lang === "en" ? "en" : "es"; }
  function L(en, es) { return lang() === "en" ? en : es; }
  function thumb(id) { return "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"; }
  function embed(id) { return "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1&playsinline=1"; }
  function watch(id) { return "https://www.youtube.com/watch?v=" + id; }
  function playerHTML(v) {
    return '<div class="yt-player"><iframe src="' + embed(v.vid) + '" title="' + esc(v.title || "YouTube") + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
      '<p class="yt-fallback"><span data-l="en">Video not playing?</span><span data-l="es">¿No se reproduce?</span> <a href="' + watch(v.vid) + '" target="_blank" rel="noopener"><span data-l="en">Open it on YouTube</span><span data-l="es">Ábrelo en YouTube</span></a></p>';
  }
  function openYT(v) { if (window.pressaOpenModal) window.pressaOpenModal(playerHTML(v), true); }

  /* ---------- Videos block under "See it in action" ---------- */
  var block = document.getElementById("ytBlock"), grid = document.getElementById("ytGrid");
  function renderBlock() {
    if (!block || !grid) return;
    var list = read().list.filter(function (v) { return ok(v.vid) && !v.hidden; }).slice(0, 6);
    block.hidden = !list.length;
    grid.innerHTML = list.map(function (v) {
      return '<button type="button" class="yt-card" data-yt="' + esc(v.vid) + '"><span class="yt-thumb"><img src="' + thumb(v.vid) + '" alt="" loading="lazy" width="480" height="360"><span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></span><span class="yt-title">' + esc(v.title || "Video") + "</span></button>";
    }).join("");
    grid.classList.toggle("one", list.length === 1);
  }

  /* ---------- main video swapped for a YouTube link ---------- */
  var cine = document.getElementById("cine"), cineVid = document.getElementById("cineVid");
  function renderMain() {
    if (!cine) return;
    var m = read().main, on = !!(m && ok(m.vid));
    cine.classList.toggle("yt-main", on);
    var old = cine.querySelector(".yt-poster"); if (old) old.remove();
    var pl = cine.querySelector(".yt-inplace"); if (pl && !on) { pl.remove(); cine.classList.remove("playing"); }
    if (on) {
      var img = document.createElement("img"); img.className = "yt-poster"; img.alt = ""; img.src = "https://i.ytimg.com/vi/" + m.vid + "/maxresdefault.jpg";
      img.onerror = function () { img.onerror = null; img.src = thumb(m.vid); };
      cine.insertBefore(img, cine.firstChild);
      if (cineVid) { try { cineVid.pause(); } catch (e) {} }
    }
  }
  // clicks: our handlers run first (capture) and stop the uploaded-video handlers when YouTube is in charge
  document.addEventListener("click", function (e) {
    var card = e.target.closest && e.target.closest("[data-yt]");
    if (card) { var v = read().list.filter(function (x) { return x.vid === card.dataset.yt; })[0]; if (v) { e.preventDefault(); openYT(v); } return; }
    var m = read().main; if (!m || !ok(m.vid)) return;
    if (e.target.closest && e.target.closest("#cinePlay")) {
      e.preventDefault(); e.stopImmediatePropagation();
      var wrap = document.createElement("div"); wrap.className = "yt-inplace";
      wrap.innerHTML = '<iframe src="' + embed(m.vid) + '" title="' + esc(m.title || "YouTube") + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
      cine.appendChild(wrap); cine.classList.add("playing");
      return;
    }
    if (e.target.closest && e.target.closest("[data-video]")) { e.preventDefault(); e.stopImmediatePropagation(); openYT(m); }
  }, true);

  function render() { renderBlock(); renderMain(); }
  render();
  window.addEventListener("storage", function (e) { if (e.key === KEY) render(); });
  window.PRESSA_YT = { read: read, render: render };
})();
