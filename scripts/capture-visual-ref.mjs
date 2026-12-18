// Full-page screenshots of the sites we take visual cues from, into design/visual-ref/<site>/.
// The pictures are for looking at here, not for the repo: design/visual-ref/**/*.png is gitignored.
// Run: node scripts/capture-visual-ref.mjs            (all sites)
//      node scripts/capture-visual-ref.mjs humansize  (one site)
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const OUT = new URL('../design/visual-ref/', import.meta.url).pathname;
const VIEWPORT = { width: 1440, height: 900 };

const HUMANSIZE = 'https://humansize.de';
const humansizeWork = ['meditation-room', 'analogue-counters', 'analogue-af1', 'atomic-ski', 'tonys-chocolonely',
  'industrial-bloom', 'bodil-ouedraogo', 'conversation-design-institute', 'upc-renewables', 'mollie', 'film-pod',
  'ilgm-3-d-renders', 'analogue-stickers'];

const SAM = 'https://www.sam-peitz.com';
const SAM_STYLES = ['hand', 'fraktur', 'desktop', 'ascii', 'photoshop', 'threed', 'plain']; // the "change" button cycles these

const sites = {
  humansize: [
    ['00-home', `${HUMANSIZE}/`],
    ['01-services', `${HUMANSIZE}/services/`],
    ['02-services-physical-build', `${HUMANSIZE}/services/physical-build/`],
    ['03-services-digital-build', `${HUMANSIZE}/services/digital-build/`],
    ...humansizeWork.map((w, i) => [`${String(10 + i)}-work-${w}`, `${HUMANSIZE}/work/${w}/`]),
    ['30-shop', `${HUMANSIZE}/shop/`],
    ['31-meditate', 'https://meditate.humansize.de/'],
  ],
  'sam-peitz': [
    ['00-home', `${SAM}/`, { styles: true }],
    ['10-writings', `${SAM}/writings`],
    ['11-writing-life-without-escaping', `${SAM}/life-without-escaping`],
    ['12-writing-a-year-of-saying-no', `${SAM}/a-year-of-saying-no`],
    ['13-writing-success', `${SAM}/success`],
    ['14-writing-the-joy-of-building-slow', `${SAM}/the-joy-of-building-slow`],
    ['20-pond', `${SAM}/pond/`],
    ['30-oneyear-garden', 'https://oneyear.garden/'],
  ],
};

// Scroll to the bottom in steps so lazy images load and scroll-triggered reveals play, then return to the top.
async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  let last = -1;
  for (let i = 0; i < 200; i++) {
    const { y, h } = await page.evaluate(() => { window.scrollBy(0, innerHeight * 0.6); return { y: scrollY + innerHeight, h: document.documentElement.scrollHeight }; });
    await page.waitForTimeout(250);
    if (y >= h && h === last) break;
    last = h;
  }
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  // Lazy images that never came into view would never load: make them eager, and wait at most 15 s.
  await page.evaluate(() => Promise.race([
    Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }); })),
    new Promise(r => setTimeout(r, 15000)),
  ]));
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
}

// Many of these pages fade content by where it sits in the window (Humansize's images are invisible outside it),
// so a single fullPage shot comes out mostly blank. Instead, scroll one window at a time as a visitor would,
// shoot each window, and stitch them. Fixed and sticky things (a back button, a header) show in the first window only.
async function shoot(page, file) {
  const H = VIEWPORT.height;
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  if (total <= H + 2) return page.screenshot({ path: file });
  const tiles = [];
  for (let y = 0; y < total; y += H) {
    const top = Math.min(y, total - H); // the last window is pinned to the bottom; keep only its new part
    await page.evaluate(t => window.scrollTo(0, t), top);
    await page.waitForTimeout(1400);
    if (y > 0 && tiles.length === 1) await page.evaluate(() => {
      for (const e of document.querySelectorAll('body *')) {
        const p = getComputedStyle(e).position;
        if (p === 'fixed' || p === 'sticky') e.style.setProperty('visibility', 'hidden', 'important');
      }
    });
    const buf = await page.screenshot();
    const skip = y - top;
    tiles.push({ input: skip ? await sharp(buf).extract({ left: 0, top: skip, width: VIEWPORT.width, height: H - skip }).toBuffer() : buf, top: y, left: 0 });
  }
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await sharp({ create: { width: VIEWPORT.width, height: total, channels: 3, background: bg.startsWith('rgba(0, 0, 0, 0)') ? '#fff' : bg } })
    .composite(tiles).png().toFile(file);
  await page.reload({ waitUntil: 'domcontentloaded' }).catch(() => {}); // undo the hidden fixed elements
}

const only = process.argv[2];
const browser = await chromium.launch();
for (const [site, pages] of Object.entries(sites)) {
  if (only && site !== only) continue;
  await mkdir(OUT + site, { recursive: true });
  const ctx = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  for (const [name, url, opts] of pages) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await settle(page);
      if (opts?.styles) {
        const seen = new Set();
        for (let i = 0; i < 40 && seen.size < SAM_STYLES.length; i++) {
          const style = (await page.evaluate(() => document.documentElement.className.trim())) || 'hand';
          if (!seen.has(style)) {
            seen.add(style);
            await page.waitForTimeout(1200);
            await page.screenshot({ fullPage: true, path: `${OUT}${site}/${name}-style-${SAM_STYLES.indexOf(style) + 1}-${style}.png` }); // one short page; a reload would undo the style
          }
          await page.click('button[aria-label="Change the style"]');
          await page.waitForTimeout(800);
        }
        console.log(site, name, [...seen].join(', '));
      } else {
        await shoot(page, `${OUT}${site}/${name}.png`);
        console.log(site, name, await page.evaluate(() => document.documentElement.scrollHeight));
      }
    } catch (e) {
      console.error('FAILED', site, name, e.message.split('\n')[0]);
    }
  }
  await ctx.close();
}
await browser.close();
