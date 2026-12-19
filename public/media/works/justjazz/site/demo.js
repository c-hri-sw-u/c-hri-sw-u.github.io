// The lab's visitor at JustJazz's own page (demo.html): it plays a phrase at the trumpet now and then, with the letter
// keys, as a person would, and claps after every second answer; with ?background, nobody plays. The page cannot be touched from the lab; its paper
// follows the lab's style, sent with postMessage({ paper: 'light' | 'dark' }).
const STEPS = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI'];
const PHRASES = [
  [[4, .6], [5, .6], [6, .6], [8, 1.2]],
  [[8, .5], [7, .5], [5, .5], [4, .5], [5, 1]],
  [[3, .4], [5, .4], [7, .4], [9, .4], [8, .9]],
  [[6, .9], [6, .4], [8, .4], [10, 1.4]],
];
const key = (type, code) => dispatchEvent(new KeyboardEvent(type, { code, key: code === 'Enter' ? 'Enter' : code.slice(3).toLowerCase(), bubbles: true }));

let said = 0, next = null, phrase = null, held = null, replies = 0, clapAt = Infinity;
const AWAY = new URLSearchParams(location.search).has('background'); // music in the background: nobody plays
function tick() {
  const jj = window.justJazz;
  if (jj && !AWAY) {
    const { band } = jj, beat = jj.beatNow();
    const place = band.where(beat).in;
    next ??= band.introEnd + 2 * band.bar;
    if (place === 'tune') {
      if (!phrase && beat >= next) phrase = { notes: PHRASES[said++ % PHRASES.length], i: 0, at: Math.ceil(beat) };
      if (phrase) {
        if (held && beat >= held.off) { key('keyup', held.code); held = null; }
        if (!held && phrase.i < phrase.notes.length && beat >= phrase.at) {
          const [step, dur] = phrase.notes[phrase.i++];
          held = { code: STEPS[step], off: beat + dur * 0.85 };
          key('keydown', held.code);
          phrase.at = beat + dur;
        }
        if (!held && phrase.i >= phrase.notes.length) { phrase = null; next = beat + 6 * band.bar; }
      }
    } else if (place === 'intro' || place === 'over') next = null;
    if (band.replies !== replies) {
      replies = band.replies;
      if (replies % 2 === 0 && band.reply) clapAt = band.reply.end + 0.5;
    }
    if (beat >= clapAt) { clapAt = Infinity; key('keydown', 'Enter'); key('keyup', 'Enter'); }
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

addEventListener('message', (e) => {
  const want = e.data?.paper;
  if (want !== 'light' && want !== 'dark') return;
  for (let i = 0; i < 3 && document.documentElement.dataset.mode !== want; i++) document.getElementById('theme').click();
});
