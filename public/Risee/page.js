// Fit the fixed-size demo stage to the page, play it when it comes into view, and let the eyes toggle the blur.
const fit = document.querySelector('.stage-fit');
const stage = document.querySelector('.stage');
const resize = () => stage.style.setProperty('--s', fit.clientWidth / 1136);
new ResizeObserver(resize).observe(fit);
resize();

// After the panel opens, a pointer picks an action (which only selects it), then a language (which runs it). Then
// visitors can use it: pick actions and languages, pin it, drag it by the hand, close it with X or by clicking
// elsewhere, and open it again with the keys. The rings are redrawn every frame with the app's geometry (qp.js), so
// they stretch as the boxes grow, and the language ring rolls so the picked language sits beside the action.
// The results are written here in advance; nothing is sent anywhere.
const qp = stage.querySelector('.qp');
const inBox = qp.querySelector('.box.in');
const outBox = qp.querySelector('.box.out');
const out = outBox.querySelector('span');
const pointer = stage.querySelector('.stage-cursor');
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const source = inBox.querySelector('span').textContent;
const results = {
  '🔤 Translate': {
    '简体中文': '每一个陌生的单词，都是一扇虚掩的小门。有些门后什么也没有，有些却通向一整个你从不知道的房间。',
    'English': source,
    '日本語': '知らない単語は、どれも少しだけ開いた小さな扉だ。どこにも通じない扉もあれば、知らなかった部屋へと続く扉もある。',
  },
  '🚀 Summarize': {
    '简体中文': '每个生词都可能为你打开一个新世界。',
    'English': 'Every new word might open up something you never knew.',
    '日本語': '新しい単語は、未知の世界への入口になりうる。',
  },
  '💅 Polish': {
    '简体中文': '每个陌生的词，都是一扇半掩的门。有的门后空无一物，有的却通向一间你从未知晓的房间。',
    'English': 'Every unfamiliar word is a door left slightly ajar. Some lead nowhere; others open onto a room you never knew was there.',
    '日本語': '見知らぬ言葉はどれも、半ば開いた扉のようなもの。行き止まりの扉もあれば、思いもよらない部屋へと開く扉もある。',
  },
};
const fresh = () => ({ output: 0, outputH: 40, action: null, language: null, langOffset: null, pressed: null });
const state = { ...fresh(), pinned: false, inputH: 40 };
let langLength = 1;
const render = () => {
  state.inputH = inBox.offsetHeight;
  const r = RiseeQP.drawPanel(state);
  langLength = r.langLength;
  qp.querySelector('.qp-rings').outerHTML = r.svg;
  qp.style.height = r.height + 'px';
  if (state.pressed) qp.querySelector(`.cap[data-label="${state.pressed}"], .cap[data-tool="${state.pressed}"]`)?.classList.add('pressed');
  outBox.style.top = 84 + state.inputH + 7 + 'px';
  outBox.style.height = state.outputH + 'px';
  outBox.style.alignItems = 'flex-start';
  outBox.style.opacity = state.output;
  outBox.style.clipPath = `inset(0 0 ${((1 - state.output) * 100).toFixed(1)}% 0 round 20px)`;
};
const measure = (text) => {          // the output box's height for this text
  const keep = out.textContent, keepH = outBox.style.height;
  outBox.style.height = ''; out.textContent = text;
  const hh = outBox.offsetHeight;
  out.textContent = keep; outBox.style.height = keepH;
  return hh;
};
// The language ring's start when it sits by the current action
const restingOffset = () => RiseeQP.drawPanel({ ...state, langOffset: null }).langOffset;
let tween = 0;
const animate = (to, ms, done) => {
  cancelAnimationFrame(tween);
  const from = {};
  for (const k of Object.keys(to)) from[k] = k === 'langOffset' ? (state.langOffset ?? restingOffset()) : state[k];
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
  out.lang = { '简体中文': 'zh', 'English': 'en', '日本語': 'ja' }[state.language];
  if (reduced()) { out.textContent = text; return; }
  let i = 0; out.textContent = '';
  typing = setInterval(() => { out.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(typing); }, Math.min(40, 1600 / text.length));
};
// Roll the language ring after a change to the action or the language
const roll = (change) => {
  const fromOffset = restingOffset();
  change();
  const to = { langOffset: restingOffset() };
  state.langOffset = fromOffset;
  return to;
};
const pick = (kind, label) => {
  if (kind === 'process') {        // choosing an action only selects it
    if (label === state.action) return;
    animate(roll(() => { state.action = label; }), 450);
    return;
  }
  const to = roll(() => { state.language = label; });   // choosing a language runs the action
  if (!state.action) { animate(to, 450); return; }
  const text = results[state.action][label];
  clearInterval(typing); out.textContent = '';
  to.output = 1; to.outputH = measure(text);
  animate(to, 450, () => typeOut(text));
};
const press = (name) => { state.pressed = name; render(); setTimeout(() => { state.pressed = null; render(); }, 140); };

// Closing and opening again
const isOpen = () => !qp.classList.contains('closed');
const close = () => { stopPointer(); clearInterval(typing); qp.classList.add('closed'); };
const open = () => {
  cancelAnimationFrame(tween); clearInterval(typing); out.textContent = '';
  Object.assign(state, fresh());
  render();
  qp.classList.remove('closed');
  if (!reduced()) qp.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
};
const keycaps = [...stage.querySelectorAll('.keys kbd')];
const pressKeys = () => keycaps.forEach((k, i) => k.animate(
  [{}, { transform: 'translateY(2px)', background: '#EDEDEA', borderBottomWidth: '1px' }, {}],
  { duration: 250, delay: i * 120 }));
stage.querySelector('.keys').addEventListener('click', (e) => { e.stopPropagation(); stopPointer(); pressKeys(); setTimeout(open, 450); });
addEventListener('keydown', (e) => {   // the real shortcut, ⇧⌥Space, while the demo is on screen
  if (e.code !== 'Space' || !e.shiftKey || !e.altKey) return;
  const r = stage.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  e.preventDefault(); stopPointer(); pressKeys(); setTimeout(open, 450);
});
stage.addEventListener('click', (e) => {   // a click anywhere else closes it, unless it is pinned
  if (!isOpen() || state.pinned || e.composedPath().includes(qp)) return;   // (the capsule clicked may be redrawn by now)
  close();
});

// The capsules: actions, languages, pin, drag, close
qp.addEventListener('click', (e) => {
  const cap = e.target.closest('.cap');
  if (!cap) return;
  stopPointer();
  if (cap.dataset.pick) { press(cap.dataset.label); pick(cap.dataset.pick, cap.dataset.label); }
  else if (cap.dataset.tool === 'pin') { state.pinned = !state.pinned; render(); }
  else if (cap.dataset.tool === 'close') close();
});
qp.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('[data-tool="drag"]')) return;
  e.preventDefault(); stopPointer();
  const s = parseFloat(getComputedStyle(stage).getPropertyValue('--s')) || 1;
  const x = qp.offsetLeft, y = qp.offsetTop, px = e.clientX, py = e.clientY;
  qp.classList.add('dragging');
  const move = (m) => {
    qp.style.left = Math.min(1136 - 300, Math.max(-200, x + (m.clientX - px) / s)) + 'px';
    qp.style.top = Math.min(740 - 160, Math.max(-60, y + (m.clientY - py) / s)) + 'px';
  };
  const up = () => { qp.classList.remove('dragging'); removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
  addEventListener('pointermove', move); addEventListener('pointerup', up);
});

// The guided run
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
  Object.assign(state, fresh(), { pinned: false });
  qp.style.left = qp.style.top = '';
  qp.classList.remove('closed');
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
  later(7900, () => moveTo('🚀 Summarize', 700));
  later(8750, () => click('process', '🚀 Summarize'));
  later(9500, () => moveTo('English', 700));
  later(10350, () => click('language', 'English'));
  later(12300, () => { pointer.style.opacity = 0; });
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

// Actions: the same selection through each action. It steps through them until a visitor picks one.
const actDemo = document.querySelector('.act-demo');
if (actDemo) {
  const actions = [
    ['r0i0', 'Translate the text into 简体中文.', '每一个陌生的单词，都是一扇虚掩的小门。', 'zh'],
    ['r0i1', 'Sum up the text in one short sentence.', 'New words open new doors.'],
    ['r0i2', 'Make the text clearer and more natural. Keep its meaning.', 'Each unfamiliar word is a door left slightly open.'],
    ['r0i3', 'Explain what the text means, in plain words.', 'It’s a metaphor: every new word is a small chance to discover something, if you choose to look it up.'],
    ['r0i4', 'Write a short, friendly reply to the text.', 'Love this. I’m going to start keeping a list of my doors.'],
    ['r0i5', 'Pick the hardest word. Give its meaning and an example.', 'ajar (adj.): slightly open. “She left the door ajar so the cat could get in.”', 'en', true],
  ];
  const promptEl = actDemo.querySelector('.act-prompt .t'), ownEl = actDemo.querySelector('.act-prompt .own');
  const resultBox = actDemo.querySelector('.act-result'), resultEl = resultBox.querySelector('.t');
  const historyEl = actDemo.querySelector('.act-history'), countEl = historyEl.querySelector('b');
  let count = 0, flyTimer = 0;
  // Every result is kept: a copy of it drops into History
  const collect = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { countEl.textContent = ++count; return; }
    const from = resultEl.getBoundingClientRect(), to = historyEl.getBoundingClientRect();
    const fly = document.createElement('div');
    fly.className = 'act-fly'; fly.textContent = resultEl.textContent; fly.lang = resultEl.lang;
    fly.style.left = from.left + 'px'; fly.style.top = from.top + 'px';
    document.body.append(fly);
    const dx = to.left + to.width / 2 - from.left - fly.offsetWidth / 2, dy = to.top + to.height / 2 - from.top - fly.offsetHeight / 2;
    fly.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px, ${dy}px) scale(.2)`, opacity: .3 }],
      { duration: 650, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => {
      fly.remove();
      countEl.textContent = ++count;
      historyEl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 250 });
    };
  };
  let current = -1, auto = 0;
  const show = (n) => {
    current = n;
    const [key, prompt, result, lang = 'en', own = false] = actions[n];
    for (const el of actDemo.querySelectorAll('.act-chain .k')) {
      const on = el.classList.contains(key);
      el.setAttribute('fill', el.tagName === 'text' ? (on ? '#fff' : '#333') : (on ? '#1A1A1A' : '#fff'));
    }
    promptEl.textContent = prompt;
    ownEl.hidden = !own;
    resultEl.textContent = result; resultEl.lang = lang;
    resultBox.classList.remove('fresh'); void resultBox.offsetWidth; resultBox.classList.add('fresh');
    clearTimeout(flyTimer); flyTimer = setTimeout(collect, 900);
  };
  const start = () => { if (!auto && !matchMedia('(prefers-reduced-motion: reduce)').matches) auto = setInterval(() => show((current + 1) % actions.length), 3200); };
  const stop = () => { clearInterval(auto); auto = 0; };
  let shown = false;
  new IntersectionObserver((e) => {
    if (e[0].isIntersecting && !shown) { shown = true; show(0); }
    if (e[0].isIntersecting && auto !== -1) start(); else if (auto !== -1) stop();
  }, { threshold: 0.4 }).observe(actDemo);
  actDemo.querySelector('.act-chain').addEventListener('click', (e) => {
    const k = [...e.target.classList].find((c) => /^r\di\d$/.test(c));
    if (!k) return;
    stop(); auto = -1;   // a visitor took over
    show(actions.findIndex((a) => a[0] === k));
  });
}

// Links that open a tab of the tour, such as "+ Your own action"
for (const link of document.querySelectorAll('a[data-tab]')) {
  link.addEventListener('click', () => { const tab = document.getElementById(link.dataset.tab); if (tab) select(tab); });
}
