// Records the media of JustJazz's page from the site itself, into public/media/works/justjazz/. Nothing there is the
// same twice, so look at a take before keeping it. Needs Chrome, ffmpeg and cwebp:
//   node scripts/record-justjazz.mjs            every one
//   node scripts/record-justjazz.mjs day night  only these
// talk     the whole page: a line on the trumpet, the band's answer, and applause
// day      the same on this site's own paper, with nothing else on the page. Cut into the band (band), the notes of the
//          conversation (strip) and the keys (keys), which sit on the page without a frame
// night    the band on this site's ink (night-band)
// clap     a still at night, with the rain of a blues and the hearts of the applause
// window   three stills of the street outside: by day, on a wet night, and at Christmas
// Frames come from Chrome's screencast with their own timestamps, as in record-site.mjs.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';

const SITE = process.env.JUSTJAZZ ?? 'https://gochris.work/JustJazz/';
const OUT = new URL('../public/media/works/justjazz/', import.meta.url).pathname;
const PAPER = '#f4f3f0', INK = '#111111'; // the grounds in src/styles/detail.css
// Parts of the 1600x960 page: x, y, width, height.
const BAND = [170, 8, 1430, 544], STRIP = [560, 598, 860, 168], KEYS = [214, 764, 1172, 144];
const wanted = process.argv.slice(2);
const want = (...names) => !wanted.length || names.some(n => wanted.includes(n));
mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'justjazz-'));
const browser = await chromium.launch({ channel: 'chrome', args: ['--mute-audio'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const run = (cmd, ...args) => execFileSync(cmd, args, { stdio: 'inherit' });
const ffmpeg = (...args) => run('ffmpeg', '-nostdin', '-v', 'error', '-y', ...args);

/** A page with the band in the middle of a tune. `ground` puts it on another paper, without the page around it. */
async function open(colorScheme, width, height, { ground, scale = 1, tune = 'blues', theme = true } = {}) {
  const page = await browser.newPage({ viewport: { width, height }, colorScheme, deviceScaleFactor: scale });
  if (ground) await page.route('**/src/stage.js*', async route => {
    const r = await route.fetch();
    await route.fulfill({ response: r, body: (await r.text()).replace("paper: '#eaece3'", `paper: '${ground}'`).replace("paper: '#121b19'", `paper: '${ground}'`) });
  });
  await page.goto(`${SITE}?only=${tune}`, { waitUntil: 'networkidle' });
  if (ground) await page.addStyleTag({ content: `body{background:${ground}!important} body>*:not(#stage,#keys),body>*:not(#stage,#keys) *{visibility:hidden!important}` });
  await page.keyboard.press('KeyF'); // the band counts four and comes in
  // Until the band has played its melody, it does not answer.
  if (theme) await page.waitForFunction(() => justJazz.beatNow() > justJazz.band.introEnd + justJazz.band.themeBeats + 1, null, { timeout: 120000, polling: 100 });
  return page;
}
const play = async (page, line) => {
  for (const [key, hold, gap] of line) {
    await page.keyboard.down(key);
    await sleep(hold);
    await page.keyboard.up(key);
    await sleep(gap);
  }
};
const LINE = [['KeyH', 200, 90], ['KeyK', 200, 90], ['KeyL', 330, 90], ['KeyE', 200, 90], ['KeyT', 600, 60]];
const NEXT = [['KeyT', 200, 90], ['KeyE', 200, 90], ['KeyK', 420, 60], ['KeyL', 600, 60]];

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
function clip(source, out, [x, y, w, h], at, { from = 0, seconds, width, crf = 27 } = {}) {
  const even = n => Math.round(n / 2) * 2;
  const scale = width ? `scale=${width}:-2:flags=lanczos,` : '';
  ffmpeg(...source, '-ss', String(from), ...(seconds ? ['-t', String(seconds)] : []),
    '-vf', `fps=30,crop=${even(w)}:${even(h)}:${even(x)}:${even(y)},${scale}format=gbrp,scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p`,
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-movflags', '+faststart', '-an', `${OUT}${out}.mp4`);
  ffmpeg('-ss', String(at), '-i', `${OUT}${out}.mp4`, '-frames:v', '1', '-q:v', '2', `${OUT}${out}-poster.jpg`);
}
const webp = (png, out, width) => run('cwebp', '-quiet', '-q', '80', '-resize', String(width), '0', png, '-o', `${OUT}${out}.webp`);
/** Where things are on the page: the band from the top of the bass to the floor, the strip, and the keys. */
const places = page => page.evaluate(() => {
  const { fit, strip } = justJazz.stage, keys = document.getElementById('keys').getBoundingClientRect();
  return { fit: JSON.parse(JSON.stringify(fit)), strip: JSON.parse(JSON.stringify(strip)), keys: [keys.x, keys.y, keys.width, keys.height] };
});

async function conversation(page) {
  await sleep(700);
  await play(page, LINE);
  await sleep(4300); // the answer
  await play(page, NEXT);
  await sleep(3600);
  await page.keyboard.press('Enter'); // applause
  await sleep(3200);
}

if (want('talk')) {
  const page = await open('light', 1200, 720);
  clip(await film(page, () => conversation(page)), 'talk', [0, 0, 1200, 720], 6);
  await page.close();
}
for (const [take, scheme, ground] of [['day', 'light', PAPER], ['night', 'dark', INK]]) if (want(take)) {
  const page = await open(scheme, 1600, 960, { ground });
  console.log(take, JSON.stringify(await places(page)));
  const source = await film(page, async () => { if (take === 'day') await conversation(page); else await sleep(9000); });
  if (process.env.WHOLE) clip(source, `${take}-whole`, [0, 0, 1600, 960], 6);
  else if (take === 'night') clip(source, 'night-band', BAND, 2, { width: 1200 });
  else {
    clip(source, 'band', BAND, 2, { width: 1200, seconds: 9 });
    clip(source, 'strip', STRIP, 3.5, { from: 2.6, crf: 24 }); // from where the line has come into view
    clip(source, 'keys', KEYS, 1.6); // all of it: the chords change only now and then
  }
  await page.close();
}
if (want('clap')) {
  const page = await open('dark', 1440, 860, { scale: 2 });
  await play(page, LINE);
  await sleep(4300);
  await page.keyboard.press('Enter');
  await sleep(900);
  await page.screenshot({ path: join(tmp, 'clap.png') });
  webp(join(tmp, 'clap.png'), 'clap', 1600);
  await page.close();
}
if (want('window')) for (const [name, scheme, tune] of [['day', 'light', 'bossa'], ['rain', 'dark', 'blues'], ['christmas', 'dark', 'rhythm']]) {
  const page = await open(scheme, 1440, 900, { scale: 5, tune, theme: false });
  if (name === 'christmas') await page.click('#christmas');
  await sleep(1500);
  if (name !== 'rain') await page.evaluate(() => { justJazz.stage.window.prowl = 0; }); // the cat may come now
  const cheer = name === 'christmas' && setInterval(() => page.keyboard.press('Enter'), 6000); // more people stop for an excited band
  // Somebody is at the window, about to be in the middle of it.
  await page.waitForFunction(() => justJazz.stage.window.walkers.some(p => p.stopped && p.stay > 0), null, { timeout: 180000, polling: 100 });
  clearInterval(cheer);
  await sleep(900);
  const v = await page.evaluate(() => ({ right: justJazz.stage.view.right, top: justJazz.stage.view.top, w: justJazz.stage.view.w, h: justJazz.stage.view.h }));
  await page.screenshot({ path: join(tmp, `${name}.png`), clip: { x: v.right - v.w - 30, y: v.top - 24, width: v.w + 52, height: v.h + 60 } });
  webp(join(tmp, `${name}.png`), `window-${name}`, 800);
  await page.close();
}

await browser.close();
rmSync(tmp, { recursive: true });
