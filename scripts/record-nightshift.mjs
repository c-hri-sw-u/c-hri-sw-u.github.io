// Records the media of Nightshift's page into public/media/works/nightshift/, from the demo on its own site, where the
// app's decks run in the browser. Look at a take before keeping it. Needs Chrome, ffmpeg and cwebp:
//   node scripts/record-nightshift.mjs            every one
//   node scripts/record-nightshift.mjs mix wave   only these
// deck     the decks on this site's paper, dropping out of the notch and going back in; the page draws the Mac's screen
//          and menu bar behind them (src/components/MenuBar.astro)
// night    the decks on this site's ink, two songs playing
// mix      the demo's Mac: the second song comes in, SYNC, and the crossfader takes it over
// scratch  Deck A's record under a hand
// wave     the two waveforms and the crossfader, close up
// minute   the README's timeline, drawn by docs/images/source/pictures.html in the app's repository (NIGHTSHIFT), on ink
// Frames come from Chrome's screencast with their own timestamps, as in record-site.mjs.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';

const SITE = process.env.SITE ?? 'https://gochris.work/Nightshift/';
const NIGHTSHIFT = process.env.NIGHTSHIFT ?? new URL('../../Nightshift/', import.meta.url).pathname;
const OUT = new URL('../public/media/works/nightshift/', import.meta.url).pathname;
const PAPER = '#f4f3f0', INK = '#111111'; // the grounds in src/styles/detail.css
const PANEL = [778, 286]; // the open decks, in the app's points
const wanted = process.argv.slice(2);
const want = name => !wanted.length || wanted.includes(name);
mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'nightshift-'));
const browser = await chromium.launch({ channel: 'chrome', args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const run = (cmd, ...args) => execFileSync(cmd, args, { stdio: 'inherit' });
const ffmpeg = (...args) => run('ffmpeg', '-nostdin', '-v', 'error', '-y', ...args);

/** The demo past its tour, with the next song ready on Deck B. With a `ground`, only the decks, `scale` times the app's size. */
async function open(width, height, { ground, scale } = {}) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(SITE, { waitUntil: 'networkidle' });
  await page.click('#start');
  await sleep(1500);
  await page.click('#skip');
  await page.addStyleTag({ content: '#down,#sound,#tip,#ring,#coach,#nudge,#hint,#fingers,.dock span{display:none!important}' });
  if (ground) await page.addStyleTag({ content: `html,body{background:${ground}!important;overflow:hidden!important}
    body *{visibility:hidden}#notchbox,#notchbox *{visibility:visible}
    #notchbox{position:fixed!important;left:50%!important;top:0!important;transform:translateX(-50%) scale(${scale})!important}
    .mac,.screen,.stage{position:static!important;transform:none!important;overflow:visible!important}` });
  await page.waitForFunction(() => decks[1].has, null, { timeout: 90000 });
  return page;
}
const both = page => page.evaluate(() => { press.sync(decks[1]); press.play(decks[1]); });
const middle = async (page, selector) => { const b = await page.locator(selector).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2, b]; };
async function slide(page, to, ms) { // drags the crossfader to `to`, 0 to 1
  const [, y, b] = await middle(page, '[data-cross]'), from = await page.evaluate(() => mix.cross), steps = ms / 16;
  const x = v => b.x + b.width * (.07 + .86 * v);
  await page.mouse.move(x(from), y);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) { await page.mouse.move(x(from + (to - from) * (1 - Math.cos(Math.PI * i / steps)) / 2), y); await sleep(12); }
  await page.mouse.up();
}

/** Films the page while `act` runs. Returns the arguments that give ffmpeg the film. */
async function film(page, act) {
  const { width, height } = page.viewportSize();
  const name = `take-${Date.now()}`, frames = [];
  const cdp = await page.context().newCDPSession(page);
  cdp.on('Page.screencastFrame', f => {
    const file = join(tmp, `${name}-${String(frames.length + 1).padStart(5, '0')}.jpg`);
    frames.push({ t: f.metadata.timestamp, file });
    writeFileSync(file, Buffer.from(f.data, 'base64'));
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  // The window counts its bars in its height, and the screencast is cut off where the window ends.
  const { windowId } = await cdp.send('Browser.getWindowForTarget');
  await cdp.send('Browser.setWindowBounds', { windowId, bounds: { width, height: height + 180 } });
  await sleep(500);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 98 });
  await act();
  await cdp.send('Page.stopScreencast');
  frames.sort((a, b) => a.t - b.t); // the first two may come in the wrong order
  const list = join(tmp, `${name}.txt`);
  writeFileSync(list, frames.map((f, i) => `file '${f.file}'\nduration ${((frames[i + 1]?.t ?? f.t + 1 / 30) - f.t).toFixed(5)}`).join('\n'));
  console.log(`${frames.length} frames`);
  return ['-f', 'concat', '-safe', '0', '-i', list];
}
/** A clip of part of a film, [x, y, w, h], and its poster from `at` seconds. */
function clip(source, out, [x, y, w, h], at, { width, crf = 25 } = {}) {
  const even = n => Math.round(n / 2) * 2;
  const scale = width ? `scale=${width}:-2:flags=lanczos,` : '';
  ffmpeg(...source, '-vf', `fps=30,crop=${even(w)}:${even(h)}:${even(x)}:${even(y)},${scale}format=gbrp,scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p`,
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-movflags', '+faststart', '-an', `${OUT}${out}.mp4`);
  ffmpeg('-ss', String(at), '-i', `${OUT}${out}.mp4`, '-frames:v', '1', '-q:v', '2', `${OUT}${out}-poster.jpg`);
}
/** Where the decks are on a page of their own, with `room` around their sides and under them. */
const around = (width, scale, room) => [(width - PANEL[0] * scale) / 2 - room, 0, PANEL[0] * scale + 2 * room, PANEL[1] * scale + room];

if (want('deck')) {
  const page = await open(1400, 540, { ground: PAPER, scale: 1.6 });
  await both(page);
  await page.mouse.move(700, 530);
  await page.evaluate(() => { setPinned(false); open(false); });
  await sleep(1500);
  clip(await film(page, async () => {
    await sleep(1100);
    await page.mouse.move(700, 12, { steps: 12 }); // resting on the notch opens it
    await sleep(2400);
    await slide(page, .85, 1300);
    await sleep(1800);
    await slide(page, .4, 1300);
    await sleep(1500);
    await page.mouse.move(700, 535, { steps: 10 });
    await sleep(1500);
  }), 'deck', around(1400, 1.6, 48), 3.5); // 48: 30 points of room; src/components/MenuBar.astro counts on it, and on when the decks open
  await page.close();
}
if (want('night')) {
  const page = await open(1400, 540, { ground: INK, scale: 1.6 });
  await both(page);
  await sleep(3000);
  clip(await film(page, () => sleep(9000)), 'night', around(1400, 1.6, 8), 2);
  await page.close();
}
if (want('mix')) {
  const page = await open(1100, 700);
  const { x, y, width, height } = await page.locator('#screen').boundingBox();
  await page.mouse.move(400, y + 560);
  clip(await film(page, async () => {
    await sleep(1200);
    await page.evaluate(() => press.play(decks[1]));
    await sleep(1800);
    await page.evaluate(() => press.sync(decks[1]));
    await sleep(2500);
    await slide(page, .97, 2200);
    await sleep(3300);
  }), 'mix', [x, y, width, height], 4.5);
  await page.close();
}
if (want('scratch')) {
  const page = await open(1500, 900, { ground: INK, scale: 3 });
  // Deck A in the middle of the picture
  await page.addStyleTag({ content: '#notchbox{left:calc(50% + 756px)!important}' });
  const [x, y, b] = await middle(page, '.platter'), [, , d] = await middle(page, '.deck');
  clip(await film(page, async () => {
    await page.mouse.move(x - b.width * .25, y);
    await sleep(1600);
    await page.mouse.down();
    let hand = y;
    for (const [far, ms] of [[130, 260], [-150, 300], [110, 200], [-120, 220], [150, 240], [-170, 420], [90, 170], [-90, 170], [160, 300]]) {
      const n = Math.round(ms / 14);
      for (let i = 1; i <= n; i++) { await page.mouse.move(x - b.width * .25, hand + far * i / n); await sleep(10); }
      hand += far;
    }
    await page.mouse.up();
    await sleep(2600);
  }), 'scratch', [d.x + 2, d.y + 2, d.width - 4, d.height - 4], 2.5, { width: 1000 });
  await page.close();
}
if (want('wave')) {
  const page = await open(1400, 1500, { ground: INK, scale: 6 });
  await both(page);
  await sleep(1500);
  const [, , w] = await middle(page, '.wave'), [, , c] = await middle(page, '[data-cross]');
  clip(await film(page, () => sleep(9000)), 'wave', [w.x - 36, w.y - 24, w.width + 72, c.y + c.height - w.y + 48], 2);
  await page.close();
}
if (want('minute')) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 3200 }, deviceScaleFactor: 3 });
  const source = join(tmp, 'pictures.html');
  writeFileSync(source, readFileSync(`${NIGHTSHIFT}docs/images/source/pictures.html`, 'utf8').replaceAll('SITE/', SITE));
  await page.goto(`file://${source}`);
  await page.addStyleTag({ content: `body{background:${INK}!important}#time-phone{background:${INK};border-radius:0;padding:14px}#time-phone :is(h3,p){display:none}` });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#time-phone').screenshot({ path: join(tmp, 'minute.png') });
  run('cwebp', '-quiet', '-q', '88', join(tmp, 'minute.png'), '-o', `${OUT}minute.webp`);
  await page.close();
}

await browser.close();
rmSync(tmp, { recursive: true });
