/* ============================================================================
   MUHAMMAD MOZZAMIL — CLEAN MINIMALIST ARCHITECTURE PORTFOLIO APP
   Simple, warm, fast, easy for everyone to use.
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
    desc: "A creative studio project inspired by the Louvre Abu Dhabi — focusing on natural light, simple geometry, models, and clean floor plans.",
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

// Flat list of all 26 pages
const ALL = [];
PROJECTS.forEach((p, pi) => p.pages.forEach((pg, gi) => ALL.push({ pi, gi, p, pg })));

// Render Simple 3x2 Grid
document.getElementById("grid").innerHTML = PROJECTS.map((p, i) => `
  <a class="card reveal" href="#proj-${p.id}" style="transition-delay:${i * 50}ms">
    <div class="card__img">
      <img src="${p.hero}" alt="${p.name}" loading="lazy" />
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
      <span style="color:var(--teal);font-weight:800;">→</span>
    </div>
  </a>`).join("");

// Render Clean Project Sections
const rots = [-2.5, -1.2, 0, 1.2, 2.5];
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
            <div class="page__img"><img src="${p.pages[0].src}" alt="${p.name}" loading="lazy" /><span class="page__num">1 / 1</span></div>
            <div class="page__label">${p.pages[0].label}</div>
          </div>
          <div>
            <p class="proj__desc">${p.desc}</p>
            <div class="proj__actions">
              <button class="btn btn--solid btn--sm" type="button" data-open="${pi}:0">View Full Page</button>
              <button class="btn btn--soft btn--sm" type="button" data-slide="${pi}">▶ Play Slides</button>
            </div>
          </div>
        </div>`
      : `<p class="proj__desc">${p.desc}</p>
        <div class="spread">
          ${p.pages.map((pg, gi) => `
            <div class="page" data-open="${pi}:${gi}" style="--r:${rots[gi]}deg;--d:${gi * 70}ms">
              <div class="page__img ${p.isRes ? "page__img--res" : ""}">
                <img src="${pg.thumb}" alt="${p.name} ${pg.label}" loading="lazy" />
                <span class="page__num">${gi + 1} / ${p.pages.length}</span>
              </div>
              <div class="page__label">${pg.label}</div>
            </div>`).join("")}
        </div>
        <div class="proj__foot">
          <span style="font-size:12.5px;color:var(--muted);">Tap any page to open &amp; zoom</span>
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
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

// Full-Page Zoom Viewer
const v = {
  el: document.getElementById("viewer"),
  num: document.getElementById("vNum"),
  title: document.getElementById("vTitle"),
  tabs: document.getElementById("vTabs"),
  stage: document.getElementById("vStage"),
  img: document.getElementById("vImg"),
  cap: document.getElementById("vCap"),
  reset: document.getElementById("vReset"),
  pi: 0, gi: 0, scale: 1, tx: 0, ty: 0, drag: false, dx: 0, dy: 0,
};

function applyV() { v.img.style.transform = `translate(${v.tx}px,${v.ty}px) scale(${v.scale})`; v.reset.textContent = `${Math.round(v.scale * 100)}%`; }
function resetV() { v.scale = 1; v.tx = 0; v.ty = 0; applyV(); }

function renderV() {
  const p = PROJECTS[v.pi], pg = p.pages[v.gi];
  v.num.textContent = p.num;
  v.title.textContent = `${p.name} (${p.sem})`;
  v.img.src = pg.src; v.img.alt = pg.label;
  v.cap.textContent = `${p.name} — ${pg.label}`;
  v.tabs.innerHTML = p.pages.map((_, i) => `<button class="mbtn ${i === v.gi ? "active" : ""}" type="button" data-vt="${i}">${i + 1}</button>`).join("");
  resetV();
}

function openV(pi, gi = 0) { v.pi = pi; v.gi = gi; renderV(); v.el.classList.add("open"); document.body.classList.add("modal-open"); }
function closeV() { v.el.classList.remove("open"); if (!deck.el.classList.contains("open")) document.body.classList.remove("modal-open"); }
function stepV(dir) {
  const cur = ALL.findIndex((x) => x.pi === v.pi && x.gi === v.gi);
  const nxt = ALL[(cur + dir + ALL.length) % ALL.length];
  v.pi = nxt.pi; v.gi = nxt.gi; renderV();
}

v.tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-vt]"); if (b) { v.gi = Number(b.dataset.vt); renderV(); } });
document.getElementById("vPrev").addEventListener("click", (e) => { e.stopPropagation(); stepV(-1); });
document.getElementById("vNext").addEventListener("click", (e) => { e.stopPropagation(); stepV(1); });
document.getElementById("vClose").addEventListener("click", closeV);
document.getElementById("vIn").addEventListener("click", () => { v.scale = Math.min(4.5, +(v.scale + 0.4).toFixed(2)); applyV(); });
document.getElementById("vOut").addEventListener("click", () => { v.scale = Math.max(0.8, +(v.scale - 0.4).toFixed(2)); if (v.scale <= 1) { v.tx = 0; v.ty = 0; } applyV(); });
v.reset.addEventListener("click", resetV);
v.stage.addEventListener("wheel", (e) => {
  e.preventDefault();
  v.scale = Math.min(4.5, Math.max(0.8, +(v.scale + (e.deltaY < 0 ? 0.25 : -0.25)).toFixed(2)));
  if (v.scale <= 1) { v.tx = 0; v.ty = 0; }
  applyV();
}, { passive: false });
v.stage.addEventListener("dblclick", (e) => { if (e.target.closest("button")) return; if (v.scale > 1.1) resetV(); else { v.scale = 2.3; applyV(); } });
v.stage.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  if (e.target === v.stage) { closeV(); return; }
  v.drag = true; v.dx = e.clientX - v.tx; v.dy = e.clientY - v.ty; v.stage.classList.add("drag");
});
window.addEventListener("pointermove", (e) => { if (!v.drag) return; v.tx = e.clientX - v.dx; v.ty = e.clientY - v.dy; applyV(); });
window.addEventListener("pointerup", () => { v.drag = false; v.stage.classList.remove("drag"); });

// Simple Slide Show (Cover + all 26 pages + Thank You)
const SLIDES = [
  {
    label: "Cover",
    html: () => `
      <div class="ds-cover">
        <div>
          <span class="badge-sem">Architecture Portfolio</span>
          <div class="ds-cover__big">Portfolio</div>
          <div style="font-family:var(--font-serif);font-style:italic;font-size:21px;color:var(--teal);">Hi, I am</div>
          <div style="font-family:var(--font-display);font-size:clamp(28px,3.6vw,44px);font-weight:700;text-transform:uppercase;margin-bottom:14px;">${STUDENT.name}</div>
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
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;"><span class="badge-num">${p.num}</span><span class="badge-sem">${p.sem}</span></div>
          <h2 style="font-family:var(--font-display);font-size:clamp(28px,3.6vw,44px);line-height:0.98;text-transform:uppercase;color:var(--teal-deep);">${p.name}</h2>
          <div style="font-weight:700;color:var(--teal);">${pg.label}</div>
          <p style="font-size:14px;color:var(--muted);">${p.desc}</p>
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
          <div class="ds-cover__big" style="font-size:clamp(40px,6vw,78px);">Thank You</div>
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
