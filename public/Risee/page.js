// Fit the fixed-size demo stage to the page, play it when it comes into view, and let the eyes toggle the blur.
const fit = document.querySelector('.stage-fit');
const stage = document.querySelector('.stage');
const resize = () => stage.style.setProperty('--s', fit.clientWidth / 1136);
new ResizeObserver(resize).observe(fit);
resize();

// After the panel opens, a pointer picks an action (which only selects it), then a language (which runs it); then
// visitors can click them too. The rings are redrawn every frame with the app's geometry (qp.js), so when the output
// box opens they stretch with the panel, and the language ring rolls to sit beside the chosen action.
// The results are written here in advance; nothing is sent anywhere.
const qp = stage.querySelector('.qp');
const outBox = qp.querySelector('.box.out');
const out = outBox.querySelector('span');
const pointer = stage.querySelector('.stage-cursor');
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const results = {
  '🔤 Translate': { '简体中文': '每一个陌生的单词，都是一扇虚掩的小门。', '日本語': '知らない単語は、少し開いた小さな扉だ。' },
  '🚀 Summarize': { '简体中文': '生词是通往新知的门。', '日本語': '知らない単語は、新しい世界への扉。' },
  '💅 Polish': { '简体中文': '每个陌生的词，都是一扇半掩的小门。', '日本語': '見知らぬ言葉はどれも、そっと開いた小さな扉。' },
};
const state = { output: 0, action: null, language: null, langOffset: null, pressed: null };
let langLength = 1;
const render = () => {
  const r = RiseeQP.drawPanel(state);
  langLength = r.langLength;
  qp.querySelector('.qp-rings').outerHTML = r.svg;
  if (state.pressed) qp.querySelector(`.cap[data-label="${state.pressed}"]`)?.classList.add('pressed');
  outBox.style.opacity = state.output;
  outBox.style.clipPath = `inset(0 0 ${((1 - state.output) * 100).toFixed(1)}% 0 round 20px)`;
};
// The language ring's start when it sits under the current action
const restingOffset = () => RiseeQP.drawPanel({ ...state, langOffset: null }).langOffset;
let tween = 0;
const animate = (to, ms, done) => {
  cancelAnimationFrame(tween);
  const from = { output: state.output, langOffset: state.langOffset ?? restingOffset() };
  if (to.langOffset != null) {   // roll the shorter way round
    let d = (to.langOffset - from.langOffset) % langLength;
    if (d > langLength / 2) d -= langLength; if (d < -langLength / 2) d += langLength;
    to = { ...to, langOffset: from.langOffset + d };
  }
  const t0 = performance.now();
  const step = (now) => {
    const k = reduced() ? 1 : Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
    for (const key of Object.keys(to)) state[key] = from[key] + (to[key] - from[key]) * e;
    render();
    if (k < 1) tween = requestAnimationFrame(step); else { state.langOffset = null; render(); done?.(); }
  };
  tween = requestAnimationFrame(step);
};
let typing = 0;
const typeOut = (text) => {
  clearInterval(typing);
  out.lang = state.language === '日本語' ? 'ja' : 'zh';
  if (reduced()) { out.textContent = text; return; }
  let i = 0; out.textContent = '';
  typing = setInterval(() => { out.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(typing); }, 40);
};
const pick = (kind, label) => {
  if (kind === 'process') {        // choosing an action only selects it; the language ring rolls over to it
    if (label === state.action) return;
    const fromOffset = restingOffset();
    state.action = label;
    const target = restingOffset();
    state.langOffset = fromOffset;
    animate({ langOffset: target }, 450);
    return;
  }
  // choosing a language runs the action; the ring rolls so that language sits beside the action
  const fromOffset = restingOffset();
  state.language = label;
  const to = { langOffset: restingOffset() };
  state.langOffset = fromOffset;
  if (!state.action) { animate(to, 450); return; }
  const text = results[state.action][label];
  if (state.output < 1) { out.textContent = ''; to.output = 1; }
  animate(to, 450, () => typeOut(text));
};
const press = (label) => { state.pressed = label; render(); setTimeout(() => { state.pressed = null; render(); }, 140); };
qp.addEventListener('click', (e) => {
  const cap = e.target.closest('.cap');
  if (!cap) return;
  stopPointer(); pick(cap.dataset.pick, cap.dataset.label);
});
let timers = [];
const later = (ms, fn) => timers.push(setTimeout(fn, ms));
const capPoint = (label) => {           // the capsule's centre, in stage pixels
  const b = qp.querySelector(`.cap[data-label="${label}"]`).getBBox();
  return { x: qp.offsetLeft + b.x + b.width / 2, y: qp.offsetTop + b.y + b.height / 2 };
};
const moveTo = (label, ms) => { const p = capPoint(label); pointer.style.transitionDuration = `.25s, ${ms}ms`; pointer.style.transform = `translate(${p.x - 5}px, ${p.y - 3}px)`; };
function stopPointer() { timers.forEach(clearTimeout); timers = []; pointer.style.opacity = 0; }
const reset = () => {
  stopPointer(); clearInterval(typing); cancelAnimationFrame(tween); out.textContent = '';
  Object.assign(state, { output: 0, action: null, language: null, langOffset: null, pressed: null });
  render();
};
const click = (kind, label) => { press(label); pick(kind, label); };
const tour = () => {
  if (reduced()) { pick('process', '🔤 Translate'); pick('language', '简体中文'); return; }
  const a = capPoint('🔤 Translate');
  pointer.style.transition = 'none';
  pointer.style.transform = `translate(${a.x + 140}px, ${a.y - 90}px)`;
  void pointer.offsetWidth; pointer.style.transition = '';
  later(2500, () => { pointer.style.opacity = 1; moveTo('🔤 Translate', 700); });
  later(3350, () => click('process', '🔤 Translate'));
  later(4100, () => moveTo('简体中文', 700));
  later(4950, () => click('language', '简体中文'));
  later(7000, () => moveTo('日本語', 700));
  later(7850, () => click('language', '日本語'));
  later(9900, () => { pointer.style.opacity = 0; });
};
const play = () => { reset(); stage.classList.remove('play'); void stage.offsetWidth; stage.classList.add('play'); tour(); };
render();
new IntersectionObserver((entries, observer) => {
  if (entries.some((e) => e.isIntersecting)) { play(); observer.disconnect(); }
}, { threshold: 0.4 }).observe(stage);
document.querySelector('.replay').addEventListener('click', play);

for (const button of document.querySelectorAll('.eye-toggle')) {
  button.addEventListener('click', () => {
    const eye = button.closest('.eye');
    const revealed = eye.classList.toggle('revealed');
    button.setAttribute('aria-pressed', String(revealed));
  });
}

// The tour of Risee's windows: tabs, with arrow keys between them
const tabList = [...document.querySelectorAll('.tour-tabs [role="tab"]')];
const select = (tab) => {
  for (const t of tabList) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }
};
tabList.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', (e) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = tabList[(i + step + tabList.length) % tabList.length];
    select(next);
    next.focus();
  });
});

// The eye panel docking (EyePlacement): dragged by its eyes to the screen edge, dropped, folded into a pair of
// eyes; it opens under the pointer and folds when the pointer leaves. One loop, driven frame by frame so the
// pointer and the panel move as one.
const screen = document.querySelector('.dock-screen');
if (screen) {
  const panel = screen.querySelector('.dock-panel');
  const tab = screen.querySelector('.dock-tab');
  const cursor = screen.querySelector('.dock-cursor');
  const grab = { x: 22, y: 16 };                         // the eyes in the panel's toolbar
  const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const LOOP = 6.4;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let start = performance.now();
  let visible = false;
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) start = performance.now(); }).observe(screen);

  const frame = (now) => {
    requestAnimationFrame(frame);
    if (!visible) return;
    const W = screen.clientWidth;
    const startX = 36, dockX = W - 216;                   // docked: the panel's box flush with the edge
    const tabPoint = { x: W - 20, y: 44 + 24 };
    const away = { x: W - 190, y: 230 };
    let t = reduce.matches ? 2.2 : (Math.max(0, now - start) / 1000) % LOOP;

    let px, panelOn, tabOn, cx, cy, grabbing = false, reset = false;
    if (t < 0.4) {                                        // grab
      px = startX; panelOn = 1; tabOn = 0; cx = startX + grab.x; cy = 44 + grab.y; grabbing = t > 0.25;
    } else if (t < 1.7) {                                 // drag to the edge, pointer and panel together
      px = lerp(startX, dockX, ease(seg(t, 0.4, 1.7))); panelOn = 1; tabOn = 0; cx = px + grab.x; cy = 44 + grab.y; grabbing = true;
    } else if (t < 2.0) {                                 // drop: it folds into the eyes, quickly
      px = dockX; const f = seg(t, 1.75, 1.93); panelOn = 1 - f; tabOn = f; cx = px + grab.x; cy = 44 + grab.y;
    } else if (t < 3.6) {                                 // the pointer wanders off, then comes back to the eyes
      px = dockX; panelOn = 0; tabOn = 1;
      const out = ease(seg(t, 2.0, 2.7)), back = ease(seg(t, 2.9, 3.6));
      const from = { x: dockX + grab.x, y: 44 + grab.y };
      cx = back > 0 ? lerp(away.x, tabPoint.x, back) : lerp(from.x, away.x, out);
      cy = back > 0 ? lerp(away.y, tabPoint.y, back) : lerp(from.y, away.y, out);
    } else if (t < 4.9) {                                 // under the pointer it opens
      px = dockX; const f = seg(t, 3.6, 3.78); panelOn = f; tabOn = 1 - f;
      const m = ease(seg(t, 3.9, 4.6)); cx = lerp(tabPoint.x, W - 110, m); cy = lerp(tabPoint.y, 130, m);
    } else if (t < 5.6) {                                 // the pointer leaves and it folds again
      px = dockX; const m = ease(seg(t, 4.9, 5.4)); cx = lerp(W - 110, away.x - 60, m); cy = lerp(130, away.y + 20, m);
      const f = seg(t, 5.15, 5.33); panelOn = 1 - f; tabOn = f;
    } else {                                              // rest, then start again
      const r = seg(t, 6.1, 6.4); px = r > 0 ? startX : dockX; panelOn = r; tabOn = 1 - r; reset = r > 0;
      const m = ease(seg(t, 5.8, 6.4)); cx = lerp(away.x - 60, startX + grab.x, m); cy = lerp(away.y + 20, 44 + grab.y, m);
    }
    if (reduce.matches) { cursor.style.opacity = 0; }
    const s = reset ? 1 : 0.12 + 0.88 * panelOn;         // folds into the eyes at the edge (a reset only fades in)
    panel.style.transform = `translateX(${px}px) scale(${s})`;
    panel.style.opacity = panelOn;
    tab.style.opacity = tabOn;
    cursor.style.transform = `translate(${cx - 4}px, ${cy - 3}px)`;
    cursor.classList.toggle('grabbing', grabbing);
  };
  requestAnimationFrame(frame);
}

// For language learners: the pointer clicks the eyes to show the text in your language, then clicks again to blur it.
const learn = document.querySelector('.learn-demo');
if (learn) {
  const eye = learn.querySelector('.eye');
  const button = learn.querySelector('.eye-toggle');
  const cursor = learn.querySelector('.learn-cursor');
  const cap = document.querySelector('.learn-cap');
  const card = learn.querySelectorAll('.card.native')[1] || learn.querySelector('.card.native');
  const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const local = (el) => { let x = 0, y = 0; for (let n = el; n && n !== learn; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y }; };
  const LOOP = 6;
  let start = performance.now(), visible = false, stopped = false, lastRevealed = null;
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) start = performance.now(); }, { threshold: 0.3 }).observe(learn);
  const setRevealed = (on) => {
    if (on === lastRevealed) return;
    lastRevealed = on;
    eye.classList.toggle('revealed', on);
    button.setAttribute('aria-pressed', String(on));
    cap.textContent = on ? 'Eyes open: check yourself' : 'Eyes closed: recall first';
  };
  // A real click takes over from the animation
  button.addEventListener('click', (e) => {
    if (!e.isTrusted) return;
    stopped = true; cursor.style.display = 'none'; button.classList.remove('pressed');
    lastRevealed = eye.classList.contains('revealed');
    cap.textContent = lastRevealed ? 'Eyes open: check yourself' : 'Eyes closed: recall first';
  });
  const frame = (now) => {
    if (stopped) return;
    requestAnimationFrame(frame);
    if (!visible) return;
    const b = local(button), c = local(card);
    const at = { x: b.x + 11, y: b.y + 11 };                       // the eyes
    const read = { x: c.x + card.offsetWidth * 0.6, y: c.y + 10 };  // a line in your language
    const rest = { x: learn.offsetWidth + 18, y: learn.offsetHeight * 0.7 };      // just off the panel
    const t = matchMedia('(prefers-reduced-motion: reduce)').matches ? -1 : (Math.max(0, now - start) / 1000) % LOOP;
    if (t < 0) { cursor.style.display = 'none'; setRevealed(false); return; }
    let p;
    if (t < 1.0) p = { x: lerp(rest.x, at.x, ease(seg(t, 0.2, 1.0))), y: lerp(rest.y, at.y, ease(seg(t, 0.2, 1.0))) };
    else if (t < 1.6) p = at;
    else if (t < 3.0) { const m = ease(seg(t, 1.6, 2.3)); p = { x: lerp(at.x, read.x, m), y: lerp(at.y, read.y, m) }; }
    else if (t < 4.2) { const m = ease(seg(t, 3.0, 3.7)); p = { x: lerp(read.x, at.x, m), y: lerp(read.y, at.y, m) }; }
    else { const m = ease(seg(t, 4.6, 5.6)); p = { x: lerp(at.x, rest.x, m), y: lerp(at.y, rest.y, m) }; }
    const press = (t > 1.1 && t < 1.25) || (t > 3.9 && t < 4.05);
    button.classList.toggle('pressed', press);
    setRevealed(t >= 1.25 && t < 4.05);
    cursor.style.transform = `translate(${p.x - 4}px, ${p.y - 2}px)${press ? ' scale(.9)' : ''}`;
  };
  requestAnimationFrame(frame);
}
