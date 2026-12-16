// The eye panel (Sources/Risee/Eye/EyeView.swift) as HTML. Used by build.mjs.
const items = [
  ['left ajar', '虚掩着'],
  ['to linger', '流连，逗留'],
  ['serendipity', '意外的惊喜'],
];
const sym = {
  left: '<path d="M6 2 2.5 5.5 6 9"/>', right: '<path d="M3 2l3.5 3.5L3 9"/>',
  minus: '<path d="M1.5 5.5h6"/>', plus: '<path d="M1.5 5.5h6M4.5 2.5v6"/>',
  eye: '<path d="M1 7c2.2-3.6 9.8-3.6 12 0-2.2 3.6-9.8 3.6-12 0z"/><circle cx="7" cy="7" r="1.7" fill="currentColor"/>',
  ruler: '<path d="M1.5 9.5 9.5 1.5l3 3-8 8zM4 7l1.2 1.2M5.8 5.2 7 6.4M7.6 3.4l1.2 1.2"/>',
  clock: '<circle cx="7" cy="7" r="5.5"/><path d="M7 4v3.2l2 1.3"/>',
  gear: '<circle cx="7" cy="7" r="2"/><path d="M7 1.2v1.6M7 11.2v1.6M1.2 7h1.6M11.2 7h1.6M2.9 2.9 4 4M10 10l1.1 1.1M2.9 11.1 4 10M10 4l1.1-1.1"/>',
  xmark: '<path d="M3 3l8 8M11 3l-8 8"/>',
  hand: '<path d="M4 7.5V4a.9.9 0 0 1 1.8 0V2.8a.9.9 0 0 1 1.8 0v1a.9.9 0 0 1 1.8 0v.7a.9.9 0 0 1 1.8 0v4.3a3.6 3.6 0 0 1-3.6 3.6h-.5a3.3 3.3 0 0 1-2.7-1.4L2.6 8.3A.9.9 0 0 1 4 7.3z"/>',
  up: '<path d="M2.5 9 7 4.5 11.5 9"/>',
  speaker: '<path d="M1.5 5h2l3-2.5v9l-3-2.5h-2zM9 4.5a3.5 3.5 0 0 1 0 5M10.8 2.8a6 6 0 0 1 0 8.4"/>',
  trash: '<path d="M2.5 3.5h9M5.5 3.5V2h3v1.5M3.8 3.5l.6 8.5h5.2l.6-8.5"/>',
};
const small = (n) => `<span class="pb s"><svg viewBox="0 0 9 11" aria-hidden="true">${sym[n]}</svg></span>`;
const large = (n, label) => `<button type="button" class="pb l" aria-label="${label}"><svg viewBox="0 0 14 14" aria-hidden="true">${sym[n]}</svg></button>`;
const icon = (n, cls) => `<span class="ai ${cls}"><svg viewBox="0 0 14 14" aria-hidden="true">${sym[n]}</svg></span>`;
export function eyePanel({ theme = 'light', revealed = false } = {}) {
  const rows = items.map(([en, zh], i) => `
      <div class="entry">
        <div class="row"><span class="card"><i>${i + 1}</i><span>${en}</span></span>${icon('speaker', '')}${icon('trash', 'two')}</div>
        <div class="row"><span class="card native"><i>${i + 1}</i><span lang="zh">${zh}</span></span>${icon('speaker', '')}</div>
      </div>`).join('');
  return `<div class="eye ${theme}${revealed ? ' revealed' : ''}">
    <div class="eye-box">
      <div class="tb">
        <button type="button" class="eye-toggle" aria-pressed="${revealed}" aria-label="Blur or show text in my language"><img class="closed" src="img/eyes_closed.png" alt="" width="20" height="20"><img class="opened" src="img/eyes_opened.png" alt="" width="20" height="20"></button>
        <span class="pill">${small('left')}<span class="pl">🔤 Translate</span>${small('right')}</span>
      </div>
      <div class="tb">
        <span class="pill">${small('minus')}<span class="pl"><svg viewBox="0 0 14 14" aria-hidden="true">${sym.eye}</svg>3</span>${small('plus')}</span>
        <span class="pill">${small('minus')}<span class="pl"><svg viewBox="0 0 14 14" aria-hidden="true">${sym.ruler}</svg>≤30</span>${small('plus')}</span>
      </div>
      <div class="tb">
        <span class="pill">${large('clock', 'History')}</span><span class="pill">${large('gear', 'Settings')}</span>
        <span class="sp"></span>
        <span class="pill">${large('xmark', 'Hide')}</span><span class="pill">${large('hand', 'Move')}</span><span class="pill">${large('up', 'Hide the toolbar')}</span>
      </div>${rows}
    </div>
  </div>`;
}
