// Fit the fixed-size demo stage to the page, play it when it comes into view, and let the eyes toggle the blur.
const fit = document.querySelector('.stage-fit');
const stage = document.querySelector('.stage');
// The blur behind the quick panel's boards: a blurred copy of the window under each one
const win = document.querySelector('.window');
for (const layer of document.querySelectorAll('.qp-blur')) {
  const ghost = win.cloneNode(true);
  ghost.classList.add('ghost');
  ghost.setAttribute('aria-hidden', 'true');
  ghost.inert = true;
  layer.append(ghost);
}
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
