/* © 2026 Finesse Media LLC. The Nails Queen premium proposal. All rights reserved. */
(function () {
"use strict";
var CAMILA = "18135310534";   /* Camila's WhatsApp and text line */
var ANGEL = "14079609004";    /* Finesse Media, for "I want this one" */
var STORE = "https://thenailsqueen.com";
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
var store = { get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
var wa = function (n, m) { return "https://wa.me/" + n + "?text=" + encodeURIComponent(m); };
var sms = function (n, m) { return "sms:+" + n + "?&body=" + encodeURIComponent(m); };
var money = function (n) { return "$" + Number(n).toFixed(2); };

/* ---------- language ---------- */
var lang = "en";
try { lang = (localStorage.getItem("nq-lang") || localStorage.getItem("nq-admin-lang")) === "es" ? "es" : "en"; } catch (e) {}
var T = {
  en: { nShop: "Shop", nAcad: "Academy", nAbout: "About", nBlog: "Journal", nTrack: "Track order", nContact: "Contact", addCart: "Add to cart", buyNow: "Buy now", viewStore: "View on thenailsqueen.com", enroll: "Enroll now",
        orderNo: "Order number", email: "Email", trackBtn: "Track my order", chatWa: "Chat on WhatsApp", text: "Send a text", name: "Name", phone: "Phone (optional)", topic: "Topic",
        tOrder: "An order", tCourse: "Masterclasses", tWholesale: "Salon or wholesale pricing", tOther: "Something else", message: "Message", send: "Send message",
        sent: "Thank you! Your message is on its way to Camila.", alsoEmail: "Also send by email", subscribe: "Subscribe", subscribed: "You're in! Watch your inbox for Camila's next tip.",
        pShip: "Shipping", pRef: "Refunds", pPriv: "Privacy", pTerms: "Terms", rights: "All rights reserved.", yourCart: "Your cart", checkout: "Check out securely",
        checkoutNote: "You'll finish on thenailsqueen.com, Camila's secure Shopify checkout.", replies: "Usually replies in minutes", hello: "Hi! How can I help you today?",
        polLive: "Read it on thenailsqueen.com", vidAlt: "Video not playing? Open it on YouTube", added: " added to your cart", empty: "Your cart is empty. Magic Manicure is a great place to start.",
        remove1: "One less", add1: "One more", readMore: "Read", minRead: " min read", galH: "From the studio", hi: "Hi Camila! I have a question.",
        q: ["Where is my order?", "Magic Manicure", "Courses", "Salon pricing"], qm: ["Hi Camila! I'd like to check on my order.", "Hi Camila! I have a question about Magic Manicure.", "Hi Camila! I have a question about your masterclasses.", "Hi Camila! I'd like salon or wholesale pricing."],
        errOrder: "Enter your order number. It's in your confirmation email.", errEmail: "Enter the email you used at checkout, like name@email.com.", errName: "Please add your name so Camila knows who to reply to.",
        errMsg: "Add a short message so Camila can help.", errNews: "Please enter a valid email.", play: "Play", inEnglish: "English", inSpanish: "Spanish" },
  es: { nShop: "Tienda", nAcad: "Academia", nAbout: "Sobre Camila", nBlog: "Blog", nTrack: "Rastrear pedido", nContact: "Contacto", addCart: "Agregar al carrito", buyNow: "Comprar ya", viewStore: "Ver en thenailsqueen.com", enroll: "Inscríbete",
        orderNo: "Número de pedido", email: "Correo", trackBtn: "Rastrear mi pedido", chatWa: "Escribir por WhatsApp", text: "Enviar un texto", name: "Nombre", phone: "Teléfono (opcional)", topic: "Tema",
        tOrder: "Un pedido", tCourse: "Masterclasses", tWholesale: "Precios para salones o al por mayor", tOther: "Otra cosa", message: "Mensaje", send: "Enviar mensaje",
        sent: "¡Gracias! Tu mensaje ya va en camino a Camila.", alsoEmail: "Enviar también por correo", subscribe: "Suscribirme", subscribed: "¡Listo! Pronto te llega el próximo consejo de Camila.",
        pShip: "Envíos", pRef: "Devoluciones", pPriv: "Privacidad", pTerms: "Términos", rights: "Todos los derechos reservados.", yourCart: "Tu carrito", checkout: "Pagar de forma segura",
        checkoutNote: "Terminas el pago en thenailsqueen.com, la tienda segura de Camila en Shopify.", replies: "Suele responder en minutos", hello: "¡Hola! ¿En qué te puedo ayudar hoy?",
        polLive: "Leerla en thenailsqueen.com", vidAlt: "¿No se reproduce? Ábrelo en YouTube", added: " se agregó a tu carrito", empty: "Tu carrito está vacío. Magic Manicure es un gran comienzo.",
        remove1: "Uno menos", add1: "Uno más", readMore: "Leer", minRead: " min de lectura", galH: "Desde el estudio", hi: "¡Hola Camila! Tengo una pregunta.",
        q: ["¿Dónde está mi pedido?", "Magic Manicure", "Cursos", "Precios para salones"], qm: ["¡Hola Camila! Quiero revisar mi pedido.", "¡Hola Camila! Tengo una pregunta sobre Magic Manicure.", "¡Hola Camila! Tengo una pregunta sobre tus masterclasses.", "¡Hola Camila! Quisiera precios para salón o al por mayor."],
        errOrder: "Escribe tu número de pedido. Está en tu correo de confirmación.", errEmail: "Escribe el correo que usaste al pagar, como nombre@correo.com.", errName: "Escribe tu nombre para que Camila sepa a quién responder.",
        errMsg: "Escribe un mensaje corto para que Camila te pueda ayudar.", errNews: "Escribe un correo válido.", play: "Reproducir", inEnglish: "Inglés", inSpanish: "Español" }
};
var t = function (k) { return T[lang][k]; };

/* ---------- looks ---------- */
var LOOKS = [
  { n: "Maison", hero: "bleed", media: "deskwide.jpg", port: "desk.jpg", f: "Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;600;700;800", fh: '"Cormorant Garamond",Georgia,serif', fb: '"Manrope",system-ui,sans-serif', d: "curve" },
  { n: "Porcelain", hero: "monument", port: "camila.jpg", stage: "deskwide.jpg", f: "Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Jost:wght@400;500;600;700", fh: '"Bodoni Moda",Georgia,serif', fb: '"Jost",system-ui,sans-serif', d: "arc" },
  { n: "Rose Foil", hero: "layered", port: "camila-arch.jpg", f: "Italiana&family=Mulish:wght@400;600;700;800", fh: '"Italiana",Georgia,serif', fb: '"Mulish",system-ui,sans-serif', d: "wave" },
  { n: "Velvet Rouge", hero: "frame", port: "desk.jpg", f: "Gloock&family=Figtree:wght@400;600;700;800", fh: '"Gloock",Georgia,serif', fb: '"Figtree",system-ui,sans-serif', d: "slant" },
  { n: "Couture Script", hero: "script", port: "camila.jpg", f: "Tenor+Sans&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800", fh: '"Tenor Sans",system-ui,sans-serif', fb: '"Nunito Sans",system-ui,sans-serif', d: "silk" },
  { n: "Atelier Line", hero: "frame", port: "camila-arch.jpg", f: "DM+Serif+Display&family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700", fh: '"DM Serif Display",Georgia,serif', fb: '"DM Sans",system-ui,sans-serif', d: "slant2" },
  { n: "Pearl", hero: "bleed", media: "hero-cam.jpg", port: "camila.jpg", f: "Marcellus&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800", fh: '"Marcellus",Georgia,serif', fb: '"Nunito Sans",system-ui,sans-serif', d: "silk" },
  { n: "Lilac Luxe", hero: "layered", port: "desk.jpg", f: "Gilda+Display&family=Karla:wght@400;600;700;800", fh: '"Gilda Display",Georgia,serif', fb: '"Karla",system-ui,sans-serif', d: "curve" },
  { n: "Ballet Almond", hero: "monument", port: "desk.jpg", stage: "hero-cam.jpg", f: "Fraunces:opsz,wght,SOFT@9..144,500,100&family=Outfit:wght@400;500;600;700", fh: '"Fraunces",Georgia,serif', fb: '"Outfit",system-ui,sans-serif', d: "wave" },
  { n: "Signature Gold", hero: "monument", port: "camila.jpg", stage: "deskwide.jpg", f: "Prata&family=Montserrat:wght@400;500;600;700", fh: '"Prata",Georgia,serif', fb: '"Montserrat",system-ui,sans-serif', d: "arc" }
];
/* Each look ships with its own colors. These are optional swaps Camila can try. */
var PALS = [
  { n: "Look colors" },
  { n: "Queen Blush (her current colors)", bg: "#FFFFFF", surface: "#FDEEF2", brand: "#FFB6C7", "brand-soft": "#FFE3EA", deep: "#8E4A6B", accent: "#E4B99C", ink: "#3A2A30", muted: "#6E5A62", line: "#EFD7DF" },
  { n: "Champagne", bg: "#FFFFFF", surface: "#F8F1EC", brand: "#EBD2BF", "brand-soft": "#F6E8DE", deep: "#5E4535", accent: "#C4A06F", ink: "#2C231E", muted: "#6B5D54", line: "#EDE0D6" },
  { n: "Blush & Sage", bg: "#FFFFFF", surface: "#F2F5F0", brand: "#F3C3CD", "brand-soft": "#FBE5EA", deep: "#4F6B4C", accent: "#B7CFB3", ink: "#2C362D", muted: "#5D685E", line: "#DCE6D9" },
  { n: "Lilac & Butter", bg: "#FFFFFF", surface: "#F6F1FB", brand: "#D7C5EE", "brand-soft": "#EEE5F8", deep: "#5F4785", accent: "#E9CF7E", ink: "#2E2639", muted: "#655C72", line: "#E6DCF1" },
  { n: "Mauve & Mint", bg: "#FFFFFF", surface: "#F9F0F4", brand: "#E3B5CA", "brand-soft": "#F5E3EC", deep: "#7D3F5E", accent: "#A9D9C6", ink: "#33252C", muted: "#6C5961", line: "#EEDBE4" }
];
var DIV = {
  curve: "M0,90 L0,58 Q720,-26 1440,58 L1440,90 Z",
  arc: "M0,90 C240,8 1200,8 1440,90 Z",
  wave: "M0,90 L0,50 C240,6 480,6 720,44 C960,82 1200,82 1440,38 L1440,90 Z",
  slant: "M0,90 L0,84 L1440,6 L1440,90 Z",
  slant2: "M0,90 L0,6 L1440,84 L1440,90 Z",
  silk: "M0,90 L0,58 C300,14 600,78 900,38 C1110,12 1300,24 1440,44 L1440,90 Z"
};

/* ---------- products (live Shopify variant ids) ---------- */
var PRODUCTS = [
  { id: "magic", v: "47006114152602", handle: "magic-manicure", name: "Magic Manicure™", price: 27.99, img: "magic.jpg", d: "pMagic", tag: { en: "Best seller", es: "Más vendido" } },
  { id: "hen", v: "45219543842970", handle: "online-pro-series-masterclass-hybrid-nails-artistic", name: "Hybrid Nails Artistry", price: 80, img: "en1.jpg", d: "pHen", tag: { en: "Course in English", es: "Curso en inglés" } },
  { id: "hes", v: "45234516754586", handle: "arte-de-unas-hibridas-espanol", name: "Arte de Uñas Híbridas", price: 80, img: "es1.jpg", d: "pHes", tag: { en: "Course in Spanish", es: "Curso en español" } },
  { id: "str", hotmart: "https://go.hotmart.com/Q101616387W?dp=1", handle: "modern-nail-strategy", name: "Modern Nail Strategy", price: 97, img: "strategy.jpg", d: "pStr", tag: { en: "Business course", es: "Curso de negocio" } }
];
var byId = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
var COURSES = {
  en: { id: "hen", t: "Hybrid Nails Artistry", img: "en1.jpg",
        p: { en: "Hybrid nails blend the strength of polygel with the flexibility of builder gel. Refine your skills, attract higher-paying clients and earn more with less time filing.", es: "Las uñas híbridas combinan la fuerza del polygel con la flexibilidad del builder gel. Perfecciona tu técnica, atrae clientas que pagan más y gana más con menos tiempo de limado." },
        l: { en: ["5 hours of in-depth content", "Theory, safety and hands-on practice", "Taught in English, learn at your own pace"], es: ["5 horas de contenido a fondo", "Teoría, seguridad y práctica", "En inglés, a tu propio ritmo"] } },
  es: { id: "hes", t: "Arte de Uñas Híbridas", img: "es1.jpg",
        p: { en: "The same complete hybrid nails masterclass, taught by Camila in Spanish, step by step from prep to a flawless finish.", es: "La misma masterclass completa de uñas híbridas, enseñada por Camila en español, paso a paso desde la preparación hasta un acabado perfecto." },
        l: { en: ["5 hours of in-depth content", "Theory, safety and hands-on practice", "Taught in Spanish, learn at your own pace"], es: ["5 horas de contenido a fondo", "Teoría, seguridad y práctica", "En español, a tu propio ritmo"] } }
};
var VIDEOS = {
  en: [["j8lD_vAXJyA", "How to: Polygel nails", "1M views", "camila.jpg"], ["POaIGtLa_aI", "Extreme transformation: from bitten to gorgeous nails", "707K views", "results.jpg"], ["0xO0iQPmyyQ", "Polygel ombre hacks you need to know", "19K views", "en2.jpg"], ["kYq7I-qLYeY", "Fixing a common polygel mistake", "9K views", "en3.jpg"]],
  es: [["1X1NVHHzeKQ", "Uñas elegantes y sencillas", "4.6M de vistas", "camila-arch.jpg"], ["YKZWjRRqCL0", "Cómo hacer uñas polygel", "1M de vistas", "es1.jpg"], ["0tmg6a8VQ1I", "Errores con polygel y cómo arreglarlos", "917K vistas", "es2.jpg"], ["KqGc1PAjdDw", "Hermosas uñas francesas con polygel", "152K vistas", "es3.jpg"]]
};
var POSTS = [
  { id: "p1", img: "desk.jpg", mins: 4,
    t: { en: "How to price your nail sets with confidence", es: "Cómo ponerle precio a tus sets con confianza" },
    x: { en: "Underpricing is the fastest way to burn out. Here's the simple math Camila teaches.", es: "Cobrar poco es el camino más rápido al agotamiento. Esta es la cuenta sencilla que enseña Camila." },
    b: { en: ["Start with your time. Add up how long a full set really takes you, prep to cleanup, and give that hour a value you'd be proud to earn.", "Then add your product cost per set and a small cushion for the tools you replace every few months. That number is your floor, not your price.", "Your price is the floor plus the value of your skill. Clients who love your work will pay for it, and the ones who only shop on price were never your clients."],
         es: ["Empieza por tu tiempo. Suma cuánto te toma de verdad un set completo, desde la preparación hasta limpiar, y dale a esa hora un valor que te haga sentir orgullosa.", "Luego suma el costo de producto por set y un margen para las herramientas que cambias cada pocos meses. Ese número es tu mínimo, no tu precio.", "Tu precio es ese mínimo más el valor de tu talento. Las clientas que aman tu trabajo lo pagan, y las que solo buscan precio nunca fueron tus clientas."] } },
  { id: "p2", img: "drops.jpg", mins: 3,
    t: { en: "Cuticle prep that makes every set last longer", es: "Una preparación de cutícula que hace durar cada set" },
    x: { en: "Clean prep is where lifting starts or stops. Three steps Camila never skips.", es: "En la preparación empieza o se evita el levantamiento. Tres pasos que Camila nunca se salta." },
    b: { en: ["Soften first. A few drops of Magic Manicure on each cuticle melt dead skin in seconds, so you push instead of scrape.", "Lift and remove only what's dead. Healthy skin stays, and your client leaves without a single sore spot.", "Dehydrate the plate right before product. That last step is the difference between two weeks and four."],
         es: ["Primero suaviza. Unas gotas de Magic Manicure en cada cutícula derriten la piel muerta en segundos, así empujas en lugar de raspar.", "Levanta y retira solo la piel muerta. La piel sana se queda y tu clienta se va sin una sola molestia.", "Deshidrata la uña justo antes del producto. Ese último paso es la diferencia entre dos semanas y cuatro."] } },
  { id: "p3", img: "strategy.jpg", mins: 5,
    t: { en: "From a full schedule to a real business", es: "De una agenda llena a un negocio de verdad" },
    x: { en: "Being booked out isn't the goal. Building something that grows without you at the table is.", es: "Tener la agenda llena no es la meta. La meta es construir algo que crezca aunque no estés en la mesa." },
    b: { en: ["A full schedule feels like success until you realize your income stops the day you stop. Camila hit that wall years ago.", "The way out was to package what she knew: products she believed in, courses she could teach once and sell many times, and a brand people trusted.", "You don't need to do it all at once. Pick one thing you're known for and build around it. That's the heart of Modern Nail Strategy."],
         es: ["Una agenda llena se siente como éxito hasta que notas que tus ingresos se detienen el día que tú te detienes. Camila chocó con esa pared hace años.", "La salida fue empaquetar lo que sabía: productos en los que creía, cursos que podía enseñar una vez y vender muchas veces, y una marca en la que la gente confiara.", "No tienes que hacerlo todo a la vez. Elige algo por lo que te conozcan y construye alrededor. Ese es el corazón de Modern Nail Strategy."] } }
];

/* ---------- text: owner edits first, then the default for the language ---------- */
var FM = {}; (window.JA_FIELDS || []).forEach(function (f) { FM[f.k] = f; });
function content() { return store.get("nq-site-content") || {}; }
function txt(k) { var o = content()[k]; return (o && o[lang]) ? o[lang] : (FM[k] ? FM[k][lang] : ""); }
function applyText() {
  document.documentElement.lang = lang;
  $$("[data-edit]").forEach(function (el) { var k = el.getAttribute("data-edit"); if (FM[k]) el.innerHTML = esc(txt(k)).replace(/\n/g, "<br>"); });
  $$("[data-t]").forEach(function (el) { var v = t(el.getAttribute("data-t")); if (typeof v === "string") el.textContent = v; });
  $$(".lang [data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
}

/* ---------- picker ---------- */
var look = 0, pal = 0;
var saved = store.get("nq-luxe-pick");
if (saved) { look = Math.min(LOOKS.length - 1, Math.max(0, saved.look | 0)); pal = Math.min(PALS.length - 1, Math.max(0, saved.pal | 0)); }
var hm = /^#look-(\d+)$/.exec(location.hash); if (hm) look = Math.min(LOOKS.length - 1, Math.max(0, hm[1] - 1));
var sel = $("#lookSelect");
var ORIG = ["Atelier", "Lacquer", "Vogue Blush", "Petal", "Masterclass", "Salon Script", "Color Block", "Gallery", "Almond Arch", "Silk"];
sel.innerHTML = '<optgroup label="Original looks">' + ORIG.map(function (n, i) { return '<option value="o' + i + '">Look ' + (i + 1) + ": " + n + "</option>"; }).join("") + '</optgroup><optgroup label="Premium looks, with back office">' + LOOKS.map(function (l, i) { return '<option value="' + i + '">Look ' + (i + 11) + ": " + l.n + "</option>"; }).join("") + "</optgroup>";
function goOrig(i) { location.href = "../#look-" + (i + 1); }
$("#palGroup").innerHTML = PALS.map(function (p, i) {
  var bgc = i === 0 ? "conic-gradient(#F0C2CD 0 25%,#5B2C41 0 50%,#DCCDEB 0 75%,#B8924A 0)" : "linear-gradient(135deg," + p.brand + " 50%," + p.deep + " 50%)";
  return '<button type="button" role="radio" aria-checked="false" data-pal="' + i + '" title="' + esc(p.n) + '" aria-label="' + esc(p.n) + '" style="background:' + bgc + '"></button>';
}).join("") + '<span class="pal-name" id="palName"></span>';

function applyLook() {
  var L = LOOKS[look], b = document.body, r = document.documentElement.style;
  b.setAttribute("data-look", String(look + 1)); b.setAttribute("data-hero", L.hero);
  sel.value = look;
  r.setProperty("--fh", L.fh); r.setProperty("--fb", L.fb);
  $("#lookFont").href = "https://fonts.googleapis.com/css2?family=" + L.f + "&display=swap";
  $("#heroMedia").src = "images/" + (L.media || "deskwide.jpg");
  $("#heroPortrait").src = "images/" + L.port;
  r.setProperty("--stage", 'url("' + new URL("images/" + (L.stage || "deskwide.jpg"), location.href).href + '")');
  $$(".divider path").forEach(function (p) { p.setAttribute("d", DIV[L.d]); });
  applyPal(true); updateWant(); save();
}
function applyPal(quiet) {
  var P = PALS[pal], r = document.documentElement.style;
  ["bg", "surface", "brand", "brand-soft", "deep", "accent", "ink", "muted", "line"].forEach(function (k) { if (P[k]) r.setProperty("--" + k, P[k]); else r.removeProperty("--" + k); });
  $$("#palGroup [data-pal]").forEach(function (b) { b.setAttribute("aria-checked", String(+b.getAttribute("data-pal") === pal)); });
  $("#palName").textContent = P.n;
  var tc = getComputedStyle(document.body).getPropertyValue("--brand").trim();
  if (tc) $('meta[name="theme-color"]').content = tc;
  if (!quiet) { updateWant(); save(); }
}
function updateWant() {
  var m = "Hi Angel! This is Camila from The Nails Queen. I want Look " + (look + 11) + " (" + LOOKS[look].n + ", premium set)" + (pal ? " with the " + PALS[pal].n + " colors" : "") + ".";
  $("#wantWa").href = wa(ANGEL, m); $("#wantSms").href = sms(ANGEL, m);
}
function save() { store.set("nq-luxe-pick", { look: look, pal: pal }); }
sel.addEventListener("change", function () { if (sel.value.charAt(0) === "o") { goOrig(+sel.value.slice(1)); return; } look = +sel.value; applyLook(); });
$("#lookPrev").addEventListener("click", function () { if (look === 0) { goOrig(ORIG.length - 1); return; } look--; applyLook(); });
$("#lookNext").addEventListener("click", function () { if (look === LOOKS.length - 1) { goOrig(0); return; } look++; applyLook(); });
$("#palGroup").addEventListener("click", function (e) { var b = e.target.closest("[data-pal]"); if (!b) return; pal = +b.getAttribute("data-pal"); applyPal(); });
var ph = function () { document.documentElement.style.setProperty("--picker-h", $("#picker").offsetHeight + "px"); };
if (window.ResizeObserver) new ResizeObserver(ph).observe($("#picker")); ph();

/* ---------- header ---------- */
var head = $("#siteHead");
addEventListener("scroll", function () { head.classList.toggle("scrolled", scrollY > 10); }, { passive: true });
var menuBtn = $("#menuBtn"), nav = $("#nav");
function setMenu(o) { nav.classList.toggle("open", o); menuBtn.setAttribute("aria-expanded", String(o)); }
menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
$$(".lang [data-lang]").forEach(function (b) {
  b.addEventListener("click", function () {
    lang = b.getAttribute("data-lang");
    try { localStorage.setItem("nq-lang", lang); localStorage.setItem("nq-admin-lang", lang); } catch (e) {}
    renderAll();
  });
});

/* ---------- toast ---------- */
var tt; function toast(m) { var el = $("#toast"); el.textContent = m; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove("show"); }, 2400); }

/* ---------- products ---------- */
function renderProducts() {
  $("#products").innerHTML = PRODUCTS.map(function (p) {
    var act = p.hotmart
      ? '<a class="btn sm" href="' + p.hotmart + '" target="_blank" rel="noopener">' + t("enroll") + "</a>"
      : '<button type="button" class="btn sm" data-add="' + p.id + '">' + t("addCart") + "</button>";
    return '<article class="prod"><figure><img src="images/' + p.img + '" alt="' + esc(p.name) + '" loading="lazy" width="600" height="600"></figure>' +
      '<div class="prod-b"><span class="tag">' + esc(p.tag[lang]) + "</span><h3>" + esc(p.name) + "</h3><p>" + esc(txt(p.d)) + "</p>" +
      '<div class="prod-f"><span class="price">' + money(p.price) + "</span>" + act + "</div>" +
      '<a class="text-link" href="' + STORE + "/products/" + p.handle + '" target="_blank" rel="noopener">' + t("viewStore") + "</a></div></article>";
  }).join("");
}

/* ---------- cart: checkout goes to Camila's live Shopify cart ---------- */
var cart = store.get("nq-luxe-cart") || {};
function cartUrl() {
  var parts = Object.keys(cart).filter(function (k) { return byId(k) && byId(k).v && cart[k] > 0; }).map(function (k) { return byId(k).v + ":" + cart[k]; });
  return parts.length ? STORE + "/cart/" + parts.join(",") : STORE + "/cart";
}
function addToCart(id, q) {
  var p = byId(id); if (!p || !p.v) return;
  cart[id] = (cart[id] || 0) + (q || 1); renderCart(); toast(p.name + t("added")); openCart(true);
}
function renderCart() {
  Object.keys(cart).forEach(function (k) { if (!byId(k) || cart[k] < 1) delete cart[k]; });
  store.set("nq-luxe-cart", cart);
  var ids = Object.keys(cart), count = ids.reduce(function (a, k) { return a + cart[k]; }, 0);
  $("#cartCount").textContent = count;
  $("#cartItems").innerHTML = ids.length ? ids.map(function (k) {
    var p = byId(k);
    return '<div class="line-item"><img src="images/' + p.img + '" alt=""><div><h3>' + esc(p.name) + '</h3><div class="qty"><button type="button" data-dec="' + k + '" aria-label="' + t("remove1") + '">-</button><output>' + cart[k] + '</output><button type="button" data-inc="' + k + '" aria-label="' + t("add1") + '">+</button></div></div><b>' + money(p.price * cart[k]) + "</b></div>";
  }).join("") : '<p class="empty">' + t("empty") + "</p>";
  $("#cartSub").textContent = money(ids.reduce(function (a, k) { return a + byId(k).price * cart[k]; }, 0));
  $("#checkout").href = cartUrl();
}
function openCart(o) {
  $("#cart").classList.toggle("open", o); $("#cart").setAttribute("aria-hidden", String(!o)); $("#scrim").hidden = !o;
  if (o) setTimeout(function () { $("#cartClose").focus(); }, 50);
}
document.addEventListener("click", function (e) {
  var a = e.target.closest("[data-add]"); if (a) addToCart(a.getAttribute("data-add"));
  var i = e.target.closest("[data-inc]"); if (i) { cart[i.getAttribute("data-inc")]++; renderCart(); }
  var d = e.target.closest("[data-dec]"); if (d) { cart[d.getAttribute("data-dec")]--; renderCart(); }
});
$("#cartOpen").addEventListener("click", function () { openCart(true); });
$("#cartClose").addEventListener("click", function () { openCart(false); });
$("#scrim").addEventListener("click", function () { openCart(false); });

/* ---------- Magic Manicure ---------- */
var q = 1;
function setQ(v) { q = Math.max(1, Math.min(24, v)); $("#qVal").textContent = q; $("#magicBuy").href = STORE + "/cart/47006114152602:" + q; }
$("#qMinus").addEventListener("click", function () { setQ(q - 1); });
$("#qPlus").addEventListener("click", function () { setQ(q + 1); });
$("#magicAdd").addEventListener("click", function () { addToCart("magic", q); setQ(1); });
$$(".thumbs button").forEach(function (b) {
  b.addEventListener("click", function () {
    $$(".thumbs button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    $("#magicMain").src = "images/" + b.getAttribute("data-show");
  });
});

/* ---------- academy ---------- */
var course = "en";
function renderCourse() {
  var C = COURSES[course];
  $$("[data-course]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-course") === course)); });
  $("#courseTitle").textContent = C.t; $("#courseText").textContent = C.p[lang];
  $("#courseList").innerHTML = C.l[lang].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
  $("#courseImg").src = "images/" + C.img; $("#courseImg").alt = C.t;
  $("#courseBuy").setAttribute("data-add", C.id);
}
$$("[data-course]").forEach(function (b) { b.addEventListener("click", function () { course = b.getAttribute("data-course"); renderCourse(); }); });

/* ---------- videos (play inside the site) ---------- */
var vlang = "en";
function renderVideos() {
  $$("#vidSeg [data-vlang]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-vlang") === vlang)); });
  $("#videoGrid").innerHTML = VIDEOS[vlang].map(function (v) {
    return '<article class="vid"><button type="button" class="vid-thumb" data-video="' + v[0] + '" data-title="' + esc(v[1]) + '" aria-label="' + t("play") + ": " + esc(v[1]) + '"><img src="https://i.ytimg.com/vi/' + v[0] + '/hqdefault.jpg" data-fb="images/' + v[3] + '" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.removeAttribute(\'data-fb\')}" alt="" loading="lazy" width="480" height="360"><span class="vid-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M8 5v14l11-7z"/></svg></span></button><h3>' + esc(v[1]) + "</h3><p>" + esc(v[2]) + "</p></article>";
  }).join("");
}
$$("#vidSeg [data-vlang]").forEach(function (b) { b.addEventListener("click", function () { vlang = b.getAttribute("data-vlang"); renderVideos(); }); });
function openDlg(d) { try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } }
var vm = $("#vidModal");
function playVideo(id, title) {
  $("#vidTitle").textContent = title;
  $("#vidAlt").href = "https://www.youtube.com/watch?v=" + encodeURIComponent(id);
  $("#vidFrame").innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3" title="' + esc(title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen sandbox="allow-scripts allow-same-origin allow-presentation"></iframe>';
  openDlg(vm);
}
document.addEventListener("click", function (e) { var v = e.target.closest("[data-video]"); if (!v) return; e.preventDefault(); playVideo(v.getAttribute("data-video"), v.getAttribute("data-title") || "Camila"); });
vm.addEventListener("close", function () { $("#vidFrame").innerHTML = ""; });

/* ---------- journal ---------- */
function renderPosts() {
  $("#posts").innerHTML = POSTS.map(function (p) {
    return '<button type="button" class="post" data-post="' + p.id + '"><figure><img src="images/' + p.img + '" alt="" loading="lazy" width="600" height="375"></figure><div><small>' + p.mins + t("minRead") + "</small><h3>" + esc(p.t[lang]) + "</h3><p>" + esc(p.x[lang]) + "</p></div></button>";
  }).join("");
}
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-post]"); if (!b) return;
  var p = POSTS.filter(function (x) { return x.id === b.getAttribute("data-post"); })[0];
  $("#postTitle").textContent = p.t[lang];
  $("#postBody").innerHTML = '<p class="post-meta">Camila Rojas · ' + p.mins + t("minRead") + "</p>" + p.b[lang].map(function (s) { return "<p>" + esc(s) + "</p>"; }).join("");
  openDlg($("#postModal"));
});

/* ---------- gallery: appears once Camila publishes photos from her back office ---------- */
window.JA_GALLERY = [];
window.JA_setGallery = function (list) {
  var g = $("#gallery"); if (!g) return;
  g.hidden = !list.length;
  $("#galGrid").innerHTML = list.slice(0, 12).map(function (m) {
    return "<figure>" + (m.kind === "video" ? '<video src="' + m.src + '" muted playsinline controls preload="metadata"></video>' : '<img src="' + m.src + '" alt="' + esc(m.alt) + '" loading="lazy">') + "</figure>";
  }).join("");
};

/* ---------- order tracking: opens her live ParcelPanel tracking page ---------- */
var emailOk = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };
$("#trackForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var o = $("#tOrder").value.replace(/[^0-9]/g, ""), em = $("#tEmail").value.trim(), err = $("#trackErr");
  if (!o) { err.textContent = t("errOrder"); return; }
  if (!emailOk(em)) { err.textContent = t("errEmail"); return; }
  err.textContent = "";
  window.open(STORE + "/apps/parcelpanel?order=" + encodeURIComponent("#" + o) + "&email=" + encodeURIComponent(em), "_blank", "noopener");
});

/* ---------- contact: lands in Camila's back office inbox ---------- */
var formStart = Date.now();
$("#contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var err = $("#contactErr"), name = $("#cName").value.trim(), em = $("#cEmail").value.trim(), msg = $("#cMsg").value.trim();
  if ($("#cCo").value || Date.now() - formStart < 2500) { return; }           /* spam guard */
  if (!name) { err.textContent = t("errName"); return; }
  if (!emailOk(em)) { err.textContent = t("errEmail"); return; }
  if (msg.length < 5) { err.textContent = t("errMsg"); return; }
  err.textContent = "";
  var btn = $("#contactSend"); btn.disabled = true;
  var topicSel = $("#cTopic"), topic = topicSel.options[topicSel.selectedIndex].text;
  var list = store.get("nq-demo-inbox") || [];
  list.push({ id: Date.now(), kind: topicSel.value === "wholesale" ? "quote" : "message", name: name, email: em, phone: $("#cPhone").value.trim(), service: topic, when: new Date().toISOString(), description: msg, notes: msg, lang: lang });
  store.set("nq-demo-inbox", list.slice(-30));
  var body = "Name: " + name + "\nEmail: " + em + "\nPhone: " + ($("#cPhone").value.trim() || "-") + "\nTopic: " + topic + "\n\n" + msg;
  $("#okMail").href = "mailto:thenailsqueen@hotmail.com?subject=" + encodeURIComponent("Website message: " + topic) + "&body=" + encodeURIComponent(body);
  $("#okWa").href = wa(CAMILA, "Hi Camila! I'm " + name + ". " + msg);
  e.target.reset(); $("#contactOk").hidden = false; btn.disabled = false;
});

/* ---------- newsletter: posts to her Shopify customer list ---------- */
$("#newsForm").addEventListener("submit", function (e) {
  var em = $("#nEmail").value.trim();
  if (!emailOk(em)) { e.preventDefault(); $("#newsErr").textContent = t("errNews"); return; }
  $("#newsErr").textContent = "";
  var subs = store.get("nq-demo-subs") || []; subs.push({ email: em, when: new Date().toISOString() }); store.set("nq-demo-subs", subs.slice(-50));
  setTimeout(function () { e.target.reset(); $("#newsOk").hidden = false; }, 60);
});

/* ---------- WhatsApp + text links ---------- */
function setContactLinks() {
  $$("[data-wa]").forEach(function (a) { a.href = wa(CAMILA, t("hi")); });
  $$("[data-sms]").forEach(function (a) { a.href = sms(CAMILA, t("hi")); });
}

/* ---------- chat ---------- */
function renderQuick() {
  $("#quick").innerHTML = T[lang].q.map(function (x, i) { return '<button type="button" aria-pressed="false" data-q="' + i + '">' + esc(x) + "</button>"; }).join("");
  $("#chatMsg").placeholder = t("hi");
}
function setChatLinks() { var m = $("#chatMsg").value.trim() || t("hi"); $("#chatWa").href = wa(CAMILA, m); $("#chatSms").href = sms(CAMILA, m); }
function setChat(o) { $("#chatPanel").hidden = !o; $("#chatFab").setAttribute("aria-expanded", String(o)); }
$("#chatFab").addEventListener("click", function () { setChat($("#chatPanel").hidden); });
$("#chatClose").addEventListener("click", function () { setChat(false); });
$("#quick").addEventListener("click", function (e) {
  var b = e.target.closest("[data-q]"); if (!b) return;
  $$("#quick button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
  $("#chatMsg").value = T[lang].qm[+b.getAttribute("data-q")]; setChatLinks();
});
$("#chatMsg").addEventListener("input", setChatLinks);

/* ---------- policies ---------- */
var POL = null, POL_URL = { shipping: "shipping-policy", refunds: "refund-policy", privacy: "privacy-policy", terms: "terms-of-service" };
var POL_T = { en: { shipping: "Shipping and delivery", refunds: "Refund policy", privacy: "Privacy policy", terms: "Terms of service" }, es: { shipping: "Envíos y entregas", refunds: "Política de devoluciones", privacy: "Política de privacidad", terms: "Términos del servicio" } };
$$("[data-pol]").forEach(function (b) {
  b.addEventListener("click", function () {
    var k = b.getAttribute("data-pol"), body = $("#polBody");
    $("#polTitle").textContent = POL_T[lang][k]; $("#polLive").href = STORE + "/policies/" + POL_URL[k];
    body.textContent = "…"; openDlg($("#polModal"));
    (POL ? Promise.resolve(POL) : fetch("js/policies.json").then(function (r) { return r.json(); })).then(function (d) {
      POL = d;
      body.innerHTML = String(d[k] || "").split(/\n/).filter(function (s) { return s.trim(); }).slice(1).map(function (s) { return "<p>" + esc(s.trim()) + "</p>"; }).join("");
      body.scrollTop = 0;
    }).catch(function () { body.innerHTML = '<p><a href="' + STORE + "/policies/" + POL_URL[k] + '" target="_blank" rel="noopener">' + t("polLive") + "</a></p>"; });
  });
});
$$(".modal [data-close]").forEach(function (b) { b.addEventListener("click", function () { b.closest("dialog").close(); }); });
$$(".modal").forEach(function (d) { d.addEventListener("click", function (e) { if (e.target === d) d.close(); }); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") { openCart(false); setChat(false); setMenu(false); } });

/* ---------- welcome note from Angel (once per visit) ---------- */
var wm = $("#welcome");
$("#welcomeGo").addEventListener("click", function () { wm.close(); });
function openWelcome() {
  openDlg(wm);
  /* start at the greeting, not at the button */
  var t = $("#wTitle"); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true });
  var top = function () { wm.scrollTop = 0; var b = wm.querySelector(".modal-in"); if (b) b.scrollTop = 0; };
  top(); requestAnimationFrame(top);
}
$("#welcomeOpen").addEventListener("click", openWelcome);
var seen = null; try { seen = sessionStorage.getItem("nq-luxe-welcome"); sessionStorage.setItem("nq-luxe-welcome", "1"); } catch (e) {}
if (!seen && !/[?&]nowelcome/.test(location.search)) openWelcome();

function renderAll() {
  applyText(); renderProducts(); renderCourse(); renderVideos(); renderPosts(); renderCart(); renderQuick(); setChatLinks(); setContactLinks();
  var gh = $("#galH"); if (gh) gh.textContent = t("galH");
  if (window.JA_LIVE) window.JA_LIVE.apply();
}
window.addEventListener("storage", function (e) { if (e.key === "nq-site-content") renderAll(); });
applyLook(); renderAll();
})();
