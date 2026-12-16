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
