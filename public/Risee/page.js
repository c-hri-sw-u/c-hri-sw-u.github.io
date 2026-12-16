// Fit the fixed-size demo stage to the page, play it when it comes into view, and let the eyes toggle the blur.
const fit = document.querySelector('.stage-fit');
const stage = document.querySelector('.stage');
const resize = () => stage.style.setProperty('--s', fit.clientWidth / 1136);
new ResizeObserver(resize).observe(fit);
resize();

const play = () => { stage.classList.remove('play'); void stage.offsetWidth; stage.classList.add('play'); };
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
