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

/* ---------- HOME: the chain-reaction machine ---------- */
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const span = (t, a, b) => clamp((t - a) / (b - a)); // 0 before a, 1 after b

/* machine sounds, made in the browser */
const audio = {
  on: true, ctx: null,
  // browsers only allow sound after a click, so this is called from click handlers
  wake() { if (!this.on) return; try { this.ctx ||= new (window.AudioContext || window.webkitAudioContext)(); this.ctx.resume(); } catch {} },
  get ready() { return this.on && this.ctx?.state === "running"; },
  tone(freq, { dur = 0.9, vol = 0.16, type = "triangle" } = {}) {
    if (!this.ready) return;
    const c = this.ctx, t = c.currentTime, g = c.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    g.connect(c.destination);
    for (const [m, v] of [[1, 1], [2, 0.3]]) { const o = c.createOscillator(), q = c.createGain(); o.type = m === 1 ? type : "sine"; o.frequency.value = freq * m; q.gain.value = v; o.connect(q); q.connect(g); o.start(t); o.stop(t + dur); }
  },
  // filtered noise: match strike, steam, rocket
  hiss(freq, dur, vol, q = 0.8) {
    if (!this.ready) return;
    const c = this.ctx, t = c.currentTime, n = c.sampleRate * dur | 0, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.15); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
  },
};

function initHome() {
  if (!$("#rig")) return;
  const NS = "http://www.w3.org/2000/svg";
  const add = (parent, tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); parent.append(e); return e; };
  const move = (id, x, y, r = 0, sx = 1, sy = sx) => el[id].setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})`);
  const el = {};
  for (const id of ["match", "mflame", "cflame", "kettle", "lid", "steam", "wheel", "vanes", "string", "tree", "keys", "notes", "plunger", "count", "apple", "rocket", "rflame", "chute", "smoke", "trail", "cable", "strike", "sound", "strip", "rig", "pic", "hero", "d-research", "d-blog", "d-music", "d-hobbies"]) el[id] = $("#" + id);
  const kbody = $$(".kbody"), wMoves = $("#w-moves"), wFly = $("#w-fly");

  // flames are the same drawing at different sizes
  for (const id of ["mflame", "cflame", "rflame"]) {
    add(el[id], "path", { d: "M0 0C-13 -8 -9 -22 0 -38C9 -22 13 -8 0 0Z", fill: "#e8641b", stroke: "none" });
    add(el[id], "path", { d: "M0 -1C-6 -6 -5 -13 0 -21C5 -13 6 -6 0 -1Z", fill: "#ffd070", stroke: "none" });
  }
  for (let i = 0; i < 8; i++) add(el.vanes, "path", { d: "M0 0C12 -14 14 -36 -4 -54C-20 -44 -16 -18 0 0Z", fill: i % 2 ? "#7fb2c9" : "#fffaf2", transform: `rotate(${i * 45})` });

  // fifteen white keys, C4 to C6
  const KEY = 24, KX = 633, KY = 262, WHITE = [0, 2, 4, 5, 7, 9, 11];
  const semis = (i) => WHITE[i % 7] + 12 * (i / 7 | 0), hz = (s) => 261.63 * 2 ** (s / 12);
  const keys = [];
  for (let i = 0; i < 15; i++) keys.push({ x: KX + i * KEY + KEY / 2, note: semis(i), press: 0, e: add(el.keys, "rect", { x: KX + i * KEY, y: KY, width: KEY, height: 46, rx: 2, fill: "#fffaf2" }) });
  for (let i = 0; i < 14; i++) if (![2, 6].includes(i % 7)) keys.push({ x: KX + (i + 1) * KEY, note: semis(i) + 1, press: 0, black: true, e: add(el.keys, "rect", { x: KX + (i + 1) * KEY - 7, y: KY, width: 14, height: 27, rx: 2, fill: "#2b2118" }) });
  const strikeKey = (k) => { k.press = 1; audio.tone(hz(k.note)); puffNote(k.x); };

  /* --- the timetable, in seconds --- */
  const LIT = 1.25, STEAM = 2.7, SNAP = 4.9, FALL = 0.42;
  const hops = [[0, 0.34], [2, 0.34], [4, 0.34], [7, 0.5], [6, 0.34], [4, 0.34], [8, 0.34], [9, 0.34], [11, 0.5], [14, 0.62]]; // [key, seconds until next landing]
  const lands = []; { let t = SNAP + FALL; for (const [k, d] of hops) { lands.push({ t, x: keys[k].x, k, d }); t += d; } }
  const PRESS = lands.at(-1).t + lands.at(-1).d, GO = PRESS + 1.75, AWAY = GO + 0.7, FLY = 3.6, CHUTE = AWAY + FLY + 0.2, HOME = CHUTE + 3.4, END = HOME + 0.8;
  const APPLE = { x: 612, y: 196 }, PAD = { x: 1206, y: 245 };

  let t = -1, clock = 0, wait = 0, played = false, spin = 0, angle = 0, tug = 0, hop = 0, hopV = 0, poke = 0, done = new Set(), bits = [], follow = null;

  /* --- small particles: steam, smoke, sparks, notes --- */
  function bit(layer, tag, at, p) { const e = add(el[layer], tag, at); bits.push({ e, age: 0, vx: 0, vy: 0, grow: 0, s: 1, ...p }); return e; }
  const steamPuff = () => bit("steam", "circle", { r: 7, fill: "#fffaf2", stroke: "#cdb996", "stroke-width": 2 }, { x: 326, y: 184, vx: 95 + Math.random() * 45, vy: -30 - Math.random() * 28, grow: 1.7, life: 0.95, s: 0.5 });
  const smokePuff = (x, y, vx, vy, layer = "smoke", life = 1.5, s = 1) => bit(layer, "circle", { r: 13, ...(layer === "trail" ? { fill: Math.random() < 0.5 ? "#e8d6b6" : "#e0caa4" } : { fill: Math.random() < 0.3 ? "#e9d7b8" : "#fffaf2", stroke: "#d3bf9d", "stroke-width": 2 }) }, { x, y, vx, vy, grow: 0.9, life, s });
  const puffNote = (x) => { const e = bit("notes", "path", { d: "M-2 6A6 4.6 0 1 1 4 2V-20L16 -24V-17L4 -13", fill: ["#b5652b", "#2f4858", "#c0392b"][Math.random() * 3 | 0] }, { x, y: 236, vx: (Math.random() - 0.5) * 40, vy: -75, life: 1.5, wob: Math.random() * TAU }); return e; };
  const once = (name, at, fn) => { if (t >= at && !done.has(name)) { done.add(name); fn(); } };

  /* --- rocket flight: up beside the portrait, over it, then away behind the headline --- */
  let sky = -300, route = [];
  function measure() {
    // the sky is however much page there is above the machine, in drawing units
    sky = innerWidth < 861 ? -330 : -el.strip.offsetTop / (el.rig.clientWidth / 1280);
    route = [[1206, 245], [1206, 60], [1206, sky + 130], [1080, sky + 15], [860, sky + 45], [560, sky + 70], [240, sky + 180], [-180, sky + 90]];
  }
  measure(); addEventListener("resize", measure);
  function flight(u) {
    const n = route.length - 1, f = clamp(u) * n, i = Math.min(n - 1, f | 0), k = f - i;
    const g = (j) => route[clamp(j, 0, n)];
    const c = (a) => { const [p0, p1, p2, p3] = [g(i - 1)[a], g(i)[a], g(i + 1)[a], g(i + 2)[a]]; return 0.5 * (2 * p1 + (p2 - p0) * k + (2 * p0 - 5 * p1 + 4 * p2 - p3) * k * k + (3 * p1 - p0 - 3 * p2 + p3) * k ** 3); };
    return [c(0), c(1)];
  }

  function start(byHand) {
    if (t >= 0) return;
    if (byHand) audio.wake();
    t = 0; played = true; done.clear(); measure();
    el.strike.textContent = "Running…"; el.strike.setAttribute("aria-disabled", "true");
    if (byHand && innerWidth < 861) el.strip.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
  }
  el.strike.addEventListener("click", () => start(true));
  el.sound.addEventListener("click", () => { audio.on = !audio.on; audio.wake(); el.sound.setAttribute("aria-pressed", audio.on); });

  // toys: every part also works on its own
  el.keys.addEventListener("pointerdown", (e) => { const k = keys.find((q) => q.e === e.target); if (k) { audio.wake(); strikeKey(k); } });
  el.kettle.addEventListener("pointerdown", () => { audio.wake(); poke = 0.7; audio.hiss(3200, 0.6, 0.05); });
  el.wheel.addEventListener("pointermove", (e) => { spin = clamp(spin + (e.movementX || 0) * 0.35, -16, 16); });
  el.wheel.addEventListener("pointerdown", () => { spin = 14; });
  el.rocket.addEventListener("pointerdown", () => { if ((t < 0 || t < PRESS) && hop === 0) { audio.wake(); hopV = 230; audio.hiss(320, 0.5, 0.2); } });
  $("#match").addEventListener("pointerdown", () => start(true));
  $("#match").style.cursor = "pointer";
  // on a phone the view follows the action until the visitor swipes
  el.strip.addEventListener("pointerdown", () => { follow = null; });

  function flame(id, x, y, s) {
    const f = 1 + 0.1 * Math.sin(clock * 31) + 0.07 * Math.sin(clock * 47);
    move(id, x, y, 4 * Math.sin(clock * 13), s, s * f);
    el[id].style.display = s > 0.02 ? "" : "none";
  }

  function frame(dt) {
    clock += dt;
    if (t >= 0) t += dt;
    else if (!played && !reduceMotion && !document.hidden) { wait += dt; if (wait > 6) start(false); }
    const T = t < 0 ? 0 : t;

    /* match */
    once("strike", 0.25, () => audio.hiss(4200, 0.45, 0.12));
    let mx = 104, my = 279, mr = t < 0 && !reduceMotion ? 5 * Math.sin(clock * 9) * Math.max(0, Math.sin(clock * 1.3)) ** 6 : 0;
    if (t >= 0) {
      const drag = ease(span(t, 0.05, 0.4)), carry = ease(span(t, 0.5, 1.15)), back = ease(span(t, 1.45, 2.1));
      mx = 58 + 58 * drag; my = 285;
      if (t < 0.05) mx = 58;
      mx = mix(mix(mx, 214, carry), 104, back); my = mix(my, 280, carry) - 46 * Math.sin(Math.PI * carry) - 30 * Math.sin(Math.PI * back); if (back) my = mix(280, 279, back) - 30 * Math.sin(Math.PI * back);
    }
    move("match", mx, my, mr);
    const mf = t < 0 ? 0 : span(t, 0.28, 0.42) * (1 - span(t, 1.5, 1.7));
    flame("mflame", 0, 0, mf * 0.8);
    once("out", 1.7, () => smokePuff(mx, my - 6, 6, -40, "smoke", 0.9, 0.35));

    /* kettle: warms from slate to copper, rattles, then steams */
    const fire = t < 0 ? 0 : span(t, LIT, LIT + 0.35) * (1 - span(t, HOME - 1.6, HOME - 1));
    flame("cflame", 235, 285, fire * 0.95);
    const hot = t < 0 ? 0 : ease(span(t, LIT + 0.1, STEAM + 0.4)) * (1 - ease(span(t, CHUTE, END - 0.1)));
    const col = [[108, 143, 158], [212, 92, 40]], rgb = `rgb(${[0, 1, 2].map((i) => mix(col[0][i], col[1][i], hot) | 0)})`;
    for (const k of kbody) k.setAttribute("fill", rgb);
    const steaming = t >= STEAM && t < PRESS + 0.6;
    poke = Math.max(0, poke - dt);
    const shake = Math.max(poke > 0 ? 1 : 0, t < 0 ? 0 : span(t, 2, STEAM) * (t < PRESS + 0.6 ? 1 : 0));
    move("kettle", 0.9 * shake * Math.sin(clock * 53), 0);
    move("lid", 0, -5.5 * shake * Math.abs(Math.sin(clock * 24)));
    if ((steaming || poke > 0) && Math.random() < dt * 34) steamPuff();
    once("steam", STEAM, () => audio.hiss(3000, 2.6, 0.05));
    wMoves.style.transform = hot > 0.02 ? `translateY(${-5 * hot * (0.5 + 0.5 * Math.sin(clock * 6))}px) rotate(${2 * hot * Math.sin(clock * 5)}deg)` : "";

    /* wheel, string and tree */
    if (steaming && t > STEAM + 0.35) spin += (13 - spin) * dt * 1.6; else spin *= 1 - dt * 0.7;
    angle += spin * dt; move("wheel", 424, 188, angle * 57.3);
    const wind = t < 0 ? 0 : ease(span(t, STEAM + 0.6, SNAP)), loose = t >= SNAP;
    let lean = -7 * wind;
    if (loose) { const k = t - SNAP; lean = -7 * Math.exp(-k * 2.6) * Math.cos(k * 13); }
    el.tree.setAttribute("transform", `rotate(${lean} 564 290)`);
    const a = (lean * Math.PI) / 180, bx = 564 - 28 * Math.cos(a) + 128 * Math.sin(a), by = 290 - 128 * Math.cos(a) - 28 * Math.sin(a);
    // the string lets go of the tree, drops, and is tied on again at the end
    const tied = t < 0 || !loose || t > END - 0.7, drop = loose ? ease(span(t, SNAP, SNAP + 0.5)) : 0;
    const ex = tied ? bx : mix(bx, 462, drop), ey = tied ? by : mix(by, 316, drop), sag = tied ? 46 * (1 - wind * (loose ? 0 : 1)) : 10;
    el.string.setAttribute("d", `M424 188Q${(424 + ex) / 2} ${(188 + ey) / 2 + sag * 2} ${ex} ${ey}`);
    once("snap", SNAP, () => audio.tone(110, { dur: 0.35, vol: 0.2 }));

    /* apple: falls, plays the piano, lands on the button */
    let ax = APPLE.x, ay = APPLE.y, ar = 0, squash = 0;
    if (t < SNAP) { const w = (lean * Math.PI) / 180, dx = APPLE.x - 564, dy = APPLE.y - 290; ax = 564 + dx * Math.cos(w) - dy * Math.sin(w); ay = 290 + dx * Math.sin(w) + dy * Math.cos(w); ar = lean * 2 + (t > 2 ? 3 * Math.sin(clock * 20) * wind : 0); }
    else if (t < lands[0].t) { const u = span(t, SNAP, lands[0].t); ax = mix(605, lands[0].x, u); ay = mix(196, KY - 14, u * u); ar = 90 * u; }
    else if (t < PRESS) {
      let i = lands.length - 1; while (t < lands[i].t) i--;
      const h = lands[i], next = lands[i + 1], u = (t - h.t) / h.d, up = 3000 * h.d * h.d / 8;
      ax = mix(h.x, next ? next.x : 1055, u); ay = mix(KY - 14, next ? KY - 14 : 253, u) - up * 4 * u * (1 - u);
      ar = 90 + (i + u) * 70; squash = Math.max(0, 1 - Math.min(u, 1 - u) * h.d / 0.05);
    } else if (t >= PRESS) {
      // rides the button, then hops back up to its branch while the rocket floats home
      const back = ease(span(t, CHUTE + 0.6, CHUTE + 1.9));
      ax = mix(1055, APPLE.x, back); ay = mix(259, APPLE.y, back) - 150 * Math.sin(Math.PI * back); ar = 720 * (1 - back);
    }
    if (t < 0) { ax = APPLE.x; ay = APPLE.y; ar = 0; }
    // squash first, then rotate, so it always flattens against the keys
    el.apple.setAttribute("transform", `translate(${ax} ${ay + 4 * squash}) scale(${1 + 0.18 * squash} ${1 - 0.22 * squash}) rotate(${ar})`);
    lands.forEach((h, i) => once("k" + i, h.t, () => strikeKey(keys[h.k])));
    for (const k of keys) { k.press = Math.max(0, k.press - dt * 4.5); k.e.setAttribute("transform", `translate(0 ${7 * k.press})`); if (!k.black) k.e.setAttribute("fill", k.press > 0.05 ? "#ffd9a0" : "#fffaf2"); }

    /* button, countdown, spark along the cable */
    once("press", PRESS, () => audio.tone(160, { dur: 0.25, vol: 0.25, type: "square" }));
    const down = t < 0 ? 0 : span(t, PRESS, PRESS + 0.06) * (1 - span(t, CHUTE + 0.5, CHUTE + 0.8));
    move("plunger", 0, 8 * down);
    const n = 3 - ((t - PRESS - 0.1) / 0.5 | 0), counting = t > PRESS + 0.1 && t < GO - 0.1;
    el.count.textContent = counting && n > 0 ? n : t >= GO - 0.1 && t < HOME ? "Go" : "";
    for (const c of [3, 2, 1]) once("c" + c, PRESS + 0.1 + (3 - c) * 0.5, () => audio.tone(660, { dur: 0.18, vol: 0.12 }));
    if (t > PRESS + 0.2 && t < GO) { const q = el.cable.getPointAtLength(el.cable.getTotalLength() * span(t, PRESS + 0.2, GO)); if (Math.random() < dt * 60) bit("smoke", "circle", { r: 4, fill: Math.random() < 0.5 ? "#e8641b" : "#ffc04d" }, { x: q.x, y: q.y, vx: (Math.random() - 0.5) * 120, vy: -90 * Math.random() - 20, ay: 300, life: 0.35 }); }

    /* rocket */
    once("go", GO, () => { audio.hiss(240, 3.2, 0.5, 0.5); });
    hopV -= 620 * dt; hop += hopV * dt; if (hop <= 0) { hop = 0; hopV = 0; }
    let rx = PAD.x, ry = PAD.y - hop, rr = 0, burn = hop > 0 && hopV > 0 ? 0.8 : 0, open = 0;
    if (t >= GO && t < AWAY) { burn = span(t, GO, GO + 0.2); rx += 1.6 * Math.sin(clock * 70); if (Math.random() < dt * 70) smokePuff(PAD.x + (Math.random() - 0.5) * 30, 308, (Math.random() - 0.5) * 230, -14 * Math.random()); }
    else if (t >= AWAY && t < CHUTE) {
      const u = span(t, AWAY, AWAY + FLY) ** 1.55, q = flight(u), r = flight(u + 0.006);
      rx = q[0]; ry = q[1]; rr = u < 0.004 ? 0 : Math.atan2(r[1] - q[1], r[0] - q[0]) * 57.3 + 90; burn = 1.25;
      if (u >= 0.99) { ry = -900; burn = 0; }
      else if (Math.random() < dt * 60) { const b = (rr * Math.PI) / 180; smokePuff(rx - Math.sin(b) * 66, ry + Math.cos(b) * 66, (Math.random() - 0.5) * 26, 0, "trail", 1.7, 0.6); }
    } else if (t >= CHUTE) {
      const u = span(t, CHUTE, HOME); open = 1 - span(t, HOME, HOME + 0.35);
      ry = mix(sky - 100, PAD.y, 1 - (1 - u) ** 1.25); rx = PAD.x + 14 * Math.sin(u * 9) * (1 - u); rr = 7 * Math.cos(u * 9) * (1 - u);
    }
    move("rocket", rx, ry, rr);
    flame("rflame", 0, 58, 0); if (burn) { el.rflame.style.display = ""; move("rflame", 0, 58, 180 + 4 * Math.sin(clock * 40), 1.05 * burn, burn * (1.25 + 0.2 * Math.sin(clock * 55))); }
    el.chute.style.display = open > 0.02 ? "" : "none"; el.chute.setAttribute("transform", `translate(0 ${-66 * (1 - open)}) scale(${0.4 + 0.6 * open} ${open})`);
    once("land", HOME, () => { audio.tone(196, { dur: 0.3 }); for (let i = 0; i < 6; i++) smokePuff(PAD.x, 308, (i - 2.5) * 45, -8, "smoke", 0.8, 0.5); });

    /* each drawer pops open as the reaction reaches it */
    [["d-research", STEAM + 0.3], ["d-blog", SNAP], ["d-music", lands[0].t], ["d-hobbies", GO]].forEach(([id, at]) => el[id].classList.toggle("lit", t >= at));

    /* the page itself joins in: the portrait hops and "fly" takes off */
    const pass = t < 0 ? 0 : Math.sin(Math.PI * span(t, AWAY + 1.7, AWAY + 2.5)), rumble = t >= GO && t < AWAY + 1 ? 1.4 : 0;
    el.pic.style.transform = pass || rumble ? `translate(${rumble * Math.sin(clock * 61)}px,${-10 * pass}px) rotate(${-2.5 * pass}deg)` : "";
    const lift = t < 0 ? 0 : Math.sin(Math.PI * span(t, AWAY + 2.55, AWAY + 3.9));
    wFly.style.transform = lift ? `translate(${14 * lift}px,${-24 * lift}px) rotate(${-14 * lift}deg)` : "";

    /* particles */
    for (const b of bits) {
      b.age += dt; b.vy += (b.ay || 0) * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.s += b.grow * dt; b.vx *= 1 - dt * 0.8;
      const k = b.age / b.life;
      b.e.setAttribute("transform", `translate(${b.x + (b.wob ? 7 * Math.sin(b.wob + b.age * 6) : 0)} ${b.y}) scale(${b.s})`);
      b.e.setAttribute("opacity", clamp((1 - k) * 1.8));
      if (k >= 1) b.e.remove();
    }
    bits = bits.filter((b) => b.age < b.life);

    /* phone: keep the action in view */
    if (t >= 0 && el.strip.scrollWidth > el.strip.clientWidth + 4) {
      if (t < 0.1) follow = el.strip.scrollLeft;
      if (follow !== null) {
        const focus = t < 2.2 ? 170 : t < SNAP - 0.6 ? 340 : t < SNAP ? 540 : t < PRESS ? ax + 30 : 1120;
        const want = clamp(focus * (el.strip.scrollWidth / 1280) - el.strip.clientWidth / 2, 0, el.strip.scrollWidth - el.strip.clientWidth);
        follow += (want - follow) * Math.min(1, dt * 4); el.strip.scrollLeft = follow;
      }
    }
    if (t >= END) { t = -1; seen(); el.strike.textContent = "Strike it again"; el.strike.removeAttribute("aria-disabled"); }
    return t >= 0 || bits.length || Math.abs(spin) > 0.05 || hop > 0 || poke > 0 || keys.some((k) => k.press > 0);
  }

  // it starts by itself once per visit; after that only when asked
  function seen() { try { sessionStorage.setItem("machine-seen", "1"); } catch (e) { /* private mode */ } }
  try { played = sessionStorage.getItem("machine-seen") === "1"; } catch (e) { /* private mode */ }

  let raf = 0, last = 0, inView = true;
  function loop(now) {
    raf = 0;
    if (!inView || document.hidden) return;
    if (now - last > 12) { // about 60 frames a second, also on faster screens
      const busy = frame(Math.min(0.04, (now - last) / 1000)); last = now;
      if (!busy && reduceMotion) return; // with reduced motion nothing moves until asked
    }
    raf = requestAnimationFrame(loop);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([en]) => { inView = en.isIntersecting; wake(); }).observe(el.hero);
  document.addEventListener("visibilitychange", wake);
  for (const ev of ["pointermove", "pointerdown", "click"]) el.hero.addEventListener(ev, wake);
  wake();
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
