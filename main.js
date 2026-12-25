/* =========================================================
   Daksh Gupta — portfolio scripts
   No libraries. Everything you normally edit is in the
   "YOUR CONTENT" section right below.
   ========================================================= */

/* ===================== YOUR CONTENT ===================== */

/* Links used in the footer and around the site.
   Leave a value as "" to hide that link. */
const LINKS = {
  email:    "dakshg2610@gmail.com",
  scholar:  "",   // e.g. "https://scholar.google.com/citations?user=XXXX"
  linkedin: "",   // e.g. "https://www.linkedin.com/in/your-name"
  github:   "",   // e.g. "https://github.com/your-username"
  youtube:  "",   // e.g. "https://www.youtube.com/@your-channel"
  cv:       "media/CV.pdf"  // your CV PDF at this path
};

/* Music videos. To add one, copy a line and paste the YouTube ID
   (the part after "watch?v=" or after "youtu.be/").
   kind: "cover" or "original". Newest first. */
const VIDEOS = [
  // { id: "dQw4w9WgXcQ", title: "Song name", kind: "cover", note: "Keyboard cover · 2026" },
];

/* Publications. tag: "cooling" or "turbulence" (used by the filter buttons). */
const PUBLICATIONS = [
  { year: 2027, tag: "cooling", status: "Accepted",
    title: "Effect of Impingement Spacing and Sweeping-Jet Hole Arrangement on Leading-Edge Cooling of a Turbine Nozzle Vane",
    authors: "<b>D. Gupta</b>, C. S. Mistry", venue: "ASME Turbo Expo 2027, Calgary, Canada", link: "" },
  { year: 2026, tag: "cooling", status: "",
    title: "Design of a Novel Blade Passage for Aero-Thermal Investigations of a High-Pressure Turbine Nozzle Guide Vane",
    authors: "<b>D. Gupta</b>, C. S. Mistry", venue: "ASME IMECE-India 2026, Chennai, India", link: "" },
  { year: 2026, tag: "cooling", status: "",
    title: "Aero-Thermal Investigations of Sweeping Jet Film Cooling on VKI LS89 Cascade Leading Edge",
    authors: "<b>D. Gupta</b>, R. B. Kumar, H. Sharma, C. S. Mistry, A. Roy", venue: "ASME Turbo Expo 2026, Milan, Italy", link: "" },
  { year: 2025, tag: "turbulence", status: "",
    title: "Direct numerical simulation of turbulent channel flow using an efficient domain decomposition algorithm",
    authors: "A. Prabhu, <b>D. Gupta</b>, R. Das", venue: "Proc. 26th AeSI CFD Symposium, Bengaluru, pp. 124–127", link: "" }
];

/* Blog posts. Each post is its own .html file in the main folder
   (copy post-template.html to start a new one). Newest first;
   the first one is shown as the big featured card.
   tag: "heat", "flight" or "space" (used by the filter buttons). */
const POSTS = [
  { file: "post-gravity-tunnel.html", num: 1, tag: "space", minutes: 8,
    title: "What if you dropped a ball down a tunnel through the Earth?",
    blurb: "Dig a straight hole through the planet, let go, and wait. How long until it comes back, and why does the answer not care where you dig?",
    hand: "→ spoiler: it's a pendulum" }
];

/* Rocketry build progress, 0 to 100. Shown as a bar on the Hobbies page. */
const ROCKETRY_PROGRESS = 35;

/* ==================== END OF CONTENT ==================== */


const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const theme = document.body.dataset.theme;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Common to every page ---------- */
function initCommon() {
  // fade in
  requestAnimationFrame(() => document.body.classList.add("is-ready"));
  window.addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("is-leaving"); });

  // fade out when going to another page of this site
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || reduceMotion) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname) || url.pathname === location.pathname) return;
    e.preventDefault();
    document.body.classList.add("is-leaving");
    setTimeout(() => { location.href = a.href; }, 220);
  });

  // mobile nav
  const nav = $(".nav"), toggle = $(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    });
  }

  // scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  // photo slots: show placeholder until the image file exists
  $$(".photo").forEach((fig) => {
    const img = $("img", fig);
    if (!img) { fig.classList.add("empty"); return; }
    const fail = () => fig.classList.add("empty");
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  });

  // links from LINKS
  const labels = { email: "Email", scholar: "Google Scholar", linkedin: "LinkedIn", github: "GitHub", youtube: "YouTube" };
  $$("[data-links]").forEach((box) => {
    box.innerHTML = Object.keys(labels).filter((k) => LINKS[k]).map((k) => {
      const href = k === "email" ? "mailto:" + LINKS[k] : LINKS[k];
      const ext = k === "email" ? "" : ' target="_blank" rel="noopener"';
      return `<a href="${esc(href)}"${ext}>${labels[k]}</a>`;
    }).join("");
  });
  $$("[data-link]").forEach((a) => {
    const k = a.dataset.link;
    if (!LINKS[k]) { a.hidden = true; return; }
    a.href = k === "email" ? "mailto:" + LINKS[k] : LINKS[k];
  });
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
}

/* Simple filter buttons: <div class="filters" data-filter-for="selector"> */
function initFilters(root, itemSel) {
  const box = $(".filters", root);
  if (!box) return;
  box.addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (!b) return;
    $$(".filter", box).forEach((x) => x.setAttribute("aria-pressed", x === b));
    const f = b.dataset.filter;
    $$(itemSel, root).forEach((it) => it.classList.toggle("hide", f !== "all" && it.dataset.tag !== f));
  });
}

/* ---------- HOME: potential flow streamlines around the cursor ---------- */
function initHome() {
  const canvas = $("#flow");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  let W = 0, H = 0, dpr = 1;
  const N = window.innerWidth < 700 ? 60 : 120, TRAIL = 46;
  let parts = [];
  const target = { x: 0, y: 0, active: false };
  const cyl = { x: 0, y: 0, a: 70 };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cyl.a = Math.max(45, Math.min(90, W / 16));
  }
  function spawn(p, anywhere) {
    p.x = anywhere ? Math.random() * W : -20 - Math.random() * 60;
    p.y = Math.random() * H;
    p.trail = [];
    p.speed = 0.7 + Math.random() * 0.6;
    return p;
  }
  // uniform flow U past a cylinder of radius a (classic potential flow)
  function vel(x, y) {
    const dx = x - cyl.x, dy = y - cyl.y;
    const r2 = dx * dx + dy * dy, a2 = cyl.a * cyl.a;
    if (r2 < a2 * 0.98) return [0, 0, true];
    const r4 = r2 * r2;
    return [1 - a2 * (dx * dx - dy * dy) / r4, -2 * a2 * dx * dy / r4, false];
  }
  resize();
  parts = Array.from({ length: N }, () => spawn({}, true));
  window.addEventListener("resize", resize);
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    target.x = e.clientX - r.left; target.y = e.clientY - r.top; target.active = true;
  });
  hero.addEventListener("pointerleave", () => (target.active = false));

  let t = 0, running = true;
  new IntersectionObserver(([en]) => { running = en.isIntersecting; if (running) requestAnimationFrame(frame); }).observe(hero);

  function frame() {
    if (!running) return;
    t += 0.004;
    // cylinder drifts on a slow figure-eight when the cursor is away
    const idleX = W * (0.62 + 0.18 * Math.sin(t * 1.3)), idleY = H * (0.5 + 0.22 * Math.sin(t * 2.1));
    const tx = target.active ? target.x : idleX, ty = target.active ? target.y : idleY;
    cyl.x += (tx - cyl.x) * 0.06; cyl.y += (ty - cyl.y) * 0.06;

    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      const [u, v, inside] = vel(p.x, p.y);
      const s = 2.4 * p.speed;
      p.x += u * s; p.y += v * s;
      p.trail.push([p.x, p.y, Math.hypot(u, v)]);
      if (p.trail.length > TRAIL) p.trail.shift();
      if (inside || p.x > W + 30 || p.y < -30 || p.y > H + 30) spawn(p, false);
      if (p.trail.length < 2) continue;
      for (let i = 1; i < p.trail.length; i++) {
        const [x0, y0] = p.trail[i - 1], [x1, y1, sp] = p.trail[i];
        // faster flow = warmer colour (copper), slower = pale sand
        const warm = Math.min(1, Math.max(0, (sp - 0.6) / 1.2));
        const r = 217 - 36 * warm, g = 167 - 66 * warm, b = 119 - 76 * warm;
        ctx.strokeStyle = `rgba(${r | 0},${g | 0},${b | 0},${(i / p.trail.length) * 0.7})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }
    }
    requestAnimationFrame(frame);
  }
  if (!reduceMotion) requestAnimationFrame(frame);
}

/* ---------- RESEARCH ---------- */
function initResearch() {
  initBlade();
  const bar = $(".thermo-bar");
  if (bar) {
    const upd = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener("scroll", upd, { passive: true }); upd();
  }
  const list = $("#pub-list");
  if (list) {
    list.innerHTML = PUBLICATIONS.map((p) => `
      <article class="pub" data-tag="${esc(p.tag)}">
        <span class="yr">${p.year}</span>
        <div>
          <div class="ttl">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</div>
          <div class="au">${p.authors} · <span class="venue">${esc(p.venue)}</span></div>
        </div>
        ${p.status ? `<span class="status">${esc(p.status)}</span>` : "<span></span>"}
      </article>`).join("");
    initFilters($("#publications"), ".pub");
  }
}

/* Cool the blade: a slice of a turbine blade in hot gas.
   Temperatures run from 0 (cooling air, 600 °C) to 1 (hot gas, 1,500 °C) on an N x N grid
   over the blade's box. Heat enters at the surface, conducts through the metal, and leaves
   through the jet and the drilled holes. Holes near the surface also lay down a cooling film. */
function initBlade() {
  const lab = $("#blade-lab");
  if (!lab) return;
  const canvas = $("canvas", lab), slot = $(".blade-slot", lab);
  const [tempEl, verdictEl, countEl, resetEl] = ["temp", "verdict", "count", "reset"].map((k) => $(`[data-blade="${k}"]`, lab));
  const OUTLINE = "M.08 .42C.03 .2 .24 .06 .46 .15C.72 .26 .88 .6 .955 .92C.965 .965 .925 .975 .905 .94C.78 .7 .6 .57 .4 .585C.23 .595 .11 .56 .08 .42Z";
  const N = 150, MAX_HOLES = 8, LIMIT = 1000, HOLE_R = 0.02, FILM_REACH = 0.05, TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const outline = new Path2D(OUTLINE);
  const T = new Float32Array(N * N).fill(0.8), next = new Float32Array(N * N);
  const mask = new Uint8Array(N * N), drilled = new Uint8Array(N * N);
  let holes = [], ctx, W = 0, H = 0, narrow = false, box = { x: 0, y: 0, s: 1 };
  let gas = [], mist = [], film = [], time = 0, shown = 1300, coolFor = 0, best = 0;
  const jet = { x: 0.3, y: 0.35 }, pointer = { x: 0, y: 0, on: false };

  const heat = document.createElement("canvas");
  heat.width = heat.height = N;
  const heatCtx = heat.getContext("2d", { willReadFrequently: true });
  heatCtx.save(); heatCtx.scale(N, N); heatCtx.fill(outline); heatCtx.restore();
  heatCtx.getImageData(0, 0, N, N).data.forEach((v, i) => { if (i % 4 === 3 && v > 127) mask[i >> 2] = 1; });
  const pixels = heatCtx.createImageData(N, N);
  const inMetal = (x, y) => x >= 0 && y >= 0 && x < 1 && y < 1 && mask[(y * N | 0) * N + (x * N | 0)] === 1;

  // blue (cooling air) to pale yellow (gas temperature)
  const stops = [[0, 28, 42, 92], [0.28, 86, 44, 120], [0.5, 190, 48, 72], [0.7, 232, 96, 36], [0.86, 250, 170, 52], [1, 255, 236, 170]];
  const colours = Array.from({ length: 256 }, (_, i) => {
    const k = Math.max(1, stops.findIndex((s) => s[0] >= i / 255)), a = stops[k - 1], b = stops[k];
    const f = (i / 255 - a[0]) / (b[0] - a[0]);
    return [1, 2, 3].map((c) => a[c] + (b[c] - a[c]) * f);
  });

  // the surface as evenly spaced points, each with its outward normal
  const M = 480, svgPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  svgPath.setAttribute("d", OUTLINE);
  const gap = svgPath.getTotalLength() / M;
  const skin = Array.from({ length: M }, (_, i) => { const p = svgPath.getPointAtLength(i * gap); return { x: p.x, y: p.y }; });
  let nose = 0, tail = 0;
  skin.forEach((p, i) => {
    const a = skin[(i + M - 1) % M], b = skin[(i + 1) % M], l = Math.hypot(b.x - a.x, b.y - a.y);
    p.nx = (b.y - a.y) / l; p.ny = -(b.x - a.x) / l;
    if (inMetal(p.x + p.nx * 0.015, p.y + p.ny * 0.015)) { p.nx = -p.nx; p.ny = -p.ny; }
    if (p.x < skin[nose].x) nose = i;
    if (p.x + p.y > skin[tail].x + skin[tail].y) tail = i;
  });
  // surface cells: nearest skin point, and heating that is strongest at the leading edge
  const rim = [];
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
    const i = y * N + x;
    if (!mask[i] || (mask[i - 1] && mask[i + 1] && mask[i - N] && mask[i + N])) continue;
    rim.push({ i, at: nearest(x / N, y / N).at, h: 0.0044 * (1 + 1.4 * Math.exp(-(((x / N - 0.07) / 0.12) ** 2))), gasT: 1 });
  }
  function nearest(x, y) {
    let at = 0, d = 9;
    skin.forEach((p, i) => { const e = Math.hypot(p.x - x, p.y - y); if (e < d) { d = e; at = i; } });
    return { at, d };
  }
  // film from a surface hole runs downstream, from nose to tail, along its own side
  const span = (tail - nose + M) % M;
  function downstream(from, to) {
    const a = (from - nose + M) % M, b = (to - nose + M) % M;
    if ((a <= span) !== (b <= span)) return -1;
    return (a <= span ? b - a : a - b) * gap;
  }

  function holesChanged() {
    drilled.fill(0);
    for (const h of holes) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (Math.hypot(x / N - h.x, y / N - h.y) < HOLE_R && mask[y * N + x]) drilled[y * N + x] = 1;
    }
    for (const r of rim) {
      r.gasT = 1;
      for (const h of holes) {
        const d = h.exit < 0 ? -1 : downstream(h.exit, r.at);
        if (d >= 0) r.gasT *= 1 - 0.8 * Math.exp(-d / 0.5);
      }
    }
    film = film.filter((f) => holes.includes(f.h));
    coolFor = 0;
    countEl.textContent = holes.length;
  }
  function drill(x, y) {
    const old = holes.findIndex((h) => Math.hypot(h.x - x, h.y - y) < 0.035);
    if (old >= 0) holes.splice(old, 1);
    else if (!inMetal(x, y) && nearest(x, y).d > 0.04) return;
    else if (holes.length >= MAX_HOLES) { say("That's all 8 holes. Plug one to move it."); coolFor = -120; return; }
    else {
      const n = nearest(x, y), p = skin[n.at], exit = n.d < FILM_REACH ? n.at : -1;
      // a click on or just off the outline lands just inside it
      if (!inMetal(x, y) || n.d < 0.02) { x = p.x - p.nx * 0.02; y = p.y - p.ny * 0.02; }
      const reach = Math.abs((n.at - nose + M) % M - span) * gap + 0.07; // to the tail, and a little into the wake
      holes.push({ x, y, age: 0, exit, reach });
    }
    holesChanged();
    wake();
  }
  function say(text) { if (verdictEl.textContent !== text) verdictEl.textContent = text; }

  /* ----- hot gas: ideal flow round the blade, from a stream function on a coarse grid ----- */
  const CELL = 8;
  let gx, gy, psi;
  function solveGas() {
    gx = Math.ceil(W / CELL) + 1; gy = Math.ceil(H / CELL) + 1;
    psi = new Float32Array(gx * gy);
    const solid = new Uint8Array(gx * gy);
    let sum = 0, n = 0;
    for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) {
      psi[j * gx + i] = j * CELL;
      if (inMetal((i * CELL - box.x) / box.s, (j * CELL - box.y) / box.s)) { solid[j * gx + i] = 1; sum += j * CELL; n++; }
    }
    solid.forEach((s, k) => { if (s) psi[k] = sum / n; });
    for (let it = 0; it < 260; it++) for (let j = 1; j < gy - 1; j++) for (let i = 1; i < gx - 1; i++) {
      const k = j * gx + i;
      if (!solid[k]) psi[k] += 1.85 * ((psi[k - 1] + psi[k + 1] + psi[k - gx] + psi[k + gx]) / 4 - psi[k]);
    }
  }
  function wind(x, y) {
    const i = clamp(x / CELL, 0, gx - 1.01), j = clamp(y / CELL, 0, gy - 1.01), a = i | 0, b = j | 0, fx = i - a, fy = j - b, k = b * gx + a;
    const p00 = psi[k], p10 = psi[k + 1], p01 = psi[k + gx], p11 = psi[k + gx + 1];
    return [((p01 - p00) * (1 - fx) + (p11 - p10) * fx) / CELL, -((p10 - p00) * (1 - fy) + (p11 - p01) * fy) / CELL];
  }
  const gasLeft = () => (narrow ? 0 : box.x - 60);
  function seed(g, anywhere) {
    const top = narrow ? box.y - 30 : 0, bottom = box.y + box.s + 20;
    g.x = anywhere ? gasLeft() + Math.random() * (W - gasLeft()) : gasLeft() - Math.random() * 40;
    g.y = top + Math.random() * (bottom - top);
    g.speed = 2 + Math.random() * 1.6; g.life = 0; g.trail = [];
    return g;
  }
  function moveGas(g) {
    const [u, v] = wind(g.x, g.y);
    g.x += u * g.speed; g.y += v * g.speed; g.fast = clamp((Math.hypot(u, v) - 0.7) / 0.9, 0, 1);
    g.trail.push(g.x, g.y);
    if (g.trail.length > 36) g.trail.splice(0, 2);
    if (g.x > W + 60 || Math.hypot(u, v) < 0.04 || ++g.life > 900 || inMetal((g.x - box.x) / box.s, (g.y - box.y) / box.s)) seed(g, false);
  }

  function resize() {
    if (canvas.clientWidth === W && canvas.clientHeight === H) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), a = lab.getBoundingClientRect(), b = slot.getBoundingClientRect();
    W = canvas.clientWidth; H = canvas.clientHeight; narrow = innerWidth <= 860;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    box = { x: b.left - a.left - lab.clientLeft, y: b.top - a.top - lab.clientTop, s: b.width };
    solveGas();
    gas = Array.from({ length: narrow ? 70 : 150 }, () => seed({}, true));
    // with reduced motion the streaks are drawn once and stay still
    if (reduceMotion) for (const g of gas) for (let k = 0; k < 18; k++) moveGas(g);
    draw();
  }

  /* ----- one sixtieth of a second ----- */
  function chill(cx, cy, r, k) {
    const x0 = Math.max(0, (cx - r * 2.4) * N | 0), x1 = Math.min(N - 1, (cx + r * 2.4) * N | 0);
    const y0 = Math.max(0, (cy - r * 2.4) * N | 0), y1 = Math.min(N - 1, (cy + r * 2.4) * N | 0);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * N + x;
      if (mask[i]) T[i] -= T[i] * k * Math.exp(-(((x / N - cx) / r) ** 2) - ((y / N - cy) / r) ** 2);
    }
  }
  function step() {
    time += 1 / 60;
    const sweep = 0.5 + 0.5 * Math.sin(time * 0.7), auto = !pointer.on && !reduceMotion;
    const tx = auto ? 0.14 + 0.62 * sweep : pointer.on ? pointer.x : jet.x;
    const ty = auto ? 0.34 + 0.32 * sweep * sweep + 0.07 * Math.sin(time * 5) : pointer.on ? pointer.y : jet.y;
    const ease = auto ? 0.08 : 0.35;
    jet.x += (tx - jet.x) * ease; jet.y += (ty - jet.y) * ease;

    for (let pass = 0; pass < 3; pass++) {
      for (let y = 1; y < N - 1; y++) for (let x = 1, i = y * N + 1; x < N - 1; x++, i++) {
        if (!mask[i]) continue;
        const c = T[i];
        let flow = 0;
        if (mask[i - 1]) flow += T[i - 1] - c;
        if (mask[i + 1]) flow += T[i + 1] - c;
        if (mask[i - N]) flow += T[i - N] - c;
        if (mask[i + N]) flow += T[i + N] - c;
        next[i] = drilled[i] ? c * 0.9 : c + 0.22 * flow;
      }
      for (const r of rim) next[r.i] += r.h * (r.gasT - T[r.i]);
      T.set(next);
    }
    chill(jet.x, jet.y, 0.085, 0.09);

    if (!reduceMotion) {
      gas.forEach(moveGas);
      const puff = (x, y, s) => { const a = Math.random() * TAU; mist.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1 }); };
      for (let i = 0; i < 3; i++) puff(jet.x, jet.y, 0.006);
      for (const m of mist) { m.x += m.vx; m.y += m.vy; m.vx *= 0.965; m.vy *= 0.965; m.l -= 0.028; }
      mist = mist.filter((m) => m.l > 0);
      for (const h of holes) if (h.exit >= 0 && Math.random() < 0.35) film.push({ h, d: 0, off: 0.006 + Math.random() * 0.016, v: 0.004 + Math.random() * 0.003 });
      for (const f of film) f.d += f.v;
      film = film.filter((f) => f.d < Math.min(0.6, f.h.reach));
    }
    let max = 0;
    for (let i = 0; i < N * N; i++) if (mask[i] && !drilled[i] && T[i] > max) max = T[i];
    for (const h of holes) h.age++;
    shown += (600 + 900 * max - shown) * 0.1;
    if (shown < LIMIT || coolFor < 0) coolFor++; else coolFor = 0;
  }

  function report() {
    tempEl.textContent = (Math.round(shown / 5) * 5).toLocaleString("en-US") + " °C";
    const saved = shown < LIMIT && coolFor > 120, n = holes.length;
    lab.classList.toggle("saved", shown < LIMIT);
    if (coolFor < 0) return;
    if (saved && n && (!best || n < best)) best = n;
    say(saved ? `Blade saved with ${n} hole${n === 1 ? "" : "s"}. ` + (n > best ? `Your best is ${best}.` : "Can you do it with fewer?")
      : shown < LIMIT ? "Under 1,000 °C. Hold it there." : shown < 1120 ? "Nearly there. Keep it cool." : "Hottest spot. The metal is softening.");
  }

  /* ----- drawing ----- */
  // point on the surface a distance d downstream of a hole, lifted off the metal by off
  function onFilm(h, d, off) {
    const a = (h.exit - nose + M) % M, dir = a <= span ? 1 : -1, left = dir > 0 ? span - a : a - span;
    const steps = Math.min(d / gap, left), p = skin[(Math.round(h.exit + dir * steps) + M * 2) % M], past = d - steps * gap;
    return [p.x + p.nx * off + past * 0.45, p.y + p.ny * off + past * 0.89]; // beyond the tail it trails off along the wake
  }
  function draw() {
    for (let i = 0; i < N * N; i++) {
      // colour one cell past the edge too, so the crisp outline never shows a gap
      const v = mask[i] ? T[i] : Math.max(mask[i - 1] ? T[i - 1] : 0, mask[i + 1] ? T[i + 1] : 0, mask[i - N] ? T[i - N] : 0, mask[i + N] ? T[i + N] : 0);
      const c = colours[clamp((v - 0.12) / 0.8 * 255, 0, 255) | 0], o = i * 4;
      pixels.data[o] = c[0]; pixels.data[o + 1] = c[1]; pixels.data[o + 2] = c[2]; pixels.data[o + 3] = 255;
    }
    heatCtx.putImageData(pixels, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = "round";

    for (const g of gas) {
      if (g.trail.length < 6) continue;
      const fade = clamp((box.y + box.s + 20 - g.y) / 50, 0, 1) * (narrow ? clamp((g.y - box.y + 30) / 50, 0, 1) : clamp((g.x - gasLeft()) / 120, 0, 1));
      ctx.strokeStyle = `rgba(${200 + 20 * g.fast | 0},${120 - 60 * g.fast | 0},${60 - 30 * g.fast | 0},${fade * (0.28 + 0.4 * g.fast)})`;
      ctx.lineWidth = 1.4 + g.fast * 1.4;
      ctx.beginPath(); ctx.moveTo(g.trail[0], g.trail[1]);
      for (let k = 2; k < g.trail.length; k += 2) ctx.lineTo(g.trail[k], g.trail[k + 1]);
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(box.x, box.y); ctx.scale(box.s, box.s);
    // cooling film hugging the surface
    for (const h of holes) {
      if (h.exit < 0) continue;
      ctx.lineWidth = 0.026; ctx.lineCap = "butt";
      const reach = Math.min(0.5, h.reach, h.age * 0.008);
      for (let d = 0; d < reach; d += 0.0125) {
        ctx.strokeStyle = `rgba(74,150,200,${0.5 * (1 - d / Math.min(0.5, h.reach))})`;
        ctx.beginPath(); ctx.moveTo(...onFilm(h, d, 0.012)); ctx.lineTo(...onFilm(h, d + 0.0125, 0.012)); ctx.stroke();
      }
      ctx.lineCap = "round";
    }
    ctx.lineWidth = 2 / box.s;
    for (const f of film) {
      ctx.strokeStyle = `rgba(28,84,140,${0.9 * (1 - f.d / 0.6)})`;
      const off = f.off + f.d * 0.03;
      ctx.beginPath(); ctx.moveTo(...onFilm(f.h, Math.max(0, f.d - 0.03), off)); ctx.lineTo(...onFilm(f.h, f.d, off)); ctx.stroke();
    }
    // metal
    ctx.shadowColor = `rgba(214,84,30,${0.55 * clamp((shown - 960) / 450, 0, 1)})`; ctx.shadowBlur = 50;
    ctx.fillStyle = "#b5402b"; ctx.fill(outline);
    ctx.shadowBlur = 0;
    ctx.save();
    ctx.clip(outline); ctx.imageSmoothingQuality = "high"; ctx.drawImage(heat, 0, 0, 1, 1);
    ctx.lineWidth = 2 / box.s;
    for (const m of mist) {
      ctx.strokeStyle = `rgba(214,238,255,${m.l * 0.85})`;
      ctx.beginPath(); ctx.moveTo(m.x - m.vx * 3, m.y - m.vy * 3); ctx.lineTo(m.x, m.y); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 2.5 / box.s; ctx.stroke(outline);
    // holes, with a slot to the surface when they feed a film
    for (const h of holes) {
      const r = HOLE_R * Math.min(1, h.age / 8 + 0.2);
      if (h.exit >= 0) {
        ctx.strokeStyle = "#10182f"; ctx.lineWidth = r * 1.1;
        ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(...onFilm(h, 0, 0.004)); ctx.stroke();
      }
      ctx.fillStyle = "#10182f"; ctx.beginPath(); ctx.arc(h.x, h.y, r, 0, TAU); ctx.fill();
      ctx.strokeStyle = "#d6eeff"; ctx.lineWidth = 1.5 / box.s; ctx.stroke();
    }
    ctx.restore();

    const jx = box.x + jet.x * box.s, jy = box.y + jet.y * box.s;
    ctx.beginPath(); ctx.arc(jx, jy, 13, 0, TAU);
    ctx.strokeStyle = "#fffaf2"; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = "#1c2a5c"; ctx.lineWidth = 2.5; ctx.stroke();
  }

  /* ----- controls ----- */
  const place = (e) => { const r = slot.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const follow = (e) => { [pointer.x, pointer.y] = place(e); pointer.on = true; wake(); };
  slot.addEventListener("pointermove", follow);
  slot.addEventListener("pointerdown", follow);
  for (const type of ["pointerleave", "pointercancel"]) slot.addEventListener(type, () => (pointer.on = false));
  slot.addEventListener("click", (e) => drill(...place(e)));
  slot.addEventListener("keydown", (e) => {
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (move) {
      if (!pointer.on) { pointer.x = jet.x; pointer.y = jet.y; pointer.on = true; }
      pointer.x = clamp(pointer.x + move[0] * 0.03, 0, 1); pointer.y = clamp(pointer.y + move[1] * 0.03, 0, 1);
    } else if (e.key === "Enter" || e.key === " ") { if (pointer.on) drill(pointer.x, pointer.y); else drill(jet.x, jet.y); }
    else return;
    e.preventDefault();
  });
  slot.addEventListener("blur", () => (pointer.on = false));
  resetEl.addEventListener("click", () => { holes = []; holesChanged(); wake(); });

  /* ----- loop: only while on screen, at the same speed on any display ----- */
  let visible = false, raf = 0, last = 0, owed = 0, ticks = 0;
  function wake() { if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  function loop(now) {
    raf = 0;
    if (!visible) return;
    owed = Math.min(owed + (now - last) * 0.06, 3); last = now;
    if (owed >= 0.9) {
      while (owed >= 0.9) { step(); owed--; if (++ticks % 8 === 0) report(); }
      draw();
    }
    raf = requestAnimationFrame(loop);
  }
  new ResizeObserver(resize).observe(lab);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; wake(); }).observe(lab);
}

/* ---------- MUSIC ---------- */
let audioCtx = null;
function playNote(freq) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const out = audioCtx.createGain();
    out.gain.setValueAtTime(0.0001, now);
    out.gain.exponentialRampToValueAtTime(0.32, now + 0.012);
    out.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.setValueAtTime(freq * 6, now); lp.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 1.2);
    // a soft electric-piano-ish tone: sine + quiet triangle an octave up
    [[1, "sine", 1], [2, "triangle", 0.22], [3, "sine", 0.06]].forEach(([mult, type, amp]) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type; o.frequency.value = freq * mult; g.gain.value = amp;
      o.connect(g).connect(lp); o.start(now); o.stop(now + 1.7);
    });
    lp.connect(out).connect(audioCtx.destination);
  } catch (e) { /* audio not available */ }
}

function initMusic() {
  // equaliser bars
  const eq = $(".eqz");
  if (eq) {
    eq.innerHTML = Array.from({ length: 12 }, () => "<span></span>").join("");
    $$("span", eq).forEach((s) => {
      s.style.animationDelay = (-Math.random() * 2).toFixed(2) + "s";
      s.style.animationDuration = (0.6 + Math.random() * 0.8).toFixed(2) + "s";
    });
  }

  // playable keyboard: two octaves from C4
  const piano = $(".piano");
  if (piano) {
    const whites = ["C", "D", "E", "F", "G", "A", "B"];
    const blackAfter = { C: "C#", D: "D#", F: "F#", G: "G#", A: "A#" };
    const semis = { C: 0, "C#": 1, D: 2, "D#": 3, E: 4, F: 5, "F#": 6, G: 7, "G#": 8, A: 9, "A#": 10, B: 11 };
    const comp = ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"];
    const compBlack = { "C#4": "w", "D#4": "e", "F#4": "t", "G#4": "y", "A#4": "u", "C#5": "o", "D#5": "p" };
    const nW = 14; let html = "", keys = {};
    for (let i = 0; i < nW; i++) {
      const oct = 4 + Math.floor(i / 7), n = whites[i % 7], id = n + oct;
      const ck = comp[i] || "";
      html += `<button class="key" data-note="${id}" aria-label="Play ${n}${oct}"><small>${ck.toUpperCase()}</small></button>`;
      if (ck) keys[ck] = id;
    }
    piano.innerHTML = html;
    for (let i = 0; i < nW; i++) {
      const oct = 4 + Math.floor(i / 7), n = whites[i % 7];
      if (!blackAfter[n]) continue;
      const id = blackAfter[n] + oct, b = document.createElement("button");
      b.className = "key black"; b.dataset.note = id; b.setAttribute("aria-label", "Play " + id);
      b.style.left = `calc(${((i + 1) / nW) * 100}% - ${100 / nW / 3}%)`;
      b.style.width = `${(100 / nW) * 0.62}%`;
      if (compBlack[id]) { b.innerHTML = `<small>${compBlack[id].toUpperCase()}</small>`; keys[compBlack[id]] = id; }
      piano.appendChild(b);
    }
    const freqOf = (id) => {
      const m = id.match(/^([A-G]#?)(\d)$/);
      return 440 * Math.pow(2, (semis[m[1]] + (+m[2] + 1) * 12 - 69) / 12);
    };
    const hit = (id) => {
      const k = $(`.key[data-note="${id}"]`, piano);
      if (!k) return;
      playNote(freqOf(id));
      k.classList.add("on"); setTimeout(() => k.classList.remove("on"), 180);
    };
    piano.addEventListener("pointerdown", (e) => { const k = e.target.closest(".key"); if (k) { e.preventDefault(); hit(k.dataset.note); } });
    piano.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.closest(".key")) { e.preventDefault(); hit(e.target.closest(".key").dataset.note); } });
    // computer keyboard plays only while the pointer is over (or focus is inside) the piano section
    const zone = $(".piano-wrap"); let armed = false;
    zone.addEventListener("pointerenter", () => (armed = true));
    zone.addEventListener("pointerleave", () => (armed = false));
    document.addEventListener("keydown", (e) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (!armed && !zone.contains(document.activeElement)) return;
      const id = keys[e.key.toLowerCase()];
      if (id) { e.preventDefault(); hit(id); }
    });
  }

  // YouTube cards: thumbnail first, player loads only on click
  const grid = $("#video-grid");
  if (grid) {
    if (!VIDEOS.length) {
      const fl = $("#setlist .filters"); if (fl) fl.hidden = true;
      grid.outerHTML = `<div class="empty-state"><p><b>The setlist is warming up.</b></p><p style="margin-top:6px">Videos will appear here as soon as they're added.</p></div>`;
    } else {
      grid.innerHTML = VIDEOS.map((v) => `
        <article class="vcard reveal" data-tag="${esc(v.kind)}">
          <button class="vthumb" data-id="${esc(v.id)}" aria-label="Play ${esc(v.title)}">
            <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy">
            <span class="play"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 L20 12 L7 20 Z" fill="#1a0f2e"/></svg></span>
          </button>
          <div class="vmeta"><h3>${esc(v.title)}</h3><p>${esc(v.note || (v.kind === "original" ? "Original" : "Cover"))}</p></div>
        </article>`).join("");
      grid.addEventListener("click", (e) => {
        const b = e.target.closest(".vthumb");
        if (!b || b.querySelector("iframe")) return;
        const f = document.createElement("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.id)}?autoplay=1&rel=0`;
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true; f.title = b.getAttribute("aria-label");
        const box = document.createElement("div");
        box.className = "vthumb"; box.appendChild(f);
        b.replaceWith(box);
        document.body.classList.add("playing");
      });
      $$(".vcard.reveal", grid).forEach((el) => setTimeout(() => el.classList.add("in"), 50));
      initFilters($("#setlist"), ".vcard");
    }
  }
}

/* ---------- HOBBIES ---------- */
function initHobbies() {
  // mission clock in the nav: counts down from T-10 s, then up
  const clock = $("#mission-clock");
  if (clock) {
    const t0 = Date.now() + 10000;
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      let d = Math.round((Date.now() - t0) / 1000);
      const sign = d < 0 ? "T-" : "T+"; d = Math.abs(d);
      clock.textContent = `${sign}${pad(Math.floor(d / 3600))}:${pad(Math.floor(d / 60) % 60)}:${pad(d % 60)}`;
    };
    tick(); setInterval(tick, 1000);
  }
  // rocket and altimeter follow the scroll, up to the 300 m target apogee
  const rocket = $(".scroll-rocket"), alt = $("#alt");
  const upd = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    if (rocket) rocket.style.transform = `translateY(${-p * (innerHeight - 90)}px)`;
    if (alt) alt.textContent = Math.round(p * 300) + " m";
  };
  addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
  // progress bars fill when visible
  $$(".progress i").forEach((bar) => {
    const val = bar.dataset.value === "rocketry" ? ROCKETRY_PROGRESS : +bar.dataset.value || 0;
    const lbl = bar.closest(".mission")?.querySelector("[data-progress-label]");
    if (lbl) lbl.textContent = val + "%";
    new IntersectionObserver(([en], o) => { if (en.isIntersecting) { bar.style.width = val + "%"; o.disconnect(); } }).observe(bar);
  });
}

/* ---------- BLOG ---------- */
function initBlog() {
  const list = $("#post-list");
  if (list) {
    const tagName = { heat: "Heat & energy", flight: "Flight & fluids", space: "Space" };
    let html = POSTS.map((p, i) => `
      <a class="post-card reveal${i === 0 ? " featured" : ""}" href="${esc(p.file)}" data-tag="${esc(p.tag)}">
        <span class="tag">${i === 0 ? "Featured · " : ""}Experiment No. ${String(p.num).padStart(2, "0")} · ${p.minutes} min read</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.blurb)}</p>
        ${p.hand ? `<span class="hand">${esc(p.hand)}</span>` : `<span class="note">${tagName[p.tag] || ""}</span>`}
      </a>`).join("");
    const next = (POSTS[0]?.num || 0) + 1;
    html += [0, 1].map((k) => `
      <div class="post-card soon" data-tag="soon">
        <span class="tag">No. ${String(next + k).padStart(2, "0")} · in the notebook</span>
        <h3>Coming soon</h3>
        <p>Next thought experiment is being checked.</p>
      </div>`).join("");
    list.innerHTML = html;
    $$(".reveal", list).forEach((el, i) => setTimeout(() => el.classList.add("in"), 60 + i * 80));
    initFilters($("#notebook"), ".post-card:not(.soon)");
  }
  // reading line on posts
  const line = $(".read-line");
  if (line) {
    const upd = () => {
      const art = $(".article"), r = art.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      line.style.transform = `scaleX(${p})`;
    };
    addEventListener("scroll", upd, { passive: true }); upd();
  }
  initTunnelLab();
}

/* Gravity tunnel demo for post-gravity-tunnel.html.
   Uniform-density Earth: motion along any straight tunnel is simple harmonic
   with omega = sqrt(g/R), so the trip time is the same for every chord. */
function initTunnelLab() {
  const cv = $("#tunnel");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const R_E = 6.371e6, g = 9.81, w = Math.sqrt(g / R_E); // rad/s
  const SIM_PER_SEC = 240; // 1 real second = 4 simulated minutes
  const slider = $("#chord"), btn = $("#tunnel-go"), out = $("#tunnel-out");
  let simT = 0, last = 0, running = false;

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2), wpx = cv.clientWidth;
    cv.width = wpx * dpr; cv.height = wpx * 0.62 * dpr; cv.style.height = wpx * 0.62 + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function draw() {
    const W = cv.clientWidth, H = W * 0.62, cx = W / 2, cy = H / 2, R = H * 0.42;
    const off = +slider.value / 100; // tunnel distance from centre, fraction of R
    const halfL = Math.sqrt(1 - off * off); // half chord, fraction of R
    ctx.clearRect(0, 0, W, H);
    // Earth
    ctx.fillStyle = "#efe7d6"; ctx.strokeStyle = "#1d2b4f"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1d2b4f"; ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2); ctx.fill();
    // tunnel (horizontal chord at height off)
    const ty = cy - off * R;
    ctx.strokeStyle = "#d9482b"; ctx.setLineDash([6, 6]); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - halfL * R, ty); ctx.lineTo(cx + halfL * R, ty); ctx.stroke(); ctx.setLineDash([]);
    // ball: x(t) = L cos(wt)
    const x = halfL * Math.cos(w * simT);
    ctx.fillStyle = "#d9482b"; ctx.beginPath(); ctx.arc(cx + x * R, ty, 8, 0, Math.PI * 2); ctx.fill();
    // readout
    const speed = Math.abs(w * halfL * R_E * Math.sin(w * simT)) / 1000;
    const oneWay = Math.PI / w / 60;
    out.textContent = `t = ${(simT / 60).toFixed(1)} min · speed = ${speed.toFixed(2)} km/s · one-way trip = ${oneWay.toFixed(1)} min`;
  }
  function loop(ts) {
    if (!running) return;
    if (last) simT += ((ts - last) / 1000) * SIM_PER_SEC;
    last = ts; draw(); requestAnimationFrame(loop);
  }
  btn.addEventListener("click", () => {
    running = !running; btn.textContent = running ? "Pause" : "Drop the ball";
    last = 0; if (running) requestAnimationFrame(loop);
  });
  slider.addEventListener("input", () => { simT = 0; draw(); });
  addEventListener("resize", () => { size(); draw(); });
  size(); draw();
}


/* ---------- 404: a random lost character, each with its own trick ---------- */
function init404() {
  const stage = $("#lost-stage");
  if (!stage) return;
  const NS = "http://www.w3.org/2000/svg";
  const W = 600, H = 500;
  const title = $("#lost-title"), lead = $("#lost-lead"), hint = $("#lost-hint"), home = $("#lost-home");
  let stop = () => {};
  const ptr = { x: W / 2, y: H / 2, inside: false };

  const toView = (e) => {
    const r = stage.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };
  stage.addEventListener("pointermove", (e) => { Object.assign(ptr, toView(e), { inside: true }); });
  stage.addEventListener("pointerleave", () => (ptr.inside = false));

  const bubble = document.createElement("div");
  bubble.className = "lost-bubble";
  let bubbleT;
  const say = (txt, ms = 1800) => {
    bubble.textContent = txt; bubble.classList.add("show");
    clearTimeout(bubbleT); bubbleT = setTimeout(() => bubble.classList.remove("show"), ms);
  };
  // pupils that look toward a point; eye = {el, cx, cy}, all in view coords
  const look = (eyes, tx, ty, reach) => eyes.forEach((e) => {
    const dx = tx - e.cx, dy = ty - e.cy, d = Math.hypot(dx, dy) || 1, k = Math.min(reach, d / 12);
    e.el.setAttribute("transform", `translate(${(dx / d) * k} ${(dy / d) * k})`);
  });
  const loop = (fn) => {
    let on = true;
    const step = () => { if (!on) return; fn(); requestAnimationFrame(step); };
    if (!reduceMotion) requestAnimationFrame(step); else fn();
    return () => (on = false);
  };

  /* A · the paper plane: chases the cursor, click for a loop-the-loop */
  function plane() {
    title.textContent = "This page took a wrong turn.";
    lead.textContent = "Our paper plane was carrying it and got a little lost. It doesn't exist, or it moved.";
    hint.textContent = "Move your cursor and the plane will chase it. Click for a loop-the-loop.";
    stage.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-label="A paper plane that chases your cursor" role="img">
      <polyline id="trail" fill="none" stroke="#7fa7c4" stroke-width="3" stroke-dasharray="6 9" stroke-linecap="round"/>
      <g id="pl"><g id="plr">
        <path d="M-62 8 L 62 -28 L -4 44 Z" fill="#fff" stroke="#1f3a4d" stroke-width="3" stroke-linejoin="round"/>
        <path d="M-62 8 L -4 16 L 62 -28" fill="#dbe8f1" stroke="#1f3a4d" stroke-width="3" stroke-linejoin="round"/>
        <path d="M-4 16 L -4 44" stroke="#1f3a4d" stroke-width="3"/>
        <circle cx="12" cy="-2" r="8" fill="#fff"/><circle cx="32" cy="-9" r="8" fill="#fff"/>
        <g class="lost-blink"><circle id="e1" cx="12" cy="-2" r="4.5" fill="#1f3a4d"/><circle id="e2" cx="32" cy="-9" r="4.5" fill="#1f3a4d"/></g>
      </g></g>
      <text class="lost-qm" x="520" y="90" font-family="Fraunces, serif" font-size="56" font-weight="600" fill="#1f3a4d">?</text>
    </svg>`;
    stage.appendChild(bubble);
    const pl = $("#pl", stage), plr = $("#plr", stage), trail = $("#trail", stage);
    const e1 = $("#e1", stage), e2 = $("#e2", stage);
    let x = 120, y = 380, ang = -0.6, t = 0, flip = 0, pts = [];
    const lines = ["Wheee!", "I meant to do that.", "Still no idea where it went.", "Okay, one more."];
    let n = 0;
    stage.onclick = () => { flip = 1; say(lines[n++ % lines.length]); };
    return loop(() => {
      t += 0.012;
      const tx = ptr.inside ? ptr.x : W / 2 + 170 * Math.cos(t), ty = ptr.inside ? ptr.y : H / 2 + 110 * Math.sin(2 * t);
      let want = Math.atan2(ty - y, tx - x), diff = Math.atan2(Math.sin(want - ang), Math.cos(want - ang));
      ang += Math.max(-0.07, Math.min(0.07, diff));
      const sp = flip > 0 ? 6 : 3.6;
      x += Math.cos(ang) * sp; y += Math.sin(ang) * sp;
      x = Math.max(-40, Math.min(W + 40, x)); y = Math.max(-40, Math.min(H + 40, y));
      if (flip > 0) { ang += 0.16; flip += 0.16; if (flip > 1 + Math.PI * 2) flip = 0; }
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`); if (pts.length > 60) pts.shift();
      trail.setAttribute("points", pts.join(" "));
      const deg = (ang * 180) / Math.PI, upside = Math.cos(ang) < 0 ? -1 : 1;
      pl.setAttribute("transform", `translate(${x} ${y}) rotate(${deg})`);
      plr.setAttribute("transform", `scale(1 ${upside})`);
      e1.setAttribute("transform", `translate(${Math.min(3, Math.abs(diff) * 3)} 0)`);
      e2.setAttribute("transform", `translate(${Math.min(3, Math.abs(diff) * 3)} 0)`);
    });
  }

  /* B · the stray note: eyes follow you, tap it for a (wrong) note */
  function note() {
    title.textContent = "Something's out of tune.";
    lead.textContent = "This note fell off its staff, and the page you wanted fell off the site. It doesn't exist, or it moved.";
    hint.textContent = "Tap the note to help it find the right pitch.";
    stage.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-label="A music note that fell off its staff" role="img">
      <g stroke="#3a2862" stroke-width="2">${[110, 140, 170, 200, 230].map((yy) => `<line x1="0" y1="${yy}" x2="${W}" y2="${yy}"/>`).join("")}</g>
      <circle cx="110" cy="155" r="13" fill="#b26bff"/><circle cx="470" cy="185" r="13" fill="#b26bff"/>
      <path d="M280 236 Q 268 270, 290 300" fill="none" stroke="#5b3fa0" stroke-width="2" stroke-dasharray="4 6"/>
      <g class="lost-bob"><g id="nt" class="hit" style="transform-box:fill-box;transform-origin:center bottom">
        <rect x="330" y="215" width="12" height="140" rx="6" fill="#3cf2c4"/>
        <path d="M342 218 C 378 232, 392 262, 374 292" fill="none" stroke="#3cf2c4" stroke-width="12" stroke-linecap="round"/>
        <ellipse cx="302" cy="360" rx="50" ry="37" fill="#3cf2c4" transform="rotate(-18 302 360)"/>
        <circle cx="286" cy="358" r="14" fill="#1a0f2e"/><circle cx="320" cy="348" r="14" fill="#1a0f2e"/>
        <g class="lost-blink"><circle id="p1" cx="286" cy="358" r="5" fill="#fff"/><circle id="p2" cx="320" cy="348" r="5" fill="#fff"/></g>
        <ellipse cx="302" cy="360" rx="70" ry="60" fill="transparent"/>
      </g></g>
      <text class="lost-qm" x="420" y="360" font-family="Fraunces, serif" font-size="56" font-weight="600" fill="#ff5fa2">?</text>
    </svg>`;
    stage.appendChild(bubble); bubble.style.background = "#efe7ff";
    const nt = $("#nt", stage);
    const eyes = [{ el: $("#p1", stage), cx: 286, cy: 358 }, { el: $("#p2", stage), cx: 320, cy: 348 }];
    // a C that keeps missing: quarter-tones and neighbours, then the real chord
    const C5 = 523.25, tries = [C5 * 1.03, C5 * 0.94, C5 * 1.06, C5 * 0.985];
    const words = ["Hmm, a bit sharp.", "Now it's flat…", "Nope, that's a C♯.", "Sooo close!"];
    let k = 0;
    nt.addEventListener("click", (e) => {
      e.stopPropagation();
      nt.classList.remove("lost-squash"); void nt.getBBox(); nt.classList.add("lost-squash");
      if (k < tries.length) { playNote(tries[k]); say(words[k]); k++; }
      else {
        [C5, C5 * 1.26, C5 * 1.498, C5 * 2].forEach((f, i) => setTimeout(() => playNote(f), i * 120));
        say("Found my pitch! Now go find your page →", 2600); home.classList.remove("glow"); void home.offsetWidth; home.classList.add("glow");
        k = 0;
      }
    });
    stage.onclick = null;
    return loop(() => look(eyes, ptr.inside ? ptr.x : 302, ptr.inside ? ptr.y : 300, 7));
  }

  /* C · the drifter: drifts away from your cursor; click to push it with a puff */
  function drifter() {
    title.textContent = "Lost in space.";
    lead.textContent = "Houston, we can't find that page. It doesn't exist, or it drifted off somewhere.";
    hint.textContent = "Get close and the drifter floats away from you. Click near it to give it a push.";
    const stars = Array.from({ length: 40 }, () => `<circle cx="${(Math.random() * W) | 0}" cy="${(Math.random() * H) | 0}" r="${(Math.random() * 1.6 + 0.6).toFixed(1)}" fill="#e8eef3" opacity="${(Math.random() * 0.6 + 0.3).toFixed(2)}"/>`).join("");
    stage.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-label="A little astronaut helmet drifting in space" role="img">
      <g id="stars">${stars}</g>
      <circle cx="500" cy="400" r="40" fill="#ff6b1a" opacity=".85"/><path d="M455 405 Q 500 380, 545 395" fill="none" stroke="#111820" stroke-width="3" opacity=".4"/>
      <path id="teth" fill="none" stroke="#5cc8ff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"/>
      <g id="puffs"></g>
      <g id="dr"><g id="drr">
        <circle r="60" fill="#e8eef3"/>
        <rect x="-46" y="-30" width="92" height="60" rx="30" fill="#1c2833"/>
        <g class="lost-blink"><circle id="d1" cx="-15" cy="0" r="9" fill="#5cc8ff"/><circle id="d2" cx="15" cy="0" r="9" fill="#5cc8ff"/></g>
        <path d="M-34 -20 Q -24 -26 -14 -22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>
        <rect x="-4" y="-72" width="8" height="14" rx="3" fill="#ff6b1a"/>
      </g></g>
      <text class="lost-qm" x="80" y="90" font-family="Fraunces, serif" font-size="52" font-weight="600" fill="#ff6b1a">?</text>
    </svg>`;
    stage.appendChild(bubble); bubble.style.background = "#e8eef3";
    const dr = $("#dr", stage), drr = $("#drr", stage), teth = $("#teth", stage), starsG = $("#stars", stage), puffs = $("#puffs", stage);
    const eyes = [{ el: $("#d1", stage), cx: 0, cy: 0 }, { el: $("#d2", stage), cx: 0, cy: 0 }];
    let x = W / 2, y = H / 2, vx = 0.4, vy = -0.25, rot = 0, vr = 0.15, end = { x: x - 140, y: y + 120 };
    const lines = ["Whoa, easy!", "Was that a push or a hug?", "Still can't see the page from here.", "Houston, I'm spinning."];
    let n = 0;
    stage.onclick = (e) => {
      const p = toView(e), dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy) || 1, f = Math.max(0.6, 6 - d / 60);
      vx += (dx / d) * f; vy += (dy / d) * f; vr += (Math.random() - 0.5) * 3;
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", p.x); c.setAttribute("cy", p.y); c.setAttribute("r", 16); c.setAttribute("fill", "none"); c.setAttribute("stroke", "#5cc8ff"); c.setAttribute("stroke-width", "3");
      c.setAttribute("class", "puff"); c.style.transformBox = "fill-box"; c.style.transformOrigin = "center";
      puffs.appendChild(c); setTimeout(() => c.remove(), 800);
      if (d < 160) say(lines[n++ % lines.length]);
    };
    return loop(() => {
      if (ptr.inside) {
        const dx = x - ptr.x, dy = y - ptr.y, d = Math.hypot(dx, dy) || 1;
        if (d < 170) { const f = (170 - d) / 170 * 0.35; vx += (dx / d) * f; vy += (dy / d) * f; }
      }
      vx *= 0.985; vy *= 0.985; vr *= 0.99;
      if (Math.hypot(vx, vy) < 0.3) { vx += (Math.random() - 0.5) * 0.05; vy += (Math.random() - 0.5) * 0.05; }
      x += vx; y += vy; rot += vr;
      if (x < 70) { x = 70; vx = Math.abs(vx) * 0.7; } if (x > W - 70) { x = W - 70; vx = -Math.abs(vx) * 0.7; }
      if (y < 80) { y = 80; vy = Math.abs(vy) * 0.7; } if (y > H - 70) { y = H - 70; vy = -Math.abs(vy) * 0.7; }
      end.x += (x - 150 - end.x) * 0.02; end.y += (y + 130 - end.y) * 0.02;
      teth.setAttribute("d", `M${x} ${y + 55} Q ${(x + end.x) / 2 + vy * 30} ${(y + end.y) / 2 + 40} ${end.x} ${end.y}`);
      dr.setAttribute("transform", `translate(${x} ${y})`);
      drr.setAttribute("transform", `rotate(${(Math.sin(rot / 30) * 25).toFixed(2)})`);
      const tx = (ptr.inside ? ptr.x : W / 2) - x, ty = (ptr.inside ? ptr.y : H / 2) - y;
      look(eyes, tx, ty, 6);
      starsG.setAttribute("transform", `translate(${((ptr.x - W / 2) * -0.03).toFixed(1)} ${((ptr.y - H / 2) * -0.03).toFixed(1)})`);
    });
  }

  const cast = [plane, note, drifter];
  let i = Math.floor(Math.random() * cast.length);
  const show = () => {
    stop(); bubble.classList.remove("show"); bubble.style.background = "";
    stage.dataset.who = ["plane", "note", "drifter"][i];
    stop = cast[i]();
  };
  $("#lost-next").addEventListener("click", () => { i = (i + 1) % cast.length; show(); });
  show();
}

/* ---------- Boot ---------- */
initCommon();
init404();
({ home: initHome, research: initResearch, music: initMusic, hobbies: initHobbies, blog: initBlog }[theme] || (() => {}))();
