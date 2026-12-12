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
  cv:       "media/Daksh_Gupta_CV.pdf"  // put your CV PDF at this path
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

/* ---------- Boot ---------- */
initCommon();
({ home: initHome, research: initResearch, music: initMusic, hobbies: initHobbies, blog: initBlog }[theme] || (() => {}))();
