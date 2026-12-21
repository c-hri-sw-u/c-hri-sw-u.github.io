// The glue for JustJazz's figures: JustJazz's own band, stage and light (./justjazz, copied from its repo) playing a
// set in a figure, silently, on the figure's own clock. It does what the site's main.js does for the picture, and
// nothing for the sound. Each figure (JustJazz*.astro) starts one with the parts it wants.
//
//   const show = play(fig, { page, stage, light, title, visitor, room, width });
//
// - page: the element drawn at `width` px wide and scaled to the figure (its height is set in CSS); none for a figure that draws itself.
// - stage, light: the two canvases (stage null: the band plays unseen, e.g. under keys alone). title: an element for the name of the tune, if any.
// - lit: the light on whoever has the floor even without the room (it is on with the room).
// - room: true for the stage as it is once the music is on (the signs under each, the window, the line along the
//   bottom); false for the four instruments alone, as before the music.
// - visitor: true for a scripted visitor at the trumpet, who plays a phrase now and then.
// Returns { band, stage, talk, beatNow, clock, on, press, release, listen }, so a figure can do more with it:
// on({ frame(beat, now), hit(e, now), key(step, on) }) is called as things happen; press(step, odd) and release() play
// as the visitor (the script steps aside for a while); listen() turns the sound on, which a browser allows only after
// the reader has pressed or clicked something.

import { Band, KIT } from './justjazz/band.js';
import { Setlist } from './justjazz/tune.js';
import { Stage, LOOK } from './justjazz/stage.js';
import { Light } from './justjazz/light.js';
import { Talk } from './justjazz/talk.js';
import { Sound } from './justjazz/audio.js';

export { LOOK };
const AHEAD = 0.12; // seconds decided in advance, as on the site
// The visitor's phrases: steps of the scale (0 is the lowest key), with how long each is held, in beats.
const PHRASES = [
  [[4, .6], [5, .6], [6, .6], [8, 1.2]],
  [[8, .5], [7, .5], [5, .5], [4, .5], [5, 1]],
  [[3, .4], [5, .4], [7, .4], [9, .4], [8, .9]],
  [[6, .9], [6, .4], [8, .4], [10, 1.4]],
];

/** The paper of the lab page: A is dark, B light. Calls `then` again whenever the style changes. */
export function paperOf(then) {
  const look = () => (document.documentElement.dataset.style === 'a' ? 'dark' : 'light');
  then(look());
  new MutationObserver(() => then(look())).observe(document.documentElement, { attributes: true, attributeFilter: ['data-style'] });
}

/** Draw `page` at `width` px and scale it to the figure. */
export function scaleTo(fig, page, width) {
  const fit = () => { page.style.transform = `scale(${fig.clientWidth / width})`; };
  fit();
  new ResizeObserver(fit).observe(fig);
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

export function play(fig, { page, stage: stageCanvas, light: lightCanvas, title, visitor = false, room = true, lit = room, width = 1280, first = 'rhythm', skip = true }) {
  let away = false; // music in the background (show.background)
  const stage = new Stage(stageCanvas ?? document.createElement('canvas')); // without one, the band plays unseen
  const light = lightCanvas ? new Light(lightCanvas) : null;
  paperOf((look) => {
    stage.paper(look);
    fig.style.setProperty('--jj-paper', LOOK.paper);
    fig.style.setProperty('--jj-ink', LOOK.ink);
  });
  if (page) scaleTo(fig, page, width);

  const setlist = new Setlist({ first });
  const hooks = [];
  let band, talk, tune, SPB, TOP, origin, seen, nextAt, phraseAt, phrase, held, said, sound = null, reader = -Infinity;
  // The figure's own clock: it runs only while frames are drawn, so a hidden tab or a page scrolled past pauses the band.
  let time = 0;
  const clock = () => time;
  const beatNow = () => (clock() - origin) / SPB;

  function begin(firstTune) {
    if (firstTune) talk = null;
    tune = setlist.next();
    if (firstTune) band = new Band({ tune });
    SPB = 60 / tune.bpm;
    TOP = band.play(tune, firstTune ? 0 : beatNow());
    let from = TOP;
    if (firstTune && skip) {
      // Nobody waits for a picture: the first tune is played through its introduction unseen, and shown from there.
      from = TOP + band.intros - tune.bar;
      for (let b = TOP; b < from; b += 0.25) { band.advance(b, b + 0.25); band.take(b, b + 0.25); band.takeCuts(); band.takeNews(); }
    }
    origin = clock() + (firstTune ? 0 : 0.3) - from * SPB;
    talk ??= new Talk();
    talk.clear(from);
    talk.bar = tune.bar;
    if (room) {
      stage.talk = talk;
      stage.seats = true;
      stage.room = 1;
      stage.arrange();
    }
    stage.mine = 'horn';
    stage.window.blue = tune.id === 'blues';
    if (title) title.textContent = tune.title;
    seen = [];
    nextAt = Infinity;
    held = null;
    phrase = null;
    said = 0;
    phraseAt = TOP + band.intros + (firstTune ? 1 : 2) * tune.bar; // a little into the tune
  }

  /** The visitor presses a key: `step` of the scale, `odd` a semitone off. One note at a time, at the trumpet. */
  function press(step, odd = false) {
    const beat = beatNow(), now = clock();
    if (held) release();
    const midi = band.userOn(beat, step, odd, 'v');
    const { n } = band.down.get('v');
    talk.play({ inst: 'horn', midi, row: step, beat, odd, n });
    stage.blow(midi, now, Infinity, true);
    sound?.userOn('horn', midi, 'v');
    held = { n, step, off: Infinity };
    for (const h of hooks) h.key?.(step, true);
    return held;
  }
  function release() {
    if (!held) return;
    const beat = beatNow();
    band.userOff(beat, 'v');
    talk.release(beat, held.n);
    stage.hush(clock());
    sound?.userOff('v');
    for (const h of hooks) h.key?.(held.step, false);
    held = null;
  }

  // The visitor: a phrase now and then, while the tune is on; not while the reader plays, nor soon after.
  function play(beat) {
    if (band.where(beat).in !== 'tune' || clock() - reader < 6) return;
    if (!phrase && beat >= phraseAt) phrase = { notes: PHRASES[said++ % PHRASES.length], i: 0, at: Math.ceil(beat) };
    if (!phrase) return;
    if (held && beat >= held.off) release();
    if (!held && phrase.i < phrase.notes.length && beat >= phrase.at) {
      const [step, dur] = phrase.notes[phrase.i++];
      press(step).off = beat + dur * 0.85;
      phrase.at = beat + dur;
    }
    if (!held && phrase.i >= phrase.notes.length) {
      phrase = null;
      phraseAt = beat + 6 * tune.bar; // the band answers, then plays on a while
    }
  }

  function pump() {
    const now = clock(), beat = beatNow();
    if (beat >= band.over && nextAt === Infinity) nextAt = now + 3.5; // the room claps, then the next one
    if (now >= nextAt) { begin(false); return; }
    if (visitor) play(beat);
    const until = beat + AHEAD / SPB;
    band.advance(beat, until);
    for (const tag of band.takeCuts()) {
      sound?.cut(tag);
      talk.cut(tag, beat);
      if (tag === 'solo' || tag === 'reply') stage.hush(now);
      seen = seen.filter((s) => s.e.tag !== tag);
    }
    for (const e of band.take(beat, until)) {
      const at = Math.max(now, origin + e.beat * SPB);
      if (sound?.running) sound.play(e, sound.ctx.currentTime + (at - now) + 0.03, e.dur * SPB);
      seen.push({ e, at });
    }
    band.takeNews();
  }

  let thrown = 0;
  begin(true);
  whileSeen(fig, (dt) => {
    time += dt;
    pump();
    const now = clock(), beat = beatNow();
    const later = [];
    for (const s of seen) {
      if (s.at > now) later.push(s);
      else if (now - s.at < 0.3) { stage.hit(s.e, now, s.e.dur * SPB); talk.hear(s.e, KIT.indexOf(s.e.hit)); for (const h of hooks) h.hit?.(s.e, now); }
    }
    seen = later;
    if (room && nextAt !== Infinity && now < nextAt - 1 && now > thrown) { stage.toss(); thrown = now + 0.12; }
    stage.window.thrill = band.where(beat).in !== 'over' ? band.thrill(beat) : 0;
    const leader = band.leader(beat);
    if (stageCanvas) stage.frame(now, dt, leader, beat);
    light?.frame(now, dt, { fit: stage.fit, view: room ? stage.view : null, room: room ? stage.room : lit ? 1 : 0, leader, look: stage.look, ink: LOOK.ink, colours: LOOK, christmas: false, background: away, calm: stage.calm });
    for (const h of hooks) h.frame?.(beat, now);
  });

  return {
    get band() { return band; }, get talk() { return talk; }, get tune() { return tune; }, stage, beatNow, clock,
    on: (hook) => hooks.push(hook),
    restart: () => { if (held) release(); begin(true); },
    clap() {
      const beat = beatNow(), liked = band.praise(beat);
      band.cheer(0.5);
      if (liked) talk.love(liked, beat);
      for (let i = 0; i < 14; i++) setTimeout(() => stage.toss(), i * 90);
      return liked;
    },
    press: (step, odd) => { reader = clock(); phrase = null; return press(step, odd); },
    release: () => { reader = clock(); release(); },
    listen() {
      sound ??= new Sound();
      if (!sound.running) sound.ctx.resume().catch(() => {});
      return sound;
    },
    get sound() { return sound; },
    /** Music in the background, as JustJazz's cup makes it: calmer, the lamps low. */
    get background() { return away; },
    set background(on) { away = on; band.background = on; },
  };
}
