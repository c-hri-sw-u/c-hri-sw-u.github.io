// Records the media of Risee's page from the Risee site (public/Risee), into public/media/works/risee/site/.
// The site mocks the December 2026 app in moving HTML, so it matches the app better than the old videos.
// Needs the dev server (npm run dev) and ffmpeg:
//   node scripts/record-risee.mjs              every one
//   node scripts/record-risee.mjs match eyes   only these
// hero     the site's demo stage: a sentence selected in an article, translated in the quick panel
// rings    the quick panel close up, with its rings of actions and languages
// actions  one selection run through several actions, each with its prompt
// match    select words on either side, and the matching words light up on the other
// eyes     the eye panel: your own language blurred, then shown
// dock     the eye panel docked at the edge of a screen as a pair of eyes (the picture only, not its text)
// Each is a clip of the section as it plays (an mp4, from the end of the recording) and its last frame as the poster.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';

const SITE = process.env.RISEE ?? 'http://localhost:4321/Risee/index.html';
const OUT = new URL('../public/media/works/risee/site/', import.meta.url).pathname;
const W = 1440, H = 900;
// [name, the element to frame, seconds to record, room around it]
const SHOTS = [['hero', '.demo .stage', 14, 0], ['rings', '.demo .qp', 14, 90], ['actions', '.act-demo', 14, 28], ['match', '.match-demo', 14, 28], ['eyes', '.learn-demo', 12, 44], ['dock', 'section.dock .visual', 10, 0]];
const only = process.argv.slice(2);

mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'risee-'));
const browser = await chromium.launch();
for (const [name, sel, secs, pad] of SHOTS) {
  if (only.length && !only.includes(name)) continue;
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: tmp, size: { width: W, height: H } } });
  const page = await ctx.newPage();
  await page.goto(SITE, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important} astro-dev-toolbar{display:none!important}' });
  const el = page.locator(sel).first();
  await el.evaluate(e => e.scrollIntoView({ block: 'center' })); // its demo starts when it comes into view
  await page.waitForTimeout(1000);
  const b = await el.boundingBox();
  const x0 = Math.max(0, b.x - pad), y0 = Math.max(0, b.y - pad), x1 = Math.min(W, b.x + b.width + pad), y1 = Math.min(H, b.y + b.height + pad);
  const [x, y, w, h] = [Math.round(x0), Math.round(y0), Math.round(x1 - x0) & ~1, Math.round(y1 - y0) & ~1];
  await page.waitForTimeout(secs * 1000);
  const video = page.video(); await ctx.close();
  const raw = await video.path();
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-sseof', `-${secs - 1}`, '-i', raw, '-vf', `crop=${w}:${h}:${x}:${y}`, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '26', '-an', '-movflags', '+faststart', join(OUT, `${name}.mp4`)]);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-sseof', '-1', '-i', join(OUT, `${name}.mp4`), '-frames:v', '1', '-q:v', '4', join(OUT, `${name}-poster.jpg`)]);
  console.log(name, `${w}×${h}`);
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });
