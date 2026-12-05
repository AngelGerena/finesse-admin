/* Deltona Wellness redesign proposal: six looks + picker.
   (c) 2026 Finesse Media LLC. Crafted by Finesse Media. */
(function () {
  'use strict';
  var C = window.DW;
  var ANGEL = '14079609004';

  /* ---------- flat SVG icons ---------- */
  var P = {
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    phone: '<path d="M6.6 3.5h2.6l1.5 4-2 1.3a11 11 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/>',
    leaf: '<path d="M5 19c0-8 5.5-14 15-14 0 9.5-6 15-14 15"/><path d="M5 19c3-4 6-6.5 10-8.5"/>',
    drop: '<path d="M12 3.5s6.5 7 6.5 11.3a6.5 6.5 0 0 1-13 0C5.5 10.5 12 3.5 12 3.5z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
    user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c1.3-3.8 4.2-5.7 7.5-5.7s6.2 1.9 7.5 5.7"/>',
    users: '<circle cx="9" cy="8.5" r="3.3"/><circle cx="17" cy="9.5" r="2.6"/><path d="M3 19.5c1-3.3 3.3-5 6-5s5 1.7 6 5M15 15c2.6-.3 4.6 1 5.5 3.8"/>',
    video: '<rect x="3" y="6" width="12.5" height="12" rx="2.5"/><path d="M15.5 10.5l5-3v9l-5-3"/>',
    wind: '<path d="M3 9h10.5a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h6"/>',
    cloud: '<path d="M7 18h10.5a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    wave: '<path d="M2.5 12c2.4-5 4.8-5 7.1 0s4.8 5 7.2 0 3.6-2.5 4.7-1.3"/>',
    loop: '<path d="M17 7.5A7 7 0 1 0 19 12M19 4v4h-4"/>',
    spark: '<path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    facebook: '<path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5l.5-3.5h-3V9a.5.5 0 0 1 .5-.5z"/>',
    whatsapp: '<path d="M4 20l1.2-4.2A8.3 8.3 0 1 1 8.4 19z"/><path d="M9 8.5c.3 2.8 2.8 5.6 6 6.3l1.3-1.4-1.9-1-1 .9c-1.1-.5-2-1.4-2.6-2.6l.9-1-1-1.9z"/>',
    sms: '<path d="M4 5.5h16v10.5H9.5L5 19.5V16H4z"/><path d="M8 10h8"/>',
    lotus: '<path d="M12 20c-4-2-6-5.5-6-9 2.5.6 4.6 2.2 6 4.5 1.4-2.3 3.5-3.9 6-4.5 0 3.5-2 7-6 9z"/><path d="M12 15.5C10.3 12.8 10.3 8.5 12 5c1.7 3.5 1.7 7.8 0 10.5z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  function ic(name, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[name] || '') + '</svg>';
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function money(p) { return '$' + p; }

  /* ---------- shared pieces (each look styles them its own way) ---------- */
  var NAV = [['services', 'Mental Health'], ['iv', 'IV Wellness'], ['oils', 'Holistic Oils'], ['about', 'About'], ['contact', 'Contact']];

  function header(k, opts) {
    opts = opts || {};
    var links = NAV.map(function (n) { return '<a href="#' + k + '-' + n[0] + '">' + n[1] + '</a>'; }).join('');
    return '<header class="hd">' +
      '<a class="brand" href="#' + k + '-top" aria-label="' + esc(C.name) + ', back to top">' +
        '<img src="images/logo.png" width="56" height="56" alt="Deltona Wellness logo">' +
        '<span class="brand-txt"><span class="brand-name">' + C.short + '</span><span class="brand-sub">' + C.sub + '</span></span>' +
      '</a>' +
      '<nav class="nav" aria-label="Main">' + links + '</nav>' +
      '<a class="btn btn-pri hd-cta" href="' + C.headway + '" target="_blank" rel="noopener">' + ic('calendar') + '<span>Book a visit</span></a>' +
      '<button type="button" class="menu-btn" data-menu aria-expanded="false" aria-label="Open menu">' + ic('menu') + '</button>' +
      '<div class="menu-sheet" hidden>' + links + '<a href="tel:' + C.tel + '">' + ic('phone') + ' Call ' + C.phone + '</a></div>' +
    '</header>';
  }

  function bookBtns(item) {
    return '<div class="svc-actions">' +
      '<a class="btn btn-ins" href="' + C.headway + '" target="_blank" rel="noopener">' + ic('shield') + '<span>Book with insurance</span></a>' +
      '<button type="button" class="btn btn-self" data-book="' + esc(item.n) + '" data-price="' + item.p + '">Self-pay ' + money(item.p) + '</button>' +
    '</div>';
  }

  function svcList(items, withDesc) {
    return '<div class="svc-list">' + items.map(function (s) {
      return '<article class="svc">' +
        '<div class="svc-top"><h4 class="svc-name">' + esc(s.n) + '</h4><span class="svc-price">' + money(s.p) + '</span></div>' +
        (withDesc === false ? '' : '<p class="svc-desc">' + esc(s.d) + '</p>') +
        bookBtns(s) +
      '</article>';
    }).join('') + '</div>';
  }

  function serviceTabs(k) {
    return '<div class="tabs" data-tabs>' +
      '<div class="seg" role="tablist" aria-label="Service type">' +
        '<button type="button" role="tab" data-tab="0" aria-selected="true">Therapy</button>' +
        '<button type="button" role="tab" data-tab="1" aria-selected="false">Psychiatric care</button>' +
        '<button type="button" role="tab" data-tab="2" aria-selected="false">Consultations</button>' +
      '</div>' +
      '<div class="panel" data-panel="0">' + svcList(C.therapy) + '</div>' +
      '<div class="panel" data-panel="1" hidden>' + svcList(C.psych) + '</div>' +
      '<div class="panel" data-panel="2" hidden>' + svcList(C.consults) + '</div>' +
    '</div>';
  }

  function insuranceNote() {
    return '<div class="ins">' + ic('shield') +
      '<p><strong>Insurance accepted through Headway:</strong> ' + C.insurers.join(', ') + '. Self-pay is always welcome.</p></div>';
  }

  function specialize() {
    return '<ul class="spec">' + C.specialize.map(function (s) { return '<li>' + ic('check') + '<span>' + s + '</span></li>'; }).join('') + '</ul>';
  }

  function conditions() {
    return '<div class="cond">' + C.conditions.map(function (c) {
      return '<div class="cond-i">' + ic(c.i) + '<h4>' + c.n + '</h4><p>' + c.d + '</p></div>';
    }).join('') + '</div><p class="fine">Treatment recommendations are based on individual clinical evaluation.</p>';
  }

  function firstVisit() {
    return '<div class="first">' +
      '<div class="first-col"><h4>' + ic('users') + 'During your first appointment</h4><p>You may discuss:</p><ul>' + C.discuss.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul></div>' +
      '<div class="first-col"><h4>' + ic('check') + 'Please have ready</h4><ul>' + C.bring.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul></div>' +
    '</div>';
  }

  function ivRows(list) {
    return '<div class="iv-list">' + list.map(function (s) {
      return '<div class="iv-row"><div class="iv-txt"><h4>' + esc(s.n) + '</h4><p>' + esc(s.d) + '</p></div>' +
        '<span class="iv-price">' + money(s.p) + '</span>' +
        '<button type="button" class="btn btn-mini" data-book="' + esc(s.n) + '" data-price="' + s.p + '">Book</button></div>';
    }).join('') + '</div>';
  }

  function ivMenu() {
    var t = [['featured', 'Signature drips'], ['wellness', 'Mental wellness'], ['beauty', 'Beauty & anti-aging'], ['shots', 'Vitamin shots']];
    return '<div class="tabs iv-menu" data-tabs>' +
      '<div class="seg" role="tablist" aria-label="IV menu">' + t.map(function (x, i) {
        return '<button type="button" role="tab" data-tab="' + i + '" aria-selected="' + (i === 0) + '">' + x[1] + '</button>';
      }).join('') + '</div>' +
      t.map(function (x, i) { return '<div class="panel" data-panel="' + i + '"' + (i ? ' hidden' : '') + '>' + ivRows(C.iv[x[0]]) + '</div>'; }).join('') +
    '</div>';
  }

  function oilsList() {
    return '<div class="oil-list">' + C.oils.map(function (o) { return '<div class="oil">' + ic('drop') + '<div><h4>' + o.n + '</h4><p>' + esc(o.d) + '</p></div></div>'; }).join('') + '</div>';
  }

  function whyList() {
    return '<div class="why">' + C.why.map(function (w) { return '<div class="why-i">' + ic(w.i) + '<h4>' + w.n + '</h4><p>' + w.d + '</p></div>'; }).join('') + '</div>';
  }

  function contactList() {
    return '<div class="contact">' +
      '<a class="c-i" href="' + C.maps + '" target="_blank" rel="noopener">' + ic('pin') + '<span><b>Visit us</b>' + C.addr1 + '<br>' + C.addr2 + '</span></a>' +
      '<a class="c-i" href="tel:' + C.tel + '">' + ic('phone') + '<span><b>Call us</b>' + C.phone + '</span></a>' +
      '<a class="c-i" href="mailto:' + C.email + '">' + ic('mail') + '<span><b>Email us</b><span class="c-mail">' + C.email + '</span></span></a>' +
      '<div class="c-i">' + ic('clock') + '<span><b>Hours</b>' + C.hours + '</span></div>' +
    '</div>';
  }

  function footer(k) {
    return '<footer class="ft">' +
      '<div class="ft-in">' +
        '<a class="brand" href="#' + k + '-top"><img src="images/logo.png" width="48" height="48" alt="" loading="lazy"><span class="brand-txt"><span class="brand-name">' + C.short + '</span><span class="brand-sub">' + C.sub + '</span></span></a>' +
        '<p class="ft-line">Holistic mental health care in Orange City, FL</p>' +
        '<a class="ft-social" href="' + C.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + ic('facebook') + '</a>' +
      '</div>' +
      '<div class="ft-base"><span>&copy; 2026 ' + C.name + '. All rights reserved.</span>' +
      '<a class="crafted" href="https://finessemedia.pro" target="_blank" rel="noopener">Crafted by Finesse Media</a></div>' +
    '</footer>';
  }

  function curve(cls, flip) {
    return '<svg class="div ' + cls + (flip ? ' flip' : '') + '" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120V58C240 8 480 0 720 34s480 72 720 24v62z"/></svg>';
  }
  function slant(cls) {
    return '<svg class="div ' + cls + '" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 110L1440 0v110z"/></svg>';
  }

  /* gold botanical line art echoing the logo */
  var LOTUS = '<svg class="lotus-art" viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' +
    '<path d="M200 330c-60-30-92-86-92-150 40 10 72 36 92 72 20-36 52-62 92-72 0 64-32 120-92 150z"/>' +
    '<path d="M200 262c-24-44-24-110 0-170 24 60 24 126 0 170z"/>' +
    '<path d="M108 180c-36-6-66 4-90 28 34 38 86 56 140 50"/><path d="M292 180c36-6 66 4 90 28-34 38-86 56-140 50"/>' +
    '<circle cx="200" cy="70" r="10"/><circle cx="160" cy="96" r="6"/><circle cx="240" cy="96" r="6"/>' +
    '<path d="M60 330c60 18 220 18 280 0"/></g></svg>';

  /* ---------- the six looks ---------- */
  var LOOKS = [
    { k: 'l1', name: 'Sage Sanctuary', fonts: 'family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700' },
    { k: 'l2', name: 'Golden Lotus', fonts: 'family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700' },
    { k: 'l3', name: 'Blush Portrait', fonts: 'family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700' },
    { k: 'l4', name: 'Color Block', fonts: 'family=Outfit:wght@400;500;600;700;800' },
    { k: 'l5', name: 'Care Finder', fonts: 'family=Plus+Jakarta+Sans:wght@400;500;600;700;800' },
    { k: 'l6', name: 'Mind Body Spirit', fonts: 'family=Lora:wght@500;600;700&family=Karla:wght@400;500;600;700' }
  ];

  var B = {};

  B.l1 = function (k) {
    return header(k) +
      '<section class="hero" id="' + k + '-hero">' + LOTUS +
        '<div class="hero-in">' +
          '<img class="hero-badge" src="images/logo.png" width="104" height="104" alt="">' +
          '<h1>Your journey to wellness starts here</h1>' +
          '<p class="hero-sub">Compassionate psychiatric care for children, teens, and adults in Orange City, led by ' + C.lead + '.</p>' +
          '<a class="btn btn-pri btn-lg" href="' + C.headway + '" target="_blank" rel="noopener">' + ic('calendar') + '<span>Book your first visit</span></a>' +
          '<p class="hero-alt">Prefer to pay directly? <a href="#' + k + '-services">See self-pay prices</a></p>' +
        '</div>' +
      '</section>' + curve('c-white') +
      '<section class="sec spec-sec"><div class="wrap two">' +
        '<div><h2>Care for the whole person</h2><p class="lede">' + C.mission + '</p>' + insuranceNote() + '</div>' +
        '<div><h3>We specialize in</h3>' + specialize() + '</div>' +
      '</div></section>' +
      '<section class="sec blush" id="' + k + '-services">' + curve('c-blush top', true) + '<div class="wrap">' +
        '<h2>Mental health services</h2><p class="lede">Choose insurance through Headway or self-pay on every visit.</p>' +
        '<div class="menu-cols"><div><h3>Therapy</h3>' + svcList(C.therapy, false) + '</div><div><h3>Psychiatric care</h3>' + svcList(C.psych, false) + '<h3 class="mt">Consultations</h3>' + svcList(C.consults, false) + '</div></div>' +
      '</div></section>' +
      '<section class="sec"><div class="wrap"><h2>Conditions we treat</h2>' + conditions() + '</div></section>' +
      '<section class="sec sage-band"><div class="wrap two">' +
        '<div><h2>Your first visit</h2><p class="lede">Your first visit is focused on understanding your needs, symptoms, health history, and treatment goals. We take the time to listen carefully.</p></div>' +
        firstVisit() +
      '</div></section>' +
      '<section class="sec" id="' + k + '-iv"><div class="wrap"><h2>IV hydration & vitamin therapy</h2><p class="lede">Support for fatigue, stress, and brain fog that works alongside your mental health care.</p>' + ivMenu() + '</div></section>' +
      '<section class="sec blush oils-sec" id="' + k + '-oils"><div class="wrap two">' +
        '<figure class="oils-pic"><img src="images/oils.jpg" alt="doTERRA essential oils collection" loading="lazy" width="908" height="900"></figure>' +
        '<div><h2>Essential oil therapy</h2><p class="lede">Therapeutic-grade doTERRA oils that may support calm, sleep, and emotional balance as part of your wellness plan.</p>' + oilsList() + '</div>' +
      '</div></section>' +
      '<section class="sec about" id="' + k + '-about"><div class="wrap two">' +
        '<figure class="ring"><img src="images/vanessa.jpg" alt="Vanessa Balous, PMHNP-BC" loading="lazy"></figure>' +
        '<div><h2>Meet Vanessa Balous</h2><p>' + C.about1 + '</p><p>' + C.about2 + '</p><blockquote>' + C.quote + '</blockquote>' + whyList() + '</div>' +
      '</div></section>' +
      '<section class="sec sage-band contact-sec" id="' + k + '-contact"><div class="wrap"><h2>Begin your healing journey</h2><p class="lede">We are here to help. Reach out to schedule an appointment or ask a question.</p>' + contactList() + '</div></section>' +
      footer(k);
  };

  B.l2 = function (k) {
    return header(k) +
      '<section class="hero" id="' + k + '-hero">' +
        '<div class="hero-word" aria-hidden="true">Wellness</div>' +
        '<figure class="hero-portrait"><img src="images/vanessa.jpg" alt="Vanessa Balous, PMHNP-BC" width="1151" height="991"></figure>' +
        '<div class="hero-in">' +
          '<h1>Care for the mind, body, and spirit</h1>' +
          '<p class="hero-sub">Psychiatric evaluations, medication management, and therapy in Orange City with ' + C.lead + '.</p>' +
          '<a class="btn btn-pri btn-lg" href="' + C.headway + '" target="_blank" rel="noopener">' + ic('calendar') + '<span>Book a visit</span></a>' +
        '</div>' +
      '</section>' +
      '<section class="sec mv"><div class="wrap mv-in">' +
        '<div class="mv-i">' + ic('lotus') + '<h3>Our mission</h3><p>' + C.mission + '</p></div>' +
        '<div class="mv-i">' + ic('spark') + '<h3>Our vision</h3><p>' + C.vision + '</p></div>' +
      '</div></section>' +
      '<section class="sec" id="' + k + '-services"><div class="wrap">' +
        '<h2>Mental health services</h2><p class="lede">Every visit can be booked with insurance through Headway or as self-pay.</p>' +
        serviceTabs(k) + insuranceNote() +
      '</div></section>' +
      '<section class="sec sage"><div class="wrap two">' +
        '<div><h2>Conditions we treat</h2><p class="lede">Plans are built around you after a careful evaluation.</p>' + specialize() + '</div>' +
        conditions() +
      '</div></section>' +
      '<section class="sec" id="' + k + '-iv"><div class="wrap two iv-two">' +
        '<div class="iv-intro"><h2>IV wellness</h2><p class="lede">Targeted vitamin and amino support for energy, calm, and clarity.</p><img src="images/care.jpg" alt="Essential oil dropper" loading="lazy"></div>' +
        ivMenu() +
      '</div></section>' +
      '<section class="sec blush" id="' + k + '-oils"><div class="wrap">' +
        '<h2>Holistic oils</h2><p class="lede">Education on doTERRA therapeutic-grade essential oils to complement traditional care.</p>' +
        '<div class="two">' + oilsList() + '<figure class="oils-pic"><img src="images/oils.jpg" alt="doTERRA essential oils collection" loading="lazy"></figure></div>' +
      '</div></section>' +
      '<section class="sec about" id="' + k + '-about"><div class="wrap narrow">' +
        ic('lotus', 'big-lotus') + '<blockquote>' + C.quote + '</blockquote><p class="sig">' + C.lead + '<br><span>Founder</span></p>' +
        '<p>' + C.about1 + '</p>' + whyList() +
      '</div></section>' +
      '<section class="sec first-sec"><div class="wrap two"><div><h2>Before your first visit</h2><p class="lede">We want every patient to feel comfortable, informed, and supported from the very first visit.</p></div>' + firstVisit() + '</div></section>' +
      '<section class="sec sage contact-sec" id="' + k + '-contact"><div class="wrap"><h2>Begin your healing journey</h2>' + contactList() + '</div></section>' +
      footer(k);
  };

  B.l3 = function (k) {
    return header(k) +
      '<section class="hero" id="' + k + '-hero">' +
        '<img class="hero-bg" src="images/vanessa.jpg" alt="" width="1151" height="991">' +
        '<div class="hero-in">' +
          '<h1>Feel balanced, supported, and like yourself again</h1>' +
          '<p class="hero-sub">Personalized psychiatric care for every age, led by ' + C.lead + '.</p>' +
          '<a class="btn btn-pri btn-lg" href="' + C.headway + '" target="_blank" rel="noopener">' + ic('calendar') + '<span>Book a visit</span></a>' +
        '</div>' +
      '</section>' +
      '<section class="sec intro"><div class="wrap two"><h2>Compassionate mental health care for children, adolescents, and adults</h2><div><p class="lede">' + C.mission + '</p>' + insuranceNote() + '</div></div></section>' +
      '<section class="sec blush" id="' + k + '-services">' + slant('s-blush top') + '<div class="wrap"><h2>Services and prices</h2>' + serviceTabs(k) + '</div></section>' +
      '<section class="sec steps-sec"><div class="wrap"><h2>How getting started works</h2>' +
        '<ol class="steps">' +
          '<li><h4>Book your visit</h4><p>Use your insurance through Headway, or choose self-pay.</p></li>' +
          '<li><h4>Get ready</h4><p>Have your photo ID, insurance details, and medication list handy.</p></li>' +
          '<li><h4>Talk it through</h4><p>We listen to your symptoms, history, and goals, then build a plan with you.</p></li>' +
        '</ol>' + firstVisit() +
      '</div></section>' +
      '<section class="sec sage"><div class="wrap"><h2>Conditions we treat</h2>' + conditions() + '</div></section>' +
      '<section class="sec" id="' + k + '-iv"><div class="wrap"><h2>IV hydration & vitamin therapy</h2><p class="lede">Enhance your mental wellness journey with IV hydration and vitamin therapy.</p>' + ivMenu() + '</div></section>' +
      '<section class="sec blush" id="' + k + '-oils">' + slant('s-blush top') + '<div class="wrap two"><div><h2>Essential oils for emotional wellness</h2>' + oilsList() + '</div><figure class="oils-pic"><img src="images/oils.jpg" alt="doTERRA essential oils collection" loading="lazy"></figure></div></section>' +
      '<section class="sec about" id="' + k + '-about"><div class="wrap two"><div><h2>Dedicated to your mental wellness</h2><p>' + C.about1 + '</p><p>' + C.about2 + '</p></div>' + whyList() + '</div></section>' +
      '<section class="sec clay contact-sec" id="' + k + '-contact"><div class="wrap"><h2>You do not have to navigate this alone</h2>' + contactList() + '</div></section>' +
      footer(k);
  };

  B.l4 = function (k) {
    return header(k) +
      '<section class="hero" id="' + k + '-hero">' +
        '<span class="blob b1" aria-hidden="true"></span><span class="blob b2" aria-hidden="true"></span><span class="blob b3" aria-hidden="true"></span>' +
        '<div class="hero-in">' +
          '<h1>Feel balanced. Feel supported. Feel empowered.</h1>' +
          '<p class="hero-sub">Mental health care, IV wellness, and holistic support in one Orange City clinic.</p>' +
          '<a class="btn btn-pri btn-lg" href="' + C.headway + '" target="_blank" rel="noopener">' + ic('calendar') + '<span>Book a visit</span></a>' +
        '</div>' +
      '</section>' + curve('c-white') +
      '<section class="sec" id="' + k + '-services"><div class="wrap">' +
        '<h2>Mental health services</h2><p class="lede">Insurance through Headway or self-pay, your choice on every visit.</p>' +
        '<div class="blocks">' +
          '<div class="blk blk-sage"><h3>Therapy</h3>' + svcList(C.therapy) + '</div>' +
          '<div class="blk blk-blush"><h3>Psychiatric care</h3>' + svcList(C.psych) + '<h3 class="mt">Consultations</h3>' + svcList(C.consults) + '</div>' +
        '</div>' + insuranceNote() +
      '</div></section>' +
      '<section class="sec clay-band">' + curve('c-clay top', true) + '<div class="wrap two"><div><h2>We specialize in</h2>' + specialize() + '</div><div><h2>Conditions we treat</h2>' + conditions() + '</div></div></section>' +
      '<section class="sec" id="' + k + '-iv"><div class="wrap"><h2>IV wellness menu</h2>' + ivMenu() + '</div></section>' +
      '<section class="sec sage-band" id="' + k + '-oils"><div class="wrap two"><figure class="oils-pic"><img src="images/oils.jpg" alt="doTERRA essential oils collection" loading="lazy"></figure><div><h2>Holistic oils</h2>' + oilsList() + '</div></div></section>' +
      '<section class="sec" id="' + k + '-about"><div class="wrap two about"><figure class="pill-pic"><img src="images/vanessa.jpg" alt="Vanessa Balous, PMHNP-BC" loading="lazy"></figure><div><h2>Meet Vanessa</h2><p>' + C.about2 + '</p><blockquote>' + C.quote + '</blockquote></div></div>' +
        '<div class="wrap">' + whyList() + firstVisit() + '</div></section>' +
      '<section class="sec blush contact-sec" id="' + k + '-contact"><div class="wrap"><h2>Begin your healing journey</h2>' + contactList() + '</div></section>' +
      footer(k);
  };

  var FINDER = [
    { id: 'anx', label: 'Anxiety or stress', title: 'Anxiety and stress support', svc: [C.psych[0], C.therapy[2]], note: 'Most people start with an initial evaluation, then CBT or supportive therapy.' },
    { id: 'mood', label: 'Low mood', title: 'Depression and mood care', svc: [C.psych[0], C.psych[2]], note: 'We start by listening, then build a plan that may include medication and therapy.' },
    { id: 'adhd', label: 'Focus or ADHD', title: 'ADHD evaluation and treatment', svc: [C.psych[0], C.psych[1]], note: 'An evaluation comes first, followed by medication management if it is right for you.' },
    { id: 'kid', label: 'My child or teen', title: 'Care for children and teens', svc: [C.therapy[0], C.therapy[4]], note: 'Gentle, age-appropriate sessions, with family therapy when the whole home needs support.' },
    { id: 'meds', label: 'Medication refill', title: 'Medication management', svc: [C.psych[1]], note: 'Ongoing refill visits with careful monitoring and adjustments.' },
    { id: 'iv', label: 'IV wellness', title: 'IV wellness drips', svc: [C.iv.featured[1], C.iv.featured[0]], note: 'Vitamin and amino drips that support calm, energy, and clarity.' },
    { id: 'tele', label: 'Visit from home', title: 'TeleHealth therapy', svc: [C.therapy[1]], note: 'The same quality care from the comfort of your home.' }
  ];

  B.l5 = function (k) {
    var chips = FINDER.map(function (f, i) { return '<button type="button" role="radio" aria-checked="' + (i === 0) + '" data-find="' + f.id + '">' + f.label + '</button>'; }).join('');
    return header(k) +
      '<section class="hero" id="' + k + '-hero"><div class="hero-in">' +
        '<h1>What brings you in today?</h1>' +
        '<p class="hero-sub">Pick what fits best and we will show you where to start, with prices and booking.</p>' +
        '<div class="finder" role="radiogroup" aria-label="What brings you in">' + chips + '</div>' +
        '<div class="finder-out" aria-live="polite"></div>' +
      '</div></section>' +
      '<section class="sec trust"><div class="wrap trust-in">' +
        '<div>' + ic('shield') + '<span>Insurance accepted through Headway</span></div>' +
        '<div>' + ic('users') + '<span>Children, teens, and adults</span></div>' +
        '<div>' + ic('video') + '<span>TeleHealth available</span></div>' +
        '<div>' + ic('clock') + '<span>Mon to Fri, 9:00 AM to 5:00 PM</span></div>' +
      '</div></section>' +
      '<section class="sec" id="' + k + '-services"><div class="wrap"><h2>All services and prices</h2>' + serviceTabs(k) + insuranceNote() + '</div></section>' +
      '<section class="sec blush"><div class="wrap two"><div><h2>Your first visit</h2><p class="lede">Your first visit is focused on understanding your needs, symptoms, health history, and treatment goals.</p></div>' + firstVisit() + '</div></section>' +
      '<section class="sec"><div class="wrap"><h2>Conditions we treat</h2>' + conditions() + '</div></section>' +
      '<section class="sec sage" id="' + k + '-iv"><div class="wrap"><h2>IV wellness</h2>' + ivMenu() + '</div></section>' +
      '<section class="sec" id="' + k + '-oils"><div class="wrap two"><div><h2>Holistic oils</h2><p class="lede">Learn how essential oils may support relaxation, sleep, and emotional balance.</p>' + oilsList() + '</div><figure class="oils-pic"><img src="images/oils.jpg" alt="doTERRA essential oils collection" loading="lazy"></figure></div></section>' +
      '<section class="sec blush" id="' + k + '-about"><div class="wrap two about"><figure class="sq-pic"><img src="images/vanessa.jpg" alt="Vanessa Balous, PMHNP-BC" loading="lazy"></figure><div><h2>Meet ' + C.lead + '</h2><p>' + C.about2 + '</p>' + whyList() + '</div></div></section>' +
      '<section class="sec contact-sec" id="' + k + '-contact"><div class="wrap"><h2>Questions? We are here to help.</h2>' + contactList() + '</div></section>' +
      footer(k);
  };

  B.l6 = function (k) {
    return header(k) +
      '<section class="hero" id="' + k + '-hero">' +
        '<img class="hero-bg" src="images/care.jpg" alt="" width="1018" height="1112">' +
        '<div class="hero-in">' +
          '<h1>Whole-person care for mind, body, and spirit</h1>' +
          '<p class="hero-sub">Psychiatry, IV wellness, and holistic support in Orange City with ' + C.lead + '.</p>' +
          '<a class="btn btn-pri btn-lg" href="' + C.headway + '" target="_blank" rel="noopener">' + ic('calendar') + '<span>Book a visit</span></a>' +
        '</div>' +
      '</section>' +
      '<section class="sec pillars" id="' + k + '-services"><div class="wrap">' +
        '<h2>Three paths to feeling well</h2>' +
        '<div class="tabs" data-tabs>' +
          '<div class="pillar-tabs" role="tablist" aria-label="Paths">' +
            '<button type="button" role="tab" data-tab="0" aria-selected="true"><b>Mind</b><span>Mental health</span></button>' +
            '<button type="button" role="tab" data-tab="1" aria-selected="false"><b>Body</b><span>IV wellness</span></button>' +
            '<button type="button" role="tab" data-tab="2" aria-selected="false"><b>Spirit</b><span>Holistic oils</span></button>' +
          '</div>' +
          '<div class="panel" data-panel="0"><div class="two"><div><h3>Therapy</h3>' + svcList(C.therapy, false) + '</div><div><h3>Psychiatric care</h3>' + svcList(C.psych, false) + '<h3 class="mt">Consultations</h3>' + svcList(C.consults, false) + '</div></div>' + insuranceNote() + '</div>' +
          '<div class="panel" data-panel="1" hidden id="' + k + '-iv">' + ivMenu() + '</div>' +
          '<div class="panel" data-panel="2" hidden id="' + k + '-oils"><div class="two"><figure class="oils-pic"><img src="images/oils.jpg" alt="doTERRA essential oils collection" loading="lazy"></figure><div><p class="lede">Integrating therapeutic-grade essential oils to promote calm, resilience, and emotional well-being.</p>' + oilsList() + '</div></div></div>' +
        '</div>' +
      '</div></section>' + slant('s-sage') +
      '<section class="sec sage"><div class="wrap two"><div><h2>Conditions we treat</h2>' + specialize() + '</div>' + conditions() + '</div></section>' +
      '<section class="sec" id="' + k + '-about"><div class="wrap two about"><figure class="tall-pic"><img src="images/vanessa.jpg" alt="Vanessa Balous, PMHNP-BC" loading="lazy"></figure><div><h2>Meet Vanessa Balous</h2><p>' + C.about1 + '</p><p>' + C.about2 + '</p><blockquote>' + C.quote + '</blockquote></div></div></section>' +
      '<section class="sec blush"><div class="wrap">' + whyList() + firstVisit() + '</div></section>' +
      '<section class="sec clay contact-sec" id="' + k + '-contact"><div class="wrap"><h2>Begin your healing journey</h2>' + contactList() + '</div></section>' +
      footer(k);
  };

  /* ---------- picker ---------- */
  var site = document.getElementById('site');
  var tabsEl = document.getElementById('pickerTabs');
  var loadedFonts = {};
  var current = null;

  site.innerHTML = LOOKS.map(function (L) {
    return '<div class="look ' + L.k + '" id="' + L.k + '-top" data-look="' + L.k + '" hidden>' + B[L.k](L.k) + '</div>';
  }).join('');
  tabsEl.innerHTML = LOOKS.map(function (L, i) {
    return '<button type="button" role="tab" data-pick="' + L.k + '" aria-selected="false"><b>' + (i + 1) + '</b> ' + L.name + '</button>';
  }).join('');

  function loadFonts(L) {
    if (loadedFonts[L.k]) return;
    loadedFonts[L.k] = 1;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?' + L.fonts + '&display=swap';
    document.head.appendChild(l);
  }

  function pick(k, scroll) {
    var L = LOOKS.filter(function (x) { return x.k === k; })[0] || LOOKS[0];
    current = L;
    loadFonts(L);
    Array.prototype.forEach.call(site.querySelectorAll('.look'), function (el) { el.hidden = el.getAttribute('data-look') !== L.k; });
    Array.prototype.forEach.call(tabsEl.querySelectorAll('button'), function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-pick') === L.k)); });
    var msg = 'Hi Angel, I want the ' + L.name + ' look for the Deltona Wellness website.';
    document.getElementById('wantWa').href = 'https://wa.me/' + ANGEL + '?text=' + encodeURIComponent(msg);
    document.getElementById('wantSms').href = 'sms:+' + ANGEL + '?&body=' + encodeURIComponent(msg);
    document.getElementById('wantName').textContent = L.name;
    if (history.replaceState) history.replaceState(null, '', '?look=' + (LOOKS.indexOf(L) + 1));
    if (scroll) window.scrollTo(0, 0);
    if (L.k === 'l5') renderFinder(document.querySelector('.l5 .finder [aria-checked="true"]').getAttribute('data-find'));
  }

  tabsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pick]');
    if (b) pick(b.getAttribute('data-pick'), true);
  });

  /* ---------- care finder (look 5) ---------- */
  function renderFinder(id) {
    var f = FINDER.filter(function (x) { return x.id === id; })[0];
    var out = document.querySelector('.l5 .finder-out');
    if (!f || !out) return;
    out.innerHTML = '<h3>' + f.title + '</h3><p>' + f.note + '</p>' + svcList(f.svc);
  }
  site.addEventListener('click', function (e) {
    var t = e.target;
    var fb = t.closest('[data-find]');
    if (fb) {
      Array.prototype.forEach.call(fb.parentNode.children, function (b) { b.setAttribute('aria-checked', String(b === fb)); });
      renderFinder(fb.getAttribute('data-find'));
      return;
    }
    var tab = t.closest('[data-tab]');
    if (tab) {
      var box = tab.closest('[data-tabs]');
      var idx = tab.getAttribute('data-tab');
      Array.prototype.forEach.call(tab.parentNode.querySelectorAll('[data-tab]'), function (b) { b.setAttribute('aria-selected', String(b === tab)); });
      Array.prototype.forEach.call(box.children, function (p) { if (p.hasAttribute('data-panel')) p.hidden = p.getAttribute('data-panel') !== idx; });
      return;
    }
    var mb = t.closest('[data-menu]');
    if (mb) {
      var sheet = mb.parentNode.querySelector('.menu-sheet');
      var open = sheet.hidden;
      sheet.hidden = !open;
      mb.setAttribute('aria-expanded', String(open));
      mb.innerHTML = ic(open ? 'close' : 'menu');
      return;
    }
    var link = t.closest('.menu-sheet a');
    if (link) {
      var s = link.closest('.menu-sheet'); s.hidden = true;
      var m = s.parentNode.querySelector('[data-menu]'); m.setAttribute('aria-expanded', 'false'); m.innerHTML = ic('menu');
    }
    var bk = t.closest('[data-book]');
    if (bk) openBook(bk.getAttribute('data-book'), bk.getAttribute('data-price'));
  });

  /* anchor links inside a look: open the right tab first when the target sits in a hidden panel */
  site.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    var panel = target.closest('[data-panel]') || (target.hasAttribute('data-panel') ? target : null);
    if (panel && panel.hidden) {
      var box = panel.closest('[data-tabs]');
      var btn = box.querySelector('[data-tab="' + panel.getAttribute('data-panel') + '"]');
      if (btn) btn.click();
    }
    e.preventDefault();
    var y = target.getBoundingClientRect().top + window.pageYOffset - document.getElementById('picker').offsetHeight - 8;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  });

  /* ---------- self-pay booking dialog ---------- */
  var dlg = document.getElementById('book');
  function openBook(name, price) {
    var L = current ? current.k : 'l1';
    dlg.className = 'book ' + L;
    document.getElementById('bookTitle').textContent = name;
    document.getElementById('bookPrice').textContent = '$' + price + ' self-pay';
    var subj = encodeURIComponent('Appointment request: ' + name);
    var body = encodeURIComponent('Hi, I would like to book ' + name + ' (self-pay). My preferred days and times are: ');
    document.getElementById('bookMail').href = 'mailto:' + C.email + '?subject=' + subj + '&body=' + body;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  document.getElementById('bookTel').href = 'tel:' + C.tel;
  document.getElementById('bookTel').querySelector('span').textContent = 'Call ' + C.phone;
  document.getElementById('bookIns').href = C.headway;
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close ? dlg.close() : dlg.removeAttribute('open');
  });

  /* start */
  var n = parseInt((location.search.match(/look=(\d)/) || [])[1], 10);
  pick(LOOKS[(n >= 1 && n <= 6) ? n - 1 : 0].k, false);
})();
