"use strict";
{
const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const rnd = (a, b) => a + Math.random() * (b - a);
const wait = ms => new Promise(r => setTimeout(r, ms));
const put = (el, html) => { el.innerHTML = html; };

/* ---------- drawings ---------- */
const EYES = `<g class="eyes"><circle cx="76" cy="112" r="10" fill="#2b0a2e"/><circle cx="124" cy="112" r="10" fill="#2b0a2e"/><circle cx="79" cy="108" r="3.6" fill="#fff"/><circle cx="127" cy="108" r="3.6" fill="#fff"/></g>`;
const BODY = `<ellipse cx="100" cy="192" rx="74" ry="9" fill="#0003"/>
<circle cx="100" cy="122" r="68" fill="#fffaf0"/>
<path d="M44 160A68 68 0 0 0 168 122Q160 172 100 176 66 176 44 160Z" fill="#f1dcc0"/>
<path d="M54 92q10-22 30-28" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="60" cy="132" rx="11" ry="7" fill="#ff9aa8"/><ellipse cx="140" cy="132" rx="11" ry="7" fill="#ff9aa8"/>${EYES}`;
const GOLLA = {
  witch: `${BODY}<path d="M84 130q16 20 32 0z" fill="#b80f2e" stroke="#2b0a2e" stroke-width="4" stroke-linejoin="round"/>
<ellipse cx="100" cy="68" rx="74" ry="15" fill="#2b0a2e"/><path d="M58 64Q84 30 88 0 92-24 128-22 112-10 118 8 124 40 142 64 100 80 58 64Z" fill="#43134a"/>
<path d="M118 8Q124 40 142 64 128 71 112 72 116 30 104-14 116-24 128-22 112-10 118 8Z" fill="#2b0a2e"/>
<path d="M62 58q38 14 76 0l5 8q-43 16-86 0z" fill="#ffc53d"/>
<g class="charm"><path d="M172 66v62" stroke="#fffaf0" stroke-width="2.5"/><ellipse cx="172" cy="100" rx="12" ry="10" fill="#ffd93b"/><path d="M172 112q16 4 14 24-16-6-14-24zM172 112q-16 4-14 24 16-6 14-24z" fill="#3fa34d"/></g>`,
  doom: `<path d="M100 14Q8 20 14 196H186Q192 20 100 14Z" fill="#17854f"/><path d="M100 14Q192 20 186 196H158Q172 70 100 14Z" fill="#0a5033"/>${BODY}
<path d="M46 88Q100 54 154 88 164 130 142 164 100 186 58 164 36 130 46 88Z" fill="#b9c3c9"/><path d="M110 68Q140 74 154 88 164 130 142 164 128 174 108 176 128 120 110 68Z" fill="#8c989f"/>
<path d="M56 104l36 8-4 14H64zM144 104l-36 8 4 14h24z" fill="#2b0a2e"/><g class="eyes"><circle cx="78" cy="117" r="5" fill="#7be04b"/><circle cx="122" cy="117" r="5" fill="#7be04b"/></g>
<path d="M74 146h52M82 139v14M94 139v14M106 139v14M118 139v14" stroke="#2b0a2e" stroke-width="4" stroke-linecap="round"/>
<g fill="#5f6b72"><circle cx="58" cy="92" r="3.5"/><circle cx="142" cy="92" r="3.5"/><circle cx="66" cy="160" r="3.5"/><circle cx="134" cy="160" r="3.5"/></g>
<circle cx="52" cy="184" r="9" fill="#ffc53d"/><circle cx="148" cy="184" r="9" fill="#ffc53d"/>`
};
document.querySelectorAll("[data-golla]").forEach(el => {
  const k = el.dataset.golla;
  put(el, `<svg viewBox="0 ${k === "witch" ? -26 : 8} 200 ${k === "witch" ? 230 : 196}" aria-hidden="true">${GOLLA[k]}</svg>`);
});

const ring = (n, r, shape) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${360 / n * i}) translate(0 ${-r})">${shape}</g>`).join("");
const ALPONA = `<svg viewBox="-300 -300 600 600" aria-hidden="true"><g fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round">
<circle r="96"/><circle r="172"/><circle r="262"/>
${ring(12, 96, '<path d="M0 0Q-26-34 0-64 26-34 0 0Z"/><circle cy="-30" r="4" fill="#fffaf0"/>')}
${ring(24, 182, '<path d="M-12 0Q0-30 12 0"/><circle cy="-32" r="4" fill="#fffaf0"/>')}
${ring(16, 216, '<path d="M0 34C-34 10-20-26 4-18 20-10 8 8 0 0"/>')}
${ring(48, 276, '<circle r="4" fill="#fffaf0"/>')}</g></svg>`;
document.querySelectorAll("[data-alpona]").forEach(el => put(el, ALPONA));

put($("pot"), `<svg viewBox="0 0 300 230" aria-hidden="true">
<g fill="#ff8a1f"><path d="M80 226q-14-26 10-44 2 16 14 14 0-20 18-30-2 22 14 26 10-14 6-28 24 16 20 34 12 2 14-12 22 18 8 40z"/></g><path d="M112 226q-6-16 12-26 4 12 14 10 6-8 6-16 20 12 14 32z" fill="#ffd93b"/>
<path d="M58 62Q8 110 44 162 78 206 150 206T256 162Q292 110 242 62Z" fill="#a8452a"/><path d="M242 62Q292 110 256 162 222 206 150 206 226 160 206 62Z" fill="#7a2b1d"/>
<g fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round"><path d="M42 128q18-22 36 0t36 0 36 0 36 0 36 0 36 0"/><path d="M62 156h.1M96 156h.1M132 156h.1M168 156h.1M204 156h.1M238 156h.1" stroke-width="9"/></g>
<ellipse cx="150" cy="60" rx="106" ry="25" fill="#c65b38"/><ellipse id="brew" cx="150" cy="58" rx="90" ry="17" fill="#7be04b"/>
<g fill="#b9f58f"><circle class="bub" cx="104" cy="54" r="11"/><circle class="bub" cx="152" cy="58" r="15" style="animation-delay:.5s"/><circle class="bub" cx="198" cy="54" r="10" style="animation-delay:.95s"/></g></svg>`);

const ITEMS = [
  ["Rosogolla", "One rosogolla. The hat guy's cousin. He volunteered.", `<ellipse cx="32" cy="50" rx="28" ry="9" fill="#d98a2b"/><circle cx="32" cy="32" r="20" fill="#fff" stroke="#e8cfa8" stroke-width="3"/><path d="M22 26q4-8 11-8" stroke="#e8cfa8" stroke-width="3" fill="none"/>`],
  ["Ilish", "Ilish, with all the kanta. This is advanced jaadu.", `<path d="M4 34Q24 8 48 30L62 18V48L48 38Q24 58 4 34Z" fill="#a9bcc9"/><path d="M4 34Q24 58 48 38L62 48V33Z" fill="#7690a1"/><circle cx="16" cy="31" r="3" fill="#2b0a2e"/><path d="M27 24q6 9 0 19M36 24q6 9 0 18" fill="none" stroke="#fff" stroke-width="2.5"/>`],
  ["Lebu lonka", "Lebu lonka, so nobody's nazar touches you.", `<path d="M32 2v26" stroke="#2b0a2e" stroke-width="2"/><ellipse cx="32" cy="22" rx="16" ry="13" fill="#ffd93b"/><path d="M30 34Q10 38 12 62 32 56 30 34ZM34 34Q54 38 52 62 32 56 34 34Z" fill="#3fa34d"/>`],
  ["Mishti doi", "Mishti doi. The spell is now 90% sugar.", `<path d="M8 22H56L48 58H16Z" fill="#a8452a"/><path d="M36 22H56L48 58H34Z" fill="#7a2b1d"/><ellipse cx="32" cy="22" rx="25" ry="9" fill="#f3c088"/><path d="M20 22q12 6 24 0" stroke="#fff" stroke-width="3" fill="none"/>`],
  ["Phuchka", "Phuchka, extra jhal. The pot is crying. Perfect.", `<circle cx="32" cy="36" r="24" fill="#e0a040"/><path d="M50 20A24 24 0 0 1 14 52Q46 54 50 20Z" fill="#b87722"/><ellipse cx="32" cy="22" rx="14" ry="7" fill="#4a5d1c"/><circle cx="28" cy="21" r="3" fill="#fffaf0"/><circle cx="37" cy="23" r="3" fill="#b80f2e"/>`]
];

/* Howrah Bridge over the Hooghly */
const hang = Array.from({ length: 23 }, (_, i) => {
  const x = 330 + i * 24.5, t = (x - 600) / 270;
  return `<path d="M${x} 172V${(140 - 84 * t * t).toFixed(1)}"/>`;
}).join("");
put($("bridge"), `<svg viewBox="0 0 1200 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<rect y="186" width="1200" height="84" fill="#3a0d3d"/><g fill="#ffb347" opacity=".55">${Array.from({ length: 26 }, (_, i) => `<rect x="${i * 48 + 8}" y="${200 + (i * 17) % 52}" width="${26 + (i * 13) % 34}" height="3" rx="2"/>`).join("")}</g>
<g fill="none" stroke="#1d0626" stroke-width="6"><path d="M0 172H1200" stroke-width="13"/><path d="M60 166Q220 140 320 42 420 140 600 140T880 42Q980 140 1140 166" stroke-width="9"/>
<path d="M306 186L316 34H326L340 186M860 186L874 34H884L896 186" stroke-width="8"/><path d="M310 70h24M308 104h28M306 138h32M866 70h24M864 104h28M862 138h32"/>
<g stroke-width="4">${hang}<path d="M120 170V154M170 170V142M220 170V122M270 170V88M930 170V88M980 170V122M1030 170V142M1080 170V154"/></g></g>
<g fill="#ffe08a">${Array.from({ length: 40 }, (_, i) => `<circle cx="${15 + i * 30}" cy="165" r="2.6"/>`).join("")}</g>
<path d="M440 226H560L540 246H462Z" fill="#1d0626"/><path d="M474 226Q500 196 528 226Z" fill="#b80f2e"/><circle cx="548" cy="219" r="4" fill="#ffe08a"/></svg>`);

/* ---------- animated lettering ---------- */
function letters(el, text, style) {
  let i = 0;
  el.setAttribute("aria-label", text);
  el.replaceChildren(...text.split(" ").flatMap(word => {
    const w = document.createElement("span");
    w.className = "w"; w.ariaHidden = "true";
    for (const ch of word) {
      const l = document.createElement("span");
      l.className = "l"; l.textContent = ch; l.style.setProperty("--i", i++);
      w.append(l);
    }
    return [w, " "];
  }));
  if (style) el.className = style;
}
document.querySelectorAll("[data-letters]").forEach(el => letters(el, el.textContent));

/* ---------- particles ---------- */
const cv = $("fx"), cx = cv.getContext("2d");
let W, H, parts = [], running = false, petals = false, sky = false, lastT = 0, nextRocket = 0, nextPetal = 0;
const size = () => {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
};
size(); addEventListener("resize", size);
const HUES = ["#ffc53d", "#fffaf0", "#ff5470", "#7be04b", "#ff8a1f"];
function burst(x, y, n, o = {}) {
  if (calm) n = Math.min(n, 12);
  for (let i = 0; i < n; i++) {
    const a = rnd(0, 6.283), s = rnd(60, o.speed || 420);
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (o.up || 0), g: o.g ?? 600, life: rnd(.7, 1.5), age: 0, r: rnd(3, o.r || 8), c: o.c || HUES[i % 5], k: o.k || "rect", rot: a });
  }
  start();
}
function firework(x, y) { // rings shaped like an alpona flower
  const c = HUES[Math.floor(rnd(0, 5))], c2 = HUES[Math.floor(rnd(0, 5))], petal = Math.floor(rnd(5, 9)), s = rnd(150, 270);
  for (let i = 0; i < 72; i++) {
    const a = i / 72 * 6.283, v = s * (.6 + .4 * Math.abs(Math.sin(a * petal / 2)));
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 70, drag: 1.1, life: rnd(1.3, 1.8), age: 0, r: 2.6, c: i % 2 ? c : c2, k: "dot" });
  }
  sound.boom(); start();
}
function start() { if (!running) { running = true; lastT = performance.now(); requestAnimationFrame(tick); } }
function tick(now) {
  const dt = Math.min((now - lastT) / 1000, .05); lastT = now;
  cx.clearRect(0, 0, W, H);
  if (sky && !calm && now > nextRocket) {
    nextRocket = now + rnd(700, 1700);
    parts.push({ x: rnd(W * .1, W * .9), y: H * .78, vx: rnd(-25, 25), vy: -H * rnd(.62, .85), g: H * .42, life: rnd(.75, 1), age: 0, r: 3, c: "#ffe08a", k: "rocket" });
  }
  if (petals && !calm && now > nextPetal) {
    nextPetal = now + 480;
    parts.push({ x: rnd(0, W), y: -20, vx: rnd(-22, 22), vy: rnd(45, 85), g: 0, life: 16, age: 0, r: rnd(6, 10), k: "shiuli", rot: rnd(0, 6), spin: rnd(-1.5, 1.5) });
  }
  parts = parts.filter(p => {
    p.age += dt;
    if (p.age > p.life || p.y > H + 40) { if (p.k === "rocket") firework(p.x, p.y); return false; }
    if (p.drag) { p.vx -= p.vx * p.drag * dt; p.vy -= p.vy * p.drag * dt; }
    p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.spin) p.rot += p.spin * dt;
    const f = 1 - p.age / p.life;
    cx.globalAlpha = p.k === "shiuli" ? .95 : Math.min(1, f * 2);
    cx.fillStyle = p.c;
    if (p.k === "rect") { cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot + p.age * 7); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore(); }
    else if (p.k === "shiuli") {
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = "#fffaf0";
      for (let i = 0; i < 6; i++) { cx.rotate(1.0472); cx.beginPath(); cx.ellipse(0, -p.r * .75, p.r * .32, p.r * .7, .35, 0, 6.283); cx.fill(); }
      cx.fillStyle = "#ff7a1a"; cx.beginPath(); cx.arc(0, 0, p.r * .3, 0, 6.283); cx.fill(); cx.restore();
    } else { cx.beginPath(); cx.arc(p.x, p.y, p.k === "puff" ? p.r * (1 + p.age * 3) : p.r, 0, 6.283); cx.fill(); }
    return true;
  });
  cx.globalAlpha = 1;
  if (parts.length || sky || petals) requestAnimationFrame(tick);
  else { running = false; cx.clearRect(0, 0, W, H); }
}

/* ---------- sound, all made in the browser ---------- */
const sound = {
  ac: null, out: null, muted: false, timer: 0,
  init() {
    if (this.ac) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ac = new AC(); this.out = this.ac.createGain(); this.out.gain.value = this.muted ? 0 : .5; this.out.connect(this.ac.destination);
    this.noise = this.ac.createBuffer(1, this.ac.sampleRate, this.ac.sampleRate);
    const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  },
  tone(f1, f2, dur, vol = .3, type = "sine", at = 0) {
    if (!this.ac) return;
    const t = this.ac.currentTime + at, o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(this.out); o.start(t); o.stop(t + dur);
  },
  hiss(dur, vol, freq, at = 0) {
    if (!this.ac) return;
    const t = this.ac.currentTime + at, s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain();
    s.buffer = this.noise; f.type = "bandpass"; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    s.connect(f).connect(g).connect(this.out); s.start(t); s.stop(t + dur);
  },
  plop() { this.tone(280, 900, .16, .35); this.hiss(.2, .25, 900, .1); },
  boing() { this.tone(180, 620, .22, .25, "triangle"); this.tone(620, 240, .25, .2, "triangle", .2); },
  boom() { this.tone(120, 38, .5, .22); this.hiss(.5, .16, 500); },
  bell() { [1244, 1866, 2790].forEach((f, i) => this.tone(f, f * .995, 1.6 - i * .4, .11 / (i + 1))); },
  shankh() { // conch
    if (!this.ac) return;
    const t = this.ac.currentTime, g = this.ac.createGain(), f = this.ac.createBiquadFilter();
    f.type = "lowpass"; f.frequency.value = 1100;
    g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.24, t + .7); g.gain.setValueAtTime(.24, t + 2.2); g.gain.linearRampToValueAtTime(.001, t + 3.1);
    for (const d of [0, 2.5]) { const o = this.ac.createOscillator(); o.type = "sawtooth"; o.frequency.setValueAtTime(290 + d, t); o.frequency.linearRampToValueAtTime(392 + d, t + .8); o.connect(f); o.start(t); o.stop(t + 3.2); }
    f.connect(g).connect(this.out);
  },
  dhak(vol) { // festival drum loop with the kansar bell
    clearInterval(this.timer); this.timer = 0;
    if (!vol) return;
    const beat = "D.ttD.t.DDttD.tt"; let i = 0;
    this.timer = setInterval(() => {
      if (document.hidden || this.ac?.state !== "running") return;
      const c = beat[i % 16];
      if (c === "D") { this.tone(150, 62, .26, .42 * vol); this.hiss(.05, .2 * vol, 1500); }
      if (c === "t") this.hiss(.07, .3 * vol, 2600);
      if (i % 4 === 0) this.tone(2350, 2330, .22, .045 * vol, "square");
      i++;
    }, 125);
  }
};
$("mute").onclick = e => {
  sound.muted = !sound.muted;
  if (sound.out) sound.out.gain.value = sound.muted ? 0 : .5;
  e.currentTarget.textContent = sound.muted ? "Sound off" : "Sound on";
  e.currentTarget.setAttribute("aria-pressed", sound.muted);
};

// Sound is on by default. Browsers keep it silent until the first tap or key, so start at the very first one.
function wake() { sound.init(); if (sound.ac && sound.ac.state !== "running") sound.ac.resume().catch(() => {}); }
wake();
for (const ev of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) addEventListener(ev, wake, { capture: true, passive: true });
sound.dhak(.45);

/* ---------- moving between scenes: a circle opens from the button ---------- */
let busy = false;
async function go(id, from) {
  if (busy) return; busy = true;
  const old = document.querySelector(".scene.on"), next = $(id);
  const b = from ? from.getBoundingClientRect() : { left: W / 2, top: H / 2, width: 0, height: 0 };
  const at = `at ${b.left + b.width / 2}px ${b.top + b.height / 2}px`;
  next.scrollTop = 0;
  petals = id === "durga" || id === "photos"; sky = id === "night";
  sound.dhak(id === "durga" ? 0 : id === "photos" || id === "night" ? 1 : .45);
  next.classList.add("on", "in");
  enter[id]?.();
  start();
  if (!calm && next.animate) await next.animate({ clipPath: [`circle(0px ${at})`, `circle(${Math.hypot(W, H)}px ${at})`] }, { duration: 850, easing: "cubic-bezier(.6,0,.3,1)" }).finished.catch(() => {});
  if (old && old !== next) old.classList.remove("on");
  next.classList.remove("in");
  busy = false;
}
const mid = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

/* 1 */
if (CONFIG.name) $("hello").textContent = CONFIG.name + "! ";
$("open").onclick = e => { sound.init(); sound.ac?.resume(); sound.boing(); burst(...mid(e.currentTarget), 50, { k: "puff", c: "#7be04b", g: -200, speed: 260, r: 16 }); go("ritual", e.currentTarget); };

/* 2 */
let used = 0;
const enter = {};
enter.ritual = () => {
  used = 0; $("cast").hidden = true; $("items").hidden = false; $("pot").className = "";
  $("brew").setAttribute("fill", "#7be04b");
  $("chant").textContent = "Put everything in the pot. No measuring, only andaaz.";
  put($("items"), ITEMS.map((it, i) => `<button class="item" type="button" data-i="${i}"><svg viewBox="0 0 64 64" aria-hidden="true">${it[2]}</svg>${it[0]}</button>`).join(""));
};
$("items").onclick = async e => {
  const b = e.target.closest(".item"); if (!b || b.disabled) return;
  b.disabled = true;
  const it = ITEMS[b.dataset.i], a = b.firstElementChild.getBoundingClientRect(), p = $("pot").getBoundingClientRect();
  const f = document.createElement("div"); f.className = "flying"; f.style.left = a.left + "px"; f.style.top = a.top + "px"; f.append(b.firstElementChild.cloneNode(true)); document.body.append(f);
  const dx = p.left + p.width / 2 - a.left - 32, dy = p.top + p.height * .2 - a.top - 32;
  sound.tone(400, 1100, .35, .12);
  if (!calm) await f.animate([{ transform: "none" }, { transform: `translate(${dx * .6}px,${dy - 130}px) rotate(260deg) scale(1.5)`, offset: .6 }, { transform: `translate(${dx}px,${dy}px) rotate(540deg) scale(.5)` }], { duration: 650, easing: "ease-in-out" }).finished;
  f.remove(); sound.plop();
  burst(p.left + p.width / 2, p.top + p.height * .22, 26, { k: "dot", c: ["#7be04b", "#ff8ac2", "#ffc53d", "#8ad8ff", "#ff5a3c"][used % 5], up: 260, speed: 260 });
  $("brew").setAttribute("fill", ["#a6e04b", "#ff8ac2", "#ffc53d", "#8ad8ff", "#ff5a3c"][used % 5]);
  $("chant").textContent = it[1];
  $("pot").className = ""; void $("pot").offsetWidth; $("pot").className = "shake";
  if (++used === ITEMS.length) {
    await wait(1500);
    $("pot").className = "boil"; $("items").hidden = true; $("cast").hidden = false;
    $("chant").textContent = "It is ready. Say the magic words loudly, even if people are around.";
  }
};
$("cast").onclick = e => { sound.boom(); sound.bell(); burst(...mid($("pot")), 90, { k: "puff", c: "#7be04b", g: -120, speed: 480, r: 20 }); go("curses", e.currentTarget); };

/* 3 */
const CURSES = [
  ["Your phuchka wala will always give one extra", "Free. Without you asking. Dark magic of the highest level.", "drop", "#0c5b3f"],
  ["Whoever steals your biryani aloo gets 99% buffering forever", "The aloo is sacred. The law is clear.", "spinin", "#b3400f"],
  ["Money will chase you like aunties asking “biye kobe?”", "Every function. Every phone call. No escape from money.", "fly", "#7a1449"],
  ["Anyone who makes you cry will step on Lego", "Daily. Barefoot. At 3 am.", "stretch", "#1f3f9e"],
  ["“Aar panch minute” of sleep will really feel like five hours", "Your alarm has also been cursed. It is scared of you now.", "drop", "#5b1450"],
  ["You are stuck with me for all of 2027", "This one has no cure. Even your own kala jaadu can't fix it.", "jelly", "#b80f2e"]
];
let ci = 0;
function showCurse() {
  const [t, s, a, bg] = CURSES[ci];
  $("curseNo").textContent = ci === CURSES.length - 1 ? "And the final curse" : `Curse number ${ci + 1}`;
  letters($("curse"), t, a); $("curseSub").textContent = s; $("curses").style.backgroundColor = bg;
  $("nextCurse").textContent = ["Curse me more", "Aro ekta", "More, I can take it", "Aro!", "Give the final one", "Accept my fate"][ci];
}
enter.curses = () => { ci = 0; showCurse(); };
$("nextCurse").onclick = e => {
  if (busy) return;
  burst(...mid(e.currentTarget), 40, { up: 300 });
  if (ci === CURSES.length - 1) { sound.bell(); return go("doom", e.currentTarget); }
  ci++; sound.boing(); showCurse();
};

/* 4 */
const MIDNIGHT = new Date(2027, 0, 1).getTime();
let ended = false;
function clock() {
  const s = Math.floor((MIDNIGHT - Date.now()) / 1000), p = n => String(n).padStart(2, "0");
  const h = Math.floor(s / 3600);
  $("clock").textContent = s > 0 ? `Real midnight in ${h}h ${p(Math.floor(s / 60) % 60)}m ${p(s % 60)}s` : "Midnight has passed. 2026 is officially history.";
}
clock(); setInterval(clock, 1000);
enter.doom = () => { ended = false; $("last").textContent = "6"; $("year").setAttribute("aria-label", "2026"); $("doomLine").textContent = "Now Doctor Golla has come to finish 2026."; $("smash").textContent = "Finish 2026"; };
$("smash").onclick = async e => {
  const btn = e.currentTarget;
  if (ended) return go("durga", btn);
  if (btn.disabled) return;
  btn.disabled = true;
  const six = $("last"), [x, y] = mid(six);
  sound.boom();
  if (!calm) {
    await six.animate([{ transform: "none" }, { transform: "rotate(-14deg)" }, { transform: "rotate(14deg)" }, { transform: "rotate(-20deg)" }, { transform: "rotate(24deg)" }], { duration: 700 }).finished;
    burst(x, y, 60, { speed: 520 });
    await six.animate([{ transform: "rotate(24deg)" }, { transform: `translate(60px,${H}px) rotate(400deg)` }], { duration: 650, easing: "cubic-bezier(.5,-.4,1,1)" }).finished;
  }
  six.textContent = "7"; sound.boing();
  if (!calm) six.animate([{ transform: `translateY(${-H}px)` }, { transform: "scale(1.35,.6)", offset: .55 }, { transform: "translateY(-30px) scale(.9,1.15)", offset: .75 }, { transform: "none" }], { duration: 850, easing: "ease-in" });
  $("year").setAttribute("aria-label", "2027");
  $("doomLine").textContent = "Happy New Year! Doctor Golla is going home to eat maach bhaat.";
  btn.textContent = "Go to 2027"; btn.disabled = false; ended = true;
};

/* 5 */
const BLESS = ["May you always have strength.", "May your home always be full of light.", "May fear never decide anything for you.", "May the people you love stay healthy and close.", "Dugga Dugga. It is said before every journey, and 2027 is yours."];
if (CONFIG.name === "Deepsikha") BLESS[4] = "Deepsikha means the flame of a lamp. So keep glowing. Dugga Dugga!";
let lit = 0;
enter.durga = () => {
  lit = 0; sound.shankh(); $("durga").style.setProperty("--lit", .5); $("toNight").hidden = true;
  $("blessLine").textContent = "The jokes stop here for a minute. Light the five diyas.";
  put($("diyas"), BLESS.map((_, i) => `<button class="diya" type="button" aria-label="Light diya ${i + 1}"><svg viewBox="0 0 62 70" aria-hidden="true"><g class="flame"><circle cx="31" cy="27" r="25" fill="#ffb02e" opacity=".22"/><path d="M31 4Q48 28 31 44 14 28 31 4Z" fill="#ff9a1f"/><path d="M31 18Q39 32 31 43 23 32 31 18Z" fill="#fff1b8"/></g><path d="M31 48v-8" stroke="#fffaf0" stroke-width="3"/><path d="M5 45H57Q52 66 31 66T5 45Z" fill="#c65b38"/><path d="M40 45H57Q52 66 31 66 42 60 40 45Z" fill="#8f3520"/><ellipse cx="31" cy="46" rx="26" ry="4.5" fill="#e88a4f"/></svg></button>`).join(""));
};
$("diyas").onclick = e => {
  const d = e.target.closest(".diya"); if (!d || d.classList.contains("lit")) return;
  d.classList.add("lit"); sound.bell();
  $("blessLine").textContent = BLESS[lit++];
  $("durga").style.setProperty("--lit", .5 + lit * .1);
  if (lit === BLESS.length) { sound.shankh(); $("toNight").hidden = false; }
};
$("toNight").onclick = e => go(CONFIG.photos.length ? "photos" : "night", e.currentTarget);

/* 6 */
$("wall").append(...CONFIG.photos.map(p => {
  const f = document.createElement("figure"), i = new Image(), c = document.createElement("figcaption");
  i.src = p.file; i.alt = p.caption || "Photo"; c.textContent = p.caption || ""; f.append(i, c); return f;
}));
$("toEnd").onclick = e => go("night", e.currentTarget);

/* 7 */
let run = 0, dodges = 0;
const NOS = ["You", "Missed me", "Too slow", "Nope", "Hing ting chhot!", "Ei je!", "Still no"];
enter.night = async () => {
  const me = ++run; dodges = 0;
  const no = $("no"); no.hidden = false; no.textContent = "You"; no.style.translate = no.style.scale = "";
  $("yes").textContent = "Ami debo!"; $("ask").className = ""; $("ask").querySelector("b").textContent = "Who is giving the first treat of 2027?";
  const el = $("letter"), full = CONFIG.message + (CONFIG.from ? " – " + CONFIG.from : "");
  el.textContent = "";
  letters($("hny"), `Happy New Year${CONFIG.name ? ", " + CONFIG.name : ""}!`, "spinin");
  await wait(1100);
  if (calm) el.textContent = full;
  else for (const ch of full) { if (me !== run) return; el.textContent += ch; await wait(/[.,]/.test(ch) ? 200 : 32); }
  if (me === run) $("ask").className = "show";
};
function dodge(e) {
  e.preventDefault();
  const no = $("no"), r = no.getBoundingClientRect(), cur = (no.style.translate || "0px 0px").split(" ").map(parseFloat);
  const hx = r.left - cur[0], hy = r.top - (cur[1] || 0);
  let x, y, tries = 0;
  do { x = rnd(12, W - r.width - 12); y = rnd(80, H - r.height - 24); } while (Math.hypot(x - r.left, y - r.top) < 150 && ++tries < 20);
  no.style.translate = `${x - hx}px ${y - hy}px`;
  no.textContent = NOS[++dodges % NOS.length]; no.style.scale = Math.max(.6, 1 - dodges * .05);
  sound.boing();
}
$("no").addEventListener("pointerenter", dodge);
$("no").addEventListener("pointerdown", dodge);
$("no").addEventListener("click", e => { if (e.detail === 0) dodge(e); }); // keyboard
$("yes").onclick = () => {
  $("no").hidden = true; $("yes").textContent = "Biryani, extra aloo";
  $("ask").querySelector("b").textContent = "Screenshot taken. The jaadu is legally binding.";
  sound.shankh();
  for (let i = 0; i < 4; i++) setTimeout(() => burst(rnd(W * .15, W * .85), rnd(H * .2, H * .5), 70, { up: 200, speed: 560 }), i * 260);
};
$("again").onclick = e => { run++; go("warn", e.currentTarget); };
}
