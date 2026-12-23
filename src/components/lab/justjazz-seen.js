// What every JustJazz figure needs, whether or not the band plays in it. Apart from justjazz-show.js, so a figure that only
// draws (the window, the angel) does not bring the whole band with it.

/** The paper of the lab page: A is dark, B light. Calls `then` again whenever the style changes. */
export function paperOf(then) {
  const look = () => (document.documentElement.dataset.style === 'a' ? 'dark' : 'light');
  then(look());
  new MutationObserver(() => then(look())).observe(document.documentElement, { attributes: true, attributeFilter: ['data-style'] });
}

/** Run `step(dt)` once a frame while the figure is in sight (always on the map's reel, docs/work-pipeline.md 7.4). */
export function whileSeen(fig, step) {
  let before = performance.now() / 1000, visible = false;
  new IntersectionObserver((entries) => { visible = entries.at(-1).isIntersecting; }).observe(fig);
  const frame = () => {
    // A transient drawing error must not cancel every subsequent frame.
    requestAnimationFrame(frame);
    const wall = performance.now() / 1000, dt = Math.max(0, Math.min(0.05, wall - before));
    before = wall;
    // The reel reparents figures without reliably notifying IntersectionObserver.
    // A closed reel still contains .fs, but drawing at 0×0 erases the canvas.
    if (!visible && !fig.closest('.fs, .zoomer')) return;
    if (!fig.isConnected || !fig.clientWidth || !fig.clientHeight) return;
    step(dt);
  };
  requestAnimationFrame(frame);
}
