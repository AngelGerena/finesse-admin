/* © 2026 Finesse Media LLC. The Nails Queen design proposal. */
{
const CAMILA = "18135310534";          // Camila's WhatsApp / text number
const ANGEL = "14079609004";           // Finesse Media (picker "I want this one")
const IMG_BASE = "images/";
const IMG = {
  hero:"hero.jpg", desk:"desk.jpg", deskwide:"deskwide.jpg", "hero-cam":"hero-cam.jpg", camila:"camila.jpg", "camila-arch":"camila-arch.jpg", signage:"signage.png",
  "sig-academy":"sig-academy.jpg", "sig-products":"sig-products.jpg",
  magic:"magic.jpg", drops:"drops.jpg", results:"results.jpg",
  en1:"en1.jpg", en2:"en2.jpg", en3:"en3.jpg",
  es1:"es1.jpg", es2:"es2.jpg", es3:"es3.jpg",
  strategy:"strategy.jpg"
};
const src = k => IMG_BASE + IMG[k];

const LOOKS = [
  {n:"Atelier", p:"magic", f:"Fraunces:opsz,wght@9..144,400;9..144,600&family=Manrope:wght@400;600;700", fh:'"Fraunces",Georgia,serif', fb:'"Manrope",system-ui,sans-serif', d:"curve",
   h:"Your skill already has value.", s:"Education, pro products and strategy from Camila Rojas to turn your nail talent into a business that grows.", c:"Shop the collection", a:"#shop"},
  {n:"Lacquer", p:"camila", f:"Syne:wght@600;700;800&family=DM+Sans:wght@400;600;700", fh:'"Syne",system-ui,sans-serif', fb:'"DM Sans",system-ui,sans-serif', d:"slant",
   h:"Skill opens the door. Vision shows the way.", s:"Masterclasses and pro formulas created by a nail artist with 15 years at the table.", c:"Explore the academy", a:"#academy"},
  {n:"Vogue Blush", p:"camila", f:"Bodoni+Moda:ital,wght@0,400;0,500;1,400&family=Jost:wght@400;500;600", fh:'"Bodoni Moda",Georgia,serif', fb:'"Jost",system-ui,sans-serif', d:"wave",
   h:"Think beyond the nail table.", s:"Strategy, mindset and refined technique for nail pros ready to build something that lasts.", c:"Start learning", a:"#academy"},
  {n:"Petal", p:"magic", f:"Outfit:wght@400;600;700", fh:'"Outfit",system-ui,sans-serif', fb:'"Outfit",system-ui,sans-serif', d:"curve",
   h:"Cuticles soft as butter, in seconds.", s:"Magic Manicure melts dead skin so every contour comes out clean and smooth.", c:"Get Magic Manicure", a:"#magic"},
  {n:"Masterclass", p:"magic", m:"deskwide", f:"Gilda+Display&family=Plus+Jakarta+Sans:wght@400;600;800", fh:'"Gilda Display",Georgia,serif', fb:'"Plus Jakarta Sans",system-ui,sans-serif', d:"slant",
   h:"Master hybrid nails from home.", s:"Step by step online masterclasses in English or Spanish, taught by Camila Rojas.", c:"Enroll today", a:"#academy"},
  {n:"Salon Script", p:"camila", m:"hero-cam", f:"Italiana&family=Mulish:wght@400;600;700", fh:'"Italiana",Georgia,serif', fb:'"Mulish",system-ui,sans-serif', d:"arch",
   h:"Where nail artists become business owners.", s:"Learn the techniques, pricing and mindset Camila used to grow from a home studio into a brand.", c:"Shop the collection", a:"#shop"},
  {n:"Color Block", p:"desk", f:"Archivo+Black&family=Archivo:wght@400;600;700", fh:'"Archivo Black","Archivo",system-ui,sans-serif', fb:'"Archivo",system-ui,sans-serif', d:"diag",
   h:"Sharpen your skills. Transform your business.", s:"Pro products and education for nail artists who want more than a full schedule.", c:"Shop now", a:"#shop"},
  {n:"Gallery", p:"camila", f:"Playfair+Display:wght@400;500&family=Hanken+Grotesk:wght@400;600;700", fh:'"Playfair Display",Georgia,serif', fb:'"Hanken Grotesk",system-ui,sans-serif', d:"flat",
   h:"Tools and training for the modern nail pro.", s:"Everything Camila teaches and uses, in one place.", c:"Browse everything", a:"#shop"},
  {n:"Almond Arch", p:"camila-arch", f:"Cormorant+Garamond:wght@500;600&family=Karla:wght@400;600;700", fh:'"Cormorant Garamond",Georgia,serif', fb:'"Karla",system-ui,sans-serif', d:"arch",
   h:"Refined technique. Royal results.", s:"The flagship cuticle formula and masterclasses behind Camila's signature manicures.", c:"Discover Magic Manicure", a:"#magic"},
  {n:"Silk", p:"desk", back:"The Nails\nQueen", f:"Marcellus&family=Nunito+Sans:wght@400;600;700", fh:'"Marcellus",Georgia,serif', fb:'"Nunito Sans",system-ui,sans-serif', d:"silk",
   h:"Join the movement beyond the nail table.", s:"Modern education, perspective and strategy for nail professionals who want more than just clients.", c:"Join the academy", a:"#academy"}
];

const PALS = [
  {n:"Queen Blush (current)", bg:"#FFFFFF", surface:"#FDEEF2", primary:"#FFB6C7", accent:"#E4B99C", deep:"#9C5A7C", ink:"#3A2A30", muted:"#6E5A62", line:"#EFD7DF"},
  {n:"Blush & Sage",        bg:"#FFFFFF", surface:"#F1F5EF", primary:"#F5BFCB", accent:"#B7CFB3", deep:"#5B7A58", ink:"#2F3A30", muted:"#5F6B60", line:"#DCE6D9"},
  {n:"Lilac & Butter",      bg:"#FFFFFF", surface:"#F6F1FB", primary:"#D4C1EC", accent:"#F6E2A2", deep:"#76599C", ink:"#322A3D", muted:"#665D72", line:"#E6DCF1"},
  {n:"Peach & Seafoam",     bg:"#FFFFFF", surface:"#FFF2EC", primary:"#F9C6AE", accent:"#AEDDD1", deep:"#2F7568", ink:"#2E3533", muted:"#5D6663", line:"#F2DDD3"},
  {n:"Powder & Champagne",  bg:"#FFFFFF", surface:"#F1F5FA", primary:"#BFD6EC", accent:"#EAD3AE", deep:"#4D6B8B", ink:"#26313F", muted:"#5B6675", line:"#DCE5EF"},
  {n:"Mauve & Mint",        bg:"#FFFFFF", surface:"#F9F0F4", primary:"#E1B3C8", accent:"#C4E6D7", deep:"#8A4A69", ink:"#35272E", muted:"#6C5961", line:"#EEDBE4"}
];

const DIV = {
  curve:"M0,80 L0,50 Q720,-25 1440,50 L1440,80 Z",
  slant:"M0,80 L0,72 L1440,4 L1440,80 Z",
  wave:"M0,80 L0,44 C240,4 480,4 720,40 C960,76 1200,76 1440,36 L1440,80 Z",
  arch:"M0,80 C120,8 1320,8 1440,80 Z",
  diag:"M0,80 L0,0 L1440,80 Z",
  flat:"M0,80 L0,78 L1440,78 L1440,80 Z",
  silk:"M0,80 L0,52 C300,12 600,70 900,34 C1110,10 1300,22 1440,40 L1440,80 Z"
};

const STORE = "https://thenailsqueen.com";
const HOTMART = "https://go.hotmart.com/Q101616387W?dp=1";
const VARIANT = {magic:"47006114152602", "hybrid-en":"45219543842970", "hybrid-es":"45234516754586"};
const PRODUCTS = [
  {id:"magic", name:"Magic Manicure™", price:27.99, img:"magic", txt:"Cuticle and skin refining drops that soften dead skin like butter."},
  {id:"hybrid-en", name:"Hybrid Nails Artistry", price:80, img:"en1", txt:"Online pro masterclass in English, step by step."},
  {id:"hybrid-es", name:"Arte de Uñas Híbridas", price:80, img:"es1", txt:"Masterclass online en español, paso a paso."},
  {id:"strategy", name:"Modern Nail Strategy", price:97, img:"strategy", txt:"Pricing, branding and mindset to grow your nail business."}
];
const byId = id => PRODUCTS.find(p => p.id === id);
const money = n => "$" + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const store = {get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const wa = (num,msg) => "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
const sms = (num,msg) => "sms:+" + num + "?&body=" + encodeURIComponent(msg);

/* ---------- images ---------- */
function loadImgs(root=document){
  root.querySelectorAll("img[data-img]").forEach(i => { const u = src(i.dataset.img); if (i.getAttribute("src") !== u) i.src = u; });
}

/* ---------- products ---------- */
$("#products").innerHTML = PRODUCTS.map(p => `
  <article class="card">
    <figure><img data-img="${p.img}" alt="${esc(p.name)}" loading="lazy" onerror="this.parentNode.classList.add('noimg')"></figure>
    <div class="card-body">
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.txt)}</p>
      <div class="buy-row"><span class="price">${money(p.price)}</span><button class="btn" data-add="${p.id}">Add to cart</button></div>
    </div>
  </article>`).join("");
$(".magic").id = "magic";
loadImgs();

/* ---------- picker ---------- */
let look = 0, pal = 0;
const saved = store.get("nq-pick");
if (saved) { look = Math.min(LOOKS.length-1, Math.max(0, saved.look|0)); pal = Math.min(PALS.length-1, Math.max(0, saved.pal|0)); }
const hashLook = /^#look-(\d+)$/.exec(location.hash); if (hashLook) look = Math.min(LOOKS.length-1, Math.max(0, hashLook[1]-1));

const sel = $("#lookSelect");
const PREMIUM = ["Maison","Porcelain","Rose Foil","Velvet Rouge","Couture Script","Atelier Line","Pearl","Lilac Luxe","Ballet Almond","Signature Gold"];
window.JA_GALLERY = []; window.JA_setGallery = function () {};
sel.innerHTML = `<optgroup label="Original looks">` + LOOKS.map((l,i) => `<option value="${i}">Look ${i+1}: ${l.n}</option>`).join("") + `</optgroup><optgroup label="Premium looks, with back office">` + PREMIUM.map((n,i) => `<option value="p${i}">Look ${i+11}: ${n}</option>`).join("") + `</optgroup>`;
const goPremium = i => { location.href = "premium/?nowelcome#look-" + (i+1); };
$("#palGroup").innerHTML = PALS.map((p,i) => `<button role="radio" aria-checked="false" data-pal="${i}" title="${p.n}" aria-label="${p.n}" style="background:linear-gradient(135deg,${p.primary} 50%,${p.accent} 50%)"></button>`).join("") + `<span class="pal-name" id="palName"></span>`;

function applyLook(){
  const L = LOOKS[look];
  document.body.dataset.look = String(look+1);
  sel.value = look;
  const r = document.documentElement.style;
  r.setProperty("--fh", L.fh); r.setProperty("--fb", L.fb);
  $("#look-font").href = "https://fonts.googleapis.com/css2?family=" + L.f + "&display=swap";
  const hm = $(".hero-media img"); hm.dataset.img = L.m || "hero"; loadImgs(hm.parentNode);
  const hp = $("#heroProd"); hp.dataset.img = L.p; loadImgs(hp.parentNode);
  const hb = $(".hero-back"); hb.textContent = "";
  (L.back || "Queen").split("\n").forEach((w,k) => { const s = document.createElement("span"); s.className = "hb" + (k+1); s.textContent = w; hb.appendChild(s); });
  $("#heroH1").textContent = L.h; $("#heroSub").textContent = L.s;
  $("#heroH1").removeAttribute("data-live"); $("#heroSub").removeAttribute("data-live");
  if (window.JA_LIVE) window.JA_LIVE.apply();
  const c = $("#heroCta"); c.textContent = L.c; c.href = L.a;
  $$(".divider path").forEach(p => p.setAttribute("d", DIV[L.d]));
  updateWant(); save();
}
function applyPal(){
  const P = PALS[pal], r = document.documentElement.style;
  ["bg","surface","primary","accent","deep","ink","muted","line"].forEach(k => r.setProperty("--"+k, P[k]));
  document.querySelector('meta[name="theme-color"]').content = P.primary;
  $$("#palGroup [data-pal]").forEach(b => b.setAttribute("aria-checked", String(+b.dataset.pal === pal)));
  $("#palName").textContent = P.n;
  updateWant(); save();
}
function updateWant(){
  const msg = `Hi Angel! This is Camila from The Nails Queen. I want Look ${look+1} (${LOOKS[look].n}, original set) with the ${PALS[pal].n} colors.`;
  $("#wantWa").href = wa(ANGEL, msg); $("#wantSms").href = sms(ANGEL, msg);
}
function save(){ store.set("nq-pick", {look, pal}); }

sel.addEventListener("change", () => { if (sel.value[0] === "p") { goPremium(+sel.value.slice(1)); return; } look = +sel.value; applyLook(); });
$("#lookPrev").addEventListener("click", () => { if (look === 0) { goPremium(PREMIUM.length-1); return; } look--; applyLook(); });
$("#lookNext").addEventListener("click", () => { if (look === LOOKS.length-1) { goPremium(0); return; } look++; applyLook(); });
$("#palGroup").addEventListener("click", e => { const b = e.target.closest("[data-pal]"); if (!b) return; pal = +b.dataset.pal; applyPal(); });
$("#palGroup").addEventListener("keydown", e => {
  if (!["ArrowRight","ArrowLeft"].includes(e.key)) return;
  e.preventDefault(); pal = (pal + (e.key === "ArrowRight" ? 1 : PALS.length-1)) % PALS.length; applyPal();
  $(`#palGroup [data-pal="${pal}"]`).focus();
});
document.addEventListener("keydown", e => {
  if (e.target.closest("input,textarea,select")) return;
  if (e.key === "]") { look = (look+1)%LOOKS.length; applyLook(); }
  if (e.key === "[") { look = (look+LOOKS.length-1)%LOOKS.length; applyLook(); }
});

/* picker height -> sticky header offset */
const ph = () => document.documentElement.style.setProperty("--picker-h", $("#picker").offsetHeight + "px");
new ResizeObserver(ph).observe($("#picker")); ph();

/* ---------- header ---------- */
const head = $("#siteHead");
addEventListener("scroll", () => head.classList.toggle("scrolled", scrollY > 20), {passive:true});
const menuBtn = $("#menuBtn"), nav = $("#nav");
menuBtn.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", String(o)); });
nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded","false"); } });

/* ---------- toast ---------- */
let tt; function toast(m){ const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }

/* ---------- cart ---------- */
let cart = store.get("nq-cart") || {};
function addToCart(id, q=1){ if (id === "strategy") { window.open(HOTMART, "_blank", "noopener"); return; } if (!byId(id)) return; cart[id] = (cart[id]||0) + q; renderCart(); toast(byId(id).name + " added to your cart"); }
function renderCart(){
  Object.keys(cart).forEach(k => { if (!byId(k) || !VARIANT[k] || cart[k] < 1) delete cart[k]; });
  store.set("nq-cart", cart);
  const ids = Object.keys(cart), count = ids.reduce((a,k) => a + cart[k], 0);
  $("#cartCount").textContent = count;
  $("#cartItems").innerHTML = ids.length ? ids.map(k => { const p = byId(k); return `
    <div class="line-item">
      <figure><img data-img="${p.img}" alt=""></figure>
      <div><h3>${esc(p.name)}</h3>
        <div class="qty"><button type="button" data-dec="${k}" aria-label="Remove one">-</button><output>${cart[k]}</output><button type="button" data-inc="${k}" aria-label="Add one">+</button></div>
      </div>
      <span class="lp">${money(p.price*cart[k])}</span>
    </div>`; }).join("") : `<p class="empty">Your cart is empty. Magic Manicure is a great place to start.</p>`;
  loadImgs($("#cartItems"));
  $("#cartSub").textContent = money(ids.reduce((a,k) => a + byId(k).price*cart[k], 0));
  const parts = ids.filter(k => VARIANT[k]).map(k => VARIANT[k] + ":" + cart[k]);
  $("#checkout").href = parts.length ? STORE + "/cart/" + parts.join(",") : STORE + "/cart";
}
function openCart(o){ $("#cart").classList.toggle("open", o); $("#cart").setAttribute("aria-hidden", String(!o)); $("#scrim").hidden = !o; if (o) $("#cartClose").focus(); }
document.addEventListener("click", e => {
  const a = e.target.closest("[data-add]"); if (a) addToCart(a.dataset.add);
  const i = e.target.closest("[data-inc]"); if (i) { cart[i.dataset.inc]++; renderCart(); }
  const d = e.target.closest("[data-dec]"); if (d) { cart[d.dataset.dec]--; renderCart(); }
});
$("#cartOpen").addEventListener("click", () => openCart(true));
$("#cartClose").addEventListener("click", () => openCart(false));
$("#scrim").addEventListener("click", () => openCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") { openCart(false); setChat(false); } });
renderCart();

/* ---------- academy toggle ---------- */
const COURSES = {
  en:{id:"hybrid-en", t:"Hybrid Nails Artistry", img:"en1", p:"Hybrid nails blend the strength of polygel with the flexibility of builder gel. Refine your skills, attract higher-paying clients and earn more with less time filing.", l:["5 hours of in-depth content","Theory, safety and hands-on practice","Hybrid extensions and filing technique","Coaching plus a certificate of participation","Full class access and 10% off the website"], b:"Enroll now"},
  es:{id:"hybrid-es", t:"Arte de Uñas Híbridas", img:"es1", p:"Las uñas híbridas combinan la fuerza del polygel con la flexibilidad del builder gel. Perfecciona tu técnica, atrae clientas que pagan más y gana más con menos tiempo de limado.", l:["5 horas de contenido profundo","Teoría, seguridad y práctica","Técnica de extensiones híbridas y de limado","Coaching y certificado de participación","Acceso completo a la clase y 10% de descuento en el sitio web"], b:"Inscríbete ahora"}
};
$$(".seg button[data-lang]").forEach(b => b.addEventListener("click", () => {
  $$(".seg button[data-lang]").forEach(x => x.setAttribute("aria-selected", String(x === b)));
  const C = COURSES[b.dataset.lang];
  $("#courseTitle").textContent = C.t; $("#courseText").textContent = C.p;
  $("#courseList").innerHTML = C.l.map(x => `<li>${esc(x)}</li>`).join("");
  const img = $("#courseImg"); img.dataset.img = C.img; loadImgs($("#courseCard"));
  const buy = $("#courseBuy"); buy.dataset.id = C.id; buy.textContent = C.b;
}));
$("#courseBuy").addEventListener("click", e => addToCart(e.currentTarget.dataset.id));

/* ---------- magic manicure ---------- */
let q = 1;
const setQ = v => { q = Math.max(1, Math.min(20, v)); $("#qVal").textContent = q; };
$("#qMinus").addEventListener("click", () => setQ(q-1));
$("#qPlus").addEventListener("click", () => setQ(q+1));
$("#magicAdd").addEventListener("click", () => { addToCart("magic", q); setQ(1); });
$$(".thumbs button").forEach(b => b.addEventListener("click", () => {
  $$(".thumbs button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  const m = $("#magicMain"); m.dataset.img = b.dataset.show; loadImgs(m.parentNode);
}));

/* ---------- order tracking (sample data, connects to Shopify on the live site) ---------- */
const fmt = d => d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}) + " at " + d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:true});
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
$("#trackForm").addEventListener("submit", e => {
  e.preventDefault();
  const o = $("#tOrder").value.replace(/[^0-9]/g,""), em = $("#tEmail").value.trim(), err = $("#trackErr"), tl = $("#timeline");
  if (!o) { err.textContent = "Enter your order number. You'll find it in your confirmation email."; tl.hidden = true; return; }
  if (!emailOk(em)) { err.textContent = "Enter the email you used at checkout, like name@email.com."; tl.hidden = true; return; }
  err.textContent = ""; tl.hidden = true;
  window.open(STORE + "/apps/parcelpanel?order=" + encodeURIComponent("#" + o) + "&email=" + encodeURIComponent(em), "_blank", "noopener");
});

/* ---------- contact + newsletter ---------- */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const err = $("#contactErr");
  if (!$("#cName").value.trim()) { err.textContent = "Please add your name so Camila knows who to reply to."; return; }
  if (!emailOk($("#cEmail").value.trim())) { err.textContent = "Please enter a valid email, like name@email.com."; return; }
  if ($("#cMsg").value.trim().length < 5) { err.textContent = "Add a short message so Camila can help."; return; }
  if (e.target.elements.company && e.target.elements.company.value) return;   /* spam guard */
  err.textContent = "";
  const f = e.target, topic = f.elements.topic.value, name = $("#cName").value.trim(), em = $("#cEmail").value.trim(), msg = $("#cMsg").value.trim(), ph = f.elements.phone.value.trim();
  const list = store.get("nq-demo-inbox") || [];
  list.push({id: Date.now(), kind: /wholesale/i.test(topic) ? "quote" : "message", name, email: em, phone: ph, service: topic, when: new Date().toISOString(), description: msg, notes: msg, lang: "en"});
  store.set("nq-demo-inbox", list.slice(-30));
  const body = `Name: ${name}\nEmail: ${em}\nPhone: ${ph || "-"}\nTopic: ${topic}\n\n${msg}`;
  $("#okMail").href = "mailto:thenailsqueen@hotmail.com?subject=" + encodeURIComponent("Website message: " + topic) + "&body=" + encodeURIComponent(body);
  $("#okWa").href = wa(CAMILA, "Hi Camila! I'm " + name + ". " + msg);
  f.reset(); $("#contactOk").hidden = false;
});
$("#newsForm").addEventListener("submit", e => {
  const em = $("#nEmail").value.trim();
  if (!emailOk(em)) { e.preventDefault(); $("#newsErr").textContent = "Please enter a valid email."; return; }
  const subs = store.get("nq-demo-subs") || []; subs.push({email: em, when: new Date().toISOString()}); store.set("nq-demo-subs", subs.slice(-50));
  $("#newsErr").textContent = ""; setTimeout(() => { e.target.reset(); $("#newsOk").hidden = false; }, 60);
});
$$("[data-wa]").forEach(a => a.href = wa(CAMILA, a.dataset.wa));
$$("[data-sms]").forEach(a => a.href = sms(CAMILA, a.dataset.sms));

/* ---------- chat ---------- */
let chatMsg = "Hi Camila! I have a question.";
function setChatLinks(){ const m = $("#chatMsg").value.trim() || chatMsg; $("#chatWa").href = wa(CAMILA, m); $("#chatSms").href = sms(CAMILA, m); }
function setChat(o){ $("#chatPanel").hidden = !o; $("#chatFab").setAttribute("aria-expanded", String(o)); if (o) $("#chatMsg").focus(); }
$("#chatFab").addEventListener("click", () => setChat($("#chatPanel").hidden));
$("#chatClose").addEventListener("click", () => setChat(false));
$("#quick").addEventListener("click", e => {
  const b = e.target.closest("[data-q]"); if (!b) return;
  $$("#quick button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  $("#chatMsg").value = b.dataset.q; setChatLinks();
});
$("#chatMsg").addEventListener("input", setChatLinks);
setChatLinks();

/* ---------- videos (play inside the page) ---------- */
const VIDEOS = {
  en:[["j8lD_vAXJyA","How to: Polygel nails","1M views","camila"],["POaIGtLa_aI","Extreme transformation: from bitten to gorgeous nails","707K views","results"],["0xO0iQPmyyQ","Polygel ombre hacks you need to know","19K views","en2"],["kYq7I-qLYeY","Fixing a common polygel mistake","9K views","en3"]],
  es:[["1X1NVHHzeKQ","Uñas elegantes y sencillas","4.6M de vistas","camila"],["YKZWjRRqCL0","Cómo hacer uñas polygel","1M de vistas","es1"],["0tmg6a8VQ1I","Errores con polygel y cómo arreglarlos","917K vistas","es2"],["KqGc1PAjdDw","Hermosas uñas francesas con polygel","152K vistas","es3"]]
};
function renderVideos(lang){
  $("#videoGrid").innerHTML = VIDEOS[lang].map(v => `
    <article class="vid">
      <button class="vid-thumb" data-video="${v[0]}" data-title="${esc(v[1])}" aria-label="Play ${esc(v[1])}">
        <img data-img="${v[3]}" alt="" loading="lazy"><span class="vid-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
      </button>
      <h3>${esc(v[1])}</h3><p>${esc(v[2])}</p>
    </article>`).join("");
  loadImgs($("#videoGrid"));
}
$$("#vidSeg button").forEach(b => b.addEventListener("click", () => {
  $$("#vidSeg button").forEach(x => x.setAttribute("aria-selected", String(x === b))); renderVideos(b.dataset.vlang);
}));
renderVideos("en");
const vm = $("#vidModal");
function playVideo(id, title){
  $("#vidTitle").textContent = title || "Camila on YouTube";
  // Plays inside the site. The sandbox has no popups or top navigation,
  // so clicking the YouTube logo or end screen can't send visitors away.
  $("#vidFrame").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&fs=1" title="${esc(title||"Video")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen sandbox="allow-scripts allow-same-origin allow-presentation" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  try { vm.showModal(); } catch(e) { vm.setAttribute("open",""); }
}
document.addEventListener("click", e => {
  const v = e.target.closest("[data-video]"); if (!v) return;
  e.preventDefault(); playVideo(v.dataset.video, v.dataset.title || "How to: Polygel nails");
});
vm.addEventListener("close", () => { $("#vidFrame").innerHTML = ""; });

/* ---------- policies ---------- */
const pm = $("#polModal"); let POL = null;
const POL_T = {shipping:"Shipping & delivery", refunds:"Refund policy", privacy:"Privacy policy", terms:"Terms of service"};
$$("[data-pol]").forEach(b => b.addEventListener("click", async () => {
  const k = b.dataset.pol; $("#polTitle").textContent = POL_T[k]; const body = $("#polBody"); body.textContent = "Loading...";
  try { pm.showModal(); } catch(e) { pm.setAttribute("open",""); }
  try { if (!POL) POL = await fetch("js/policies.json").then(r => r.json()); }
  catch(e) { body.textContent = "This policy couldn't load. Please email thenailsqueen@hotmail.com and we'll send it to you."; return; }
  body.innerHTML = String(POL[k]||"").split(/\n\s*\n|\n/).filter(s => s.trim()).slice(1).map(s => `<p>${esc(s.trim())}</p>`).join("");
  body.scrollTop = 0;
}));
$$(".modal [data-close]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
$$(".modal").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

/* ---------- Look 5 shop: language picker ---------- */
$$("[data-lang-pick]").forEach(b => b.addEventListener("click", () => {
  $$("[data-lang-pick]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  $("#hybridAdd").dataset.add = b.dataset.langPick;
}));

/* ---------- welcome note from Angel (shows once per visit) ---------- */
const wm = $("#welcome");
const openWelcome = () => {
  try { wm.showModal(); } catch(e) { wm.setAttribute("open",""); }
  /* start at the greeting, not at the button */
  const t = $("#wTitle"); t.setAttribute("tabindex","-1"); t.focus({preventScroll:true});
  wm.scrollTop = 0; wm.querySelectorAll("*").forEach(el => { if (el.scrollTop) el.scrollTop = 0; });
  requestAnimationFrame(() => { wm.scrollTop = 0; const b = wm.querySelector(".welcome-body"); if (b) b.scrollTop = 0; });
};
$("#welcomeGo").addEventListener("click", () => wm.close());
$("#welcomeOpen").addEventListener("click", openWelcome);
wm.addEventListener("click", e => { if (e.target === wm) wm.close(); });
let seen = null; try { seen = sessionStorage.getItem("nq-welcome"); sessionStorage.setItem("nq-welcome","1"); } catch(e) {}
if (!seen) openWelcome();

applyPal(); applyLook();
window.addEventListener("storage", e => { if (e.key === "nq-site-content") applyLook(); });
}
