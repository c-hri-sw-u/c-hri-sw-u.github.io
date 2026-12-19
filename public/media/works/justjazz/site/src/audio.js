// The lab's stand-in for JustJazz's src/audio.js: the same Sound, with no sound. Its clock is the page's own, and it
// is running from the start, so that the band begins without waiting for a key (a browser allows no sound before
// that). Everything else in this folder is JustJazz as it is (SOURCE.txt).
export class Sound {
  constructor() {
    const ctx = { state: 'running', onstatechange: null, resume: () => Promise.resolve() };
    Object.defineProperty(ctx, 'currentTime', { get: () => performance.now() / 1000 });
    this.ctx = ctx;
    this.muted = false;
    this.volume = 0.8;
    this.loaded = Promise.resolve();
    this.crowd = { cheer: () => 6 };
    this.cat = { meow: () => 0 };
  }
  get running() { return true; }
  play() {}
  cut() {}
  userOn() {}
  userOff() {}
  handOver() {}
  drum() {}
  set(volume, muted) { this.volume = volume; this.muted = muted; }
}
