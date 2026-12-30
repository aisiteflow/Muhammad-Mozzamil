/* ============================================================================
   MUHAMMAD MOZZAMIL — CLEAN, MOBILE-FRIENDLY ARCHITECTURE PORTFOLIO APP
   True 2-finger pinch zoom · Swipe pages · 1-finger pan · Slide Show
   ============================================================================ */

const STUDENT = { name: "Muhammad Mozzamil", roll: "36", reg: "24ABARC1038" };

const PROJECTS = [
  {
    id: "studio",
    num: "01",
    name: "Studio",
    sub: "The Timeless Studio",
    sem: "2nd Final",
    place: "Case Study: Louvre Abu Dhabi",
    desc: "A creative studio inspired by the Louvre Abu Dhabi — focusing on natural light, simple geometry, models, and clean floor plans.",
    hero: "assets/img/01-studio-hero.webp",
    single: true,
    pages: [
      { label: "Full Sheet", thumb: "assets/sheets/thumbs/studio-p1.webp", src: "assets/sheets/studio-p1.webp" },
    ],
  },
  {
    id: "residential",
    num: "02",
    name: "Residential",
    sub: "Couples House",
    sem: "3rd Mid",
    place: "5 Pages · Complete Study",
    desc: "A comfortable home designed for a couple with room standards, site study, house examples, floor plans, elevations, and sections.",
    hero: "assets/img/02-residential-hero.webp",
    isRes: true,
    pages: [
      { label: "Page 1 · Intro", thumb: "assets/sheets/thumbs/res-p1.webp", src: "assets/sheets/res-p1.webp" },
      { label: "Page 2 · Site", thumb: "assets/sheets/thumbs/res-p2.webp", src: "assets/sheets/res-p2.webp" },
      { label: "Page 3 · Local Study", thumb: "assets/sheets/thumbs/res-p3.webp", src: "assets/sheets/res-p3.webp" },
      { label: "Page 4 · Case Studies", thumb: "assets/sheets/thumbs/res-p4.webp", src: "assets/sheets/res-p4.webp" },
      { label: "Page 5 · Drawings", thumb: "assets/sheets/thumbs/res-p5.webp", src: "assets/sheets/res-p5.webp" },
    ],
  },
  {
    id: "mosque",
    num: "03",
    name: "Mosque",
    sub: "Community Mosque",
    sem: "4th Mid",
    place: "Mandian, Abbottabad · 10,041 sq ft",
    desc: "A peaceful modern mosque in Abbottabad designed for natural daylight, fresh air, easy movement, and calm prayer spaces.",
    hero: "assets/img/03-mosque-hero.webp",
    pages: [
      { label: "Page 1 · Intro", thumb: "assets/sheets/thumbs/mosque-p1.webp", src: "assets/sheets/mosque-p1.webp" },
      { label: "Page 2 · Standards", thumb: "assets/sheets/thumbs/mosque-p2.webp", src: "assets/sheets/mosque-p2.webp" },
      { label: "Page 3 · Case Studies", thumb: "assets/sheets/thumbs/mosque-p3.webp", src: "assets/sheets/mosque-p3.webp" },
      { label: "Page 4 · Site", thumb: "assets/sheets/thumbs/mosque-p4.webp", src: "assets/sheets/mosque-p4.webp" },
      { label: "Page 5 · Drawings", thumb: "assets/sheets/thumbs/mosque-p5.webp", src: "assets/sheets/mosque-p5.webp" },
    ],
  },
  {
    id: "cafe",
    num: "04",
    name: "Cafe",
    sub: "Hillside Cafe",
    sem: "4th Final",
    place: "Mandian, Abbottabad · 8,840 sq ft",
    desc: "A cozy cafe designed for up to 200 guests at a time, combining warm indoor seating, outdoor lawn space, and mountain views.",
    hero: "assets/img/04-cafe-hero.webp",
    pages: [
      { label: "Page 1 · Intro", thumb: "assets/sheets/thumbs/cafe-p1.webp", src: "assets/sheets/cafe-p1.webp" },
      { label: "Page 2 · Standards", thumb: "assets/sheets/thumbs/cafe-p2.webp", src: "assets/sheets/cafe-p2.webp" },
      { label: "Page 3 · Users", thumb: "assets/sheets/thumbs/cafe-p3.webp", src: "assets/sheets/cafe-p3.webp" },
      { label: "Page 4 · Site", thumb: "assets/sheets/thumbs/cafe-p4.webp", src: "assets/sheets/cafe-p4.webp" },
      { label: "Page 5 · Drawings", thumb: "assets/sheets/thumbs/cafe-p5.webp", src: "assets/sheets/cafe-p5.webp" },
    ],
  },
  {
    id: "school",
    num: "05",
    name: "School",
    sub: "Kalam School",
    sem: "5th Mid",
    place: "Kalam, Swat · 54,000 sq ft",
    desc: "A bright, warm school designed for Kalam's cold mountain weather using sunlight, insulation, sloping roofs, and safe play spaces.",
    hero: "assets/img/05-school-hero.webp",
    pages: [
      { label: "Page 1 · Intro", thumb: "assets/sheets/thumbs/school-p1.webp", src: "assets/sheets/school-p1.webp" },
      { label: "Page 2 · Strategies", thumb: "assets/sheets/thumbs/school-p2.webp", src: "assets/sheets/school-p2.webp" },
      { label: "Page 3 · Case Studies", thumb: "assets/sheets/thumbs/school-p3.webp", src: "assets/sheets/school-p3.webp" },
      { label: "Page 4 · Site", thumb: "assets/sheets/thumbs/school-p4.webp", src: "assets/sheets/school-p4.webp" },
      { label: "Page 5 · Drawings", thumb: "assets/sheets/thumbs/school-p5.webp", src: "assets/sheets/school-p5.webp" },
    ],
  },
  {
    id: "resort",
    num: "06",
    name: "Resort",
    sub: "Lakeside Resort",
    sem: "5th Final",
    place: "Khanpur Dam · 193,321 sq ft",
    desc: "A relaxing lakefront resort beside Khanpur Dam with family and single villas, a pool, cafe, event hall, spa, and scenic views.",
    hero: "assets/img/06-resort-hero.webp",
    pages: [
      { label: "Page 1 · Intro", thumb: "assets/sheets/thumbs/resort-p1.webp", src: "assets/sheets/resort-p1.webp" },
      { label: "Page 2 · Austria Study", thumb: "assets/sheets/thumbs/resort-p2.webp", src: "assets/sheets/resort-p2.webp" },
      { label: "Page 3 · Turkey Study", thumb: "assets/sheets/thumbs/resort-p3.webp", src: "assets/sheets/resort-p3.webp" },
      { label: "Page 4 · Site", thumb: "assets/sheets/thumbs/resort-p4.webp", src: "assets/sheets/resort-p4.webp" },
      { label: "Page 5 · Master Plan", thumb: "assets/sheets/thumbs/resort-p5.webp", src: "assets/sheets/resort-p5.webp" },
    ],
  },
];

// All 26 pages in order
const ALL = [];
PROJECTS.forEach((p, pi) => p.pages.forEach((pg, gi) => ALL.push({ pi, gi, p, pg })));

// Render Simple 3x2 Grid
document.getElementById("grid").innerHTML = PROJECTS.map((p, i) => `
  <a class="card reveal" href="#proj-${p.id}" style="transition-delay:${i * 45}ms">
    <div class="card__img">
      <img src="${p.hero}" alt="${p.name}" loading="lazy" decoding="async" />
      <div class="card__badges">
        <span class="badge-num">${p.num}</span>
        <span class="badge-sem">${p.sem}</span>
      </div>
    </div>
    <div class="card__body">
      <div>
        <div class="card__title">${p.name}</div>
        <div class="card__sub">${p.sub}</div>
      </div>
      <span style="color:var(--teal);font-weight:800;font-size:18px;">→</span>
    </div>
  </a>`).join("");

// Render Clean Project Sections
const rots = [-2.2, -1.1, 0, 1.1, 2.2];
document.getElementById("projectsList").innerHTML = PROJECTS.map((p, pi) => `
  <article class="proj reveal" id="proj-${p.id}">
    <div class="proj__top">
      <div class="proj__left">
        <div class="proj__tags">
          <span class="badge-num">${p.num}</span>
          <span class="badge-sem">${p.sem}</span>
        </div>
        <h3 class="proj__title">${p.name}</h3>
      </div>
      <div class="proj__place">${p.place}</div>
    </div>

    ${p.single
      ? `<div class="spread spread--single">
          <div class="page" data-open="${pi}:0" style="--r:0deg;--d:0ms">
            <div class="page__img"><img src="${p.pages[0].src}" alt="${p.name}" loading="lazy" decoding="async" /><span class="page__num">1 / 1</span></div>
            <div class="page__label">${p.pages[0].label}</div>
          </div>
          <div>
            <p class="proj__desc">${p.desc}</p>
            <div class="proj__actions">
              <button class="btn btn--solid btn--sm" type="button" data-open="${pi}:0">Tap to Zoom</button>
              <button class="btn btn--soft btn--sm" type="button" data-slide="${pi}">▶ Play Slides</button>
            </div>
          </div>
        </div>`
      : `<p class="proj__desc">${p.desc}</p>
        <div class="spread">
          ${p.pages.map((pg, gi) => `
            <div class="page" data-open="${pi}:${gi}" style="--r:${rots[gi]}deg;--d:${gi * 65}ms">
              <div class="page__img ${p.isRes ? "page__img--res" : ""}">
                <img src="${pg.thumb}" alt="${p.name} ${pg.label}" loading="lazy" decoding="async" />
                <span class="page__num">${gi + 1} / ${p.pages.length}</span>
              </div>
              <div class="page__label">${pg.label}</div>
            </div>`).join("")}
        </div>
        <div class="proj__foot">
          <span style="font-size:12.5px;color:var(--muted);">Tap any page · Pinch to zoom on phone</span>
          <div class="proj__actions">
            <button class="btn btn--solid btn--sm" type="button" data-open="${pi}:0">Open Pages</button>
            <button class="btn btn--soft btn--sm" type="button" data-slide="${pi}">▶ Play Slides</button>
          </div>
        </div>`}
  </article>`).join("");

// Scroll bar + Reveal animations
const progress = document.getElementById("progressBar");
const topbar = document.getElementById("topbar");
window.addEventListener("scroll", () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = h > 0 ? `${(window.scrollY / h) * 100}%` : "0%";
  topbar.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

// ============================================================================
// FULL-PAGE VIEWER: TRUE 2-FINGER PINCH ZOOM, 1-FINGER PAN, SWIPE & DOUBLE-TAP
// ============================================================================
const v = {
  el: document.getElementById("viewer"),
  num: document.getElementById("vNum"),
  title: document.getElementById("vTitle"),
  tabs: document.getElementById("vTabs"),
  stage: document.getElementById("vStage"),
  img: document.getElementById("vImg"),
  cap: document.getElementById("vCap"),
  reset: document.getElementById("vReset"),
  pi: 0, gi: 0,
  scale: 1, tx: 0, ty: 0,
  // Multi-touch pointer tracking
  ptrs: new Map(),
  pinchStartDist: 0,
  pinchStartScale: 1,
  pinchStartMid: { x: 0, y: 0 },
  pinchStartT: { x: 0, y: 0 },
  dragStart: { x: 0, y: 0 },
  dragStartT: { x: 0, y: 0 },
  swipeStartX: null,
  lastTap: 0,
};

const MIN_SCALE = 1;
const MAX_SCALE = 5;

function clampPan() {
  if (v.scale <= 1.02) { v.tx = 0; v.ty = 0; return; }
  const rect = v.stage.getBoundingClientRect();
  const maxX = rect.width * (v.scale - 0.5) * 0.65;
  const maxY = rect.height * (v.scale - 0.5) * 0.65;
  v.tx = Math.max(-maxX, Math.min(maxX, v.tx));
  v.ty = Math.max(-maxY, Math.min(maxY, v.ty));
}

function applyV(smooth = false) {
  v.img.style.transition = smooth ? "transform 0.18s ease-out" : "none";
  clampPan();
  v.img.style.transform = `translate3d(${v.tx}px, ${v.ty}px, 0) scale(${v.scale})`;
  v.reset.textContent = `${Math.round(v.scale * 100)}%`;
}

function resetV(smooth = true) { v.scale = 1; v.tx = 0; v.ty = 0; applyV(smooth); }

function renderV() {
  const p = PROJECTS[v.pi], pg = p.pages[v.gi];
  v.num.textContent = p.num;
  v.title.textContent = `${p.name} (${p.sem})`;
  v.img.src = pg.src; v.img.alt = `${p.name} ${pg.label}`;
  v.cap.textContent = `${p.name} · ${pg.label}`;
  v.tabs.innerHTML = p.pages.map((_, i) => `<button class="mbtn ${i === v.gi ? "active" : ""}" type="button" data-vt="${i}">${i + 1}</button>`).join("");
  resetV(false);
}

function openV(pi, gi = 0) {
  v.pi = pi; v.gi = gi; v.ptrs.clear();
  renderV();
  v.el.classList.add("open");
  document.body.classList.add("modal-open");
}

function closeV() {
  v.ptrs.clear();
  v.el.classList.remove("open");
  if (!deck.el.classList.contains("open")) document.body.classList.remove("modal-open");
}

function stepV(dir) {
  const cur = ALL.findIndex((x) => x.pi === v.pi && x.gi === v.gi);
  const nxt = ALL[(cur + dir + ALL.length) % ALL.length];
  v.pi = nxt.pi; v.gi = nxt.gi;
  renderV();
}

function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function mid(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }

v.tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-vt]"); if (b) { v.gi = Number(b.dataset.vt); renderV(); } });
document.getElementById("vPrev").addEventListener("click", (e) => { e.stopPropagation(); stepV(-1); });
document.getElementById("vNext").addEventListener("click", (e) => { e.stopPropagation(); stepV(1); });
document.getElementById("vPrevMob").addEventListener("click", () => stepV(-1));
document.getElementById("vNextMob").addEventListener("click", () => stepV(1));
document.getElementById("vClose").addEventListener("click", closeV);
document.getElementById("vIn").addEventListener("click", () => { v.scale = Math.min(MAX_SCALE, +(v.scale + 0.5).toFixed(2)); applyV(true); });
document.getElementById("vOut").addEventListener("click", () => { v.scale = Math.max(MIN_SCALE, +(v.scale - 0.5).toFixed(2)); applyV(true); });
v.reset.addEventListener("click", () => resetV(true));

// Desktop mouse wheel zoom
v.stage.addEventListener("wheel", (e) => {
  e.preventDefault();
  v.scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, +(v.scale + (e.deltaY < 0 ? 0.3 : -0.3)).toFixed(2)));
  applyV(true);
}, { passive: false });

// Multi-touch Pointer Events (2-finger pinch + 1-finger pan + swipe + double-tap)
v.stage.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  v.stage.setPointerCapture(e.pointerId);
  v.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (v.ptrs.size === 1) {
    // Double-tap zoom detection
    const now = Date.now();
    if (now - v.lastTap < 280) {
      if (v.scale > 1.15) resetV(true);
      else { v.scale = 2.6; applyV(true); }
      v.lastTap = 0;
    } else {
      v.lastTap = now;
    }
    v.dragStart = { x: e.clientX, y: e.clientY };
    v.dragStartT = { x: v.tx, y: v.ty };
    v.swipeStartX = v.scale <= 1.05 ? e.clientX : null;
    v.stage.classList.add("drag");
  } else if (v.ptrs.size === 2) {
    const [a, b] = [...v.ptrs.values()];
    v.pinchStartDist = Math.max(10, dist(a, b));
    v.pinchStartScale = v.scale;
    v.pinchStartMid = mid(a, b);
    v.pinchStartT = { x: v.tx, y: v.ty };
    v.swipeStartX = null;
  }
});

v.stage.addEventListener("pointermove", (e) => {
  if (!v.ptrs.has(e.pointerId)) return;
  v.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (v.ptrs.size === 2) {
    const [a, b] = [...v.ptrs.values()];
    const curDist = dist(a, b);
    const curMid = mid(a, b);
    v.scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, v.pinchStartScale * (curDist / v.pinchStartDist)));
    v.tx = v.pinchStartT.x + (curMid.x - v.pinchStartMid.x);
    v.ty = v.pinchStartT.y + (curMid.y - v.pinchStartMid.y);
    applyV(false);
  } else if (v.ptrs.size === 1 && v.scale > 1.02) {
    v.tx = v.dragStartT.x + (e.clientX - v.dragStart.x);
    v.ty = v.dragStartT.y + (e.clientY - v.dragStart.y);
    applyV(false);
  }
});

function endPointer(e) {
  if (!v.ptrs.has(e.pointerId)) return;
  // Detect quick horizontal swipe when unzoomed
  if (v.ptrs.size === 1 && v.swipeStartX !== null && v.scale <= 1.05) {
    const dx = e.clientX - v.swipeStartX;
    if (Math.abs(dx) > 65) stepV(dx < 0 ? 1 : -1);
  }
  v.ptrs.delete(e.pointerId);
  if (v.ptrs.size === 1) {
    const [rem] = [...v.ptrs.values()];
    v.dragStart = { x: rem.x, y: rem.y };
    v.dragStartT = { x: v.tx, y: v.ty };
  }
  if (v.ptrs.size === 0) {
    v.swipeStartX = null;
    v.stage.classList.remove("drag");
    applyV(true);
  }
}
v.stage.addEventListener("pointerup", endPointer);
v.stage.addEventListener("pointercancel", endPointer);

// ============================================================================
// SLIDE SHOW (Cover + 26 pages + Thank You)
// ============================================================================
const SLIDES = [
  {
    label: "Cover",
    html: () => `
      <div class="ds-cover">
        <div>
          <span class="badge-sem">Architecture Portfolio</span>
          <div class="ds-cover__big">Portfolio</div>
          <div style="font-family:var(--font-serif);font-style:italic;font-size:21px;color:var(--teal);">Hi, I am</div>
          <div style="font-family:var(--font-display);font-size:clamp(26px,3.6vw,44px);font-weight:700;text-transform:uppercase;margin-bottom:10px;">${STUDENT.name}</div>
          <p style="font-size:13.5px;color:var(--muted);margin-bottom:14px;max-width:420px;">Architecture student designing calm, practical, and climate-friendly homes, mosques, cafes, schools, and resorts.</p>
          <div class="info-pill-row">
            <div><div class="info-pill__label">Roll No.</div><div class="info-pill__val">${STUDENT.roll}</div></div>
            <div><div class="info-pill__label">Reg No.</div><div class="info-pill__val">${STUDENT.reg}</div></div>
          </div>
        </div>
        <div class="ds-cover__pic"><img src="assets/img/portrait.webp" alt="${STUDENT.name}" /></div>
      </div>`,
  },
  ...ALL.map(({ pi, gi, p, pg }) => ({
    label: `${p.name} · ${pg.label}`,
    html: () => `
      <div class="ds-page">
        <div class="ds-page__box" data-open="${pi}:${gi}"><img src="${pg.src}" alt="${p.name} ${pg.label}" /></div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;"><span class="badge-num">${p.num}</span><span class="badge-sem">${p.sem}</span></div>
          <h2 style="font-family:var(--font-display);font-size:clamp(26px,3.4vw,42px);line-height:0.98;text-transform:uppercase;color:var(--teal-deep);">${p.name}</h2>
          <div style="font-weight:700;color:var(--teal);">${pg.label}</div>
          <p style="font-size:13.5px;color:var(--muted);">${p.desc}</p>
          <button class="btn btn--solid btn--sm" type="button" data-open="${pi}:${gi}" style="align-self:flex-start;">Zoom Page</button>
        </div>
      </div>`,
  })),
  {
    label: "Thank You",
    html: () => `
      <div class="ds-cover">
        <div>
          <span class="badge-sem">Thank You</span>
          <div class="ds-cover__big" style="font-size:clamp(38px,6vw,74px);">Thank You</div>
          <p style="font-size:15px;color:var(--muted);margin-bottom:16px;">Architecture Portfolio by ${STUDENT.name}.</p>
          <div class="info-pill-row">
            <div><div class="info-pill__label">Roll No.</div><div class="info-pill__val">${STUDENT.roll}</div></div>
            <div><div class="info-pill__label">Reg No.</div><div class="info-pill__val">${STUDENT.reg}</div></div>
          </div>
        </div>
        <div class="ds-cover__pic"><img src="assets/img/portrait.webp" alt="${STUDENT.name}" /></div>
      </div>`,
  },
];

const deck = {
  el: document.getElementById("deck"),
  slide: document.getElementById("deckSlide"),
  count: document.getElementById("deckCount"),
  title: document.getElementById("deckTitle"),
  fill: document.getElementById("deckFill"),
  auto: document.getElementById("autoBtn"),
  wipe: document.getElementById("wipe"),
  idx: 0, timer: null, busy: false,
};

function goSlide(i, useWipe = true) {
  const n = (i + SLIDES.length) % SLIDES.length;
  const swap = () => {
    deck.idx = n;
    deck.count.textContent = `${String(n + 1).padStart(2, "0")} / ${SLIDES.length}`;
    deck.title.textContent = SLIDES[n].label;
    deck.fill.style.width = `${((n + 1) / SLIDES.length) * 100}%`;
    deck.slide.classList.remove("enter");
    deck.slide.innerHTML = SLIDES[n].html();
    void deck.slide.offsetWidth;
    deck.slide.classList.add("enter");
  };
  if (!useWipe) { swap(); return; }
  if (deck.busy) return;
  deck.busy = true;
  deck.wipe.classList.remove("go"); void deck.wipe.offsetWidth; deck.wipe.classList.add("go");
  setTimeout(swap, 240);
  setTimeout(() => { deck.wipe.classList.remove("go"); deck.busy = false; }, 580);
}

function openDeck(start = 0) { deck.el.classList.add("open"); document.body.classList.add("deck-open"); goSlide(start, false); }
function stopAuto() { if (deck.timer) { clearInterval(deck.timer); deck.timer = null; } deck.auto.classList.remove("active"); deck.auto.textContent = "Auto Play"; }
function closeDeck() { stopAuto(); deck.el.classList.remove("open"); if (!v.el.classList.contains("open")) document.body.classList.remove("modal-open"); }

["playBtn", "playBtnHero", "playBtnEnd"].forEach((id) => document.getElementById(id).addEventListener("click", () => openDeck(0)));
document.getElementById("deckClose").addEventListener("click", closeDeck);
document.getElementById("deckPrev").addEventListener("click", () => goSlide(deck.idx - 1));
document.getElementById("deckNext").addEventListener("click", () => goSlide(deck.idx + 1));
deck.auto.addEventListener("click", () => {
  if (deck.timer) { stopAuto(); return; }
  deck.auto.classList.add("active"); deck.auto.textContent = "❚❚ Pause";
  deck.timer = setInterval(() => goSlide(deck.idx + 1), 3800);
});

// Delegated clicks & keyboard
document.body.addEventListener("click", (e) => {
  const o = e.target.closest("[data-open]");
  if (o) { const [pi, gi] = o.dataset.open.split(":").map(Number); openV(pi, gi); return; }
  const s = e.target.closest("[data-slide]");
  if (s) {
    const pi = Number(s.dataset.slide);
    const first = ALL.findIndex((x) => x.pi === pi);
    openDeck(first + 1);
  }
});

document.addEventListener("keydown", (e) => {
  if (v.el.classList.contains("open")) {
    if (e.key === "Escape") closeV();
    if (e.key === "ArrowRight") stepV(1);
    if (e.key === "ArrowLeft") stepV(-1);
    return;
  }
  if (deck.el.classList.contains("open")) {
    if (e.key === "Escape") closeDeck();
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); goSlide(deck.idx + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goSlide(deck.idx - 1); }
  }
});
