// Marks what changed between two copies of a draft page: <del> for words taken out, <ins> for words put in.
// Used by the Lino pages in the lab (lino-zh.ts against lino-zh-prev.ts, lino-en.ts against lino-en-prev.ts).
import type { WorkPage, PageSection } from '../data/work-pages';

type Token = { text: string; open: string; close: string };
type Pair<T> = [T | undefined, T | undefined];

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const words = new Intl.Segmenter('zh', { granularity: 'word' });
const MARKUP = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^\s)]+\))/;

function tokens(text: string): Token[] {
  return text.split(MARKUP).flatMap(bit => {
    let inner = bit, open = '', close = '';
    const link = bit.match(/^\[([^\]]+)\]\(([^\s)]+)\)$/);
    if (/^\*\*[^*]+\*\*$/.test(bit)) [inner, open, close] = [bit.slice(2, -2), '<strong>', '</strong>'];
    else if (/^\*[^*]+\*$/.test(bit)) [inner, open, close] = [bit.slice(1, -1), '<em>', '</em>'];
    else if (link) [inner, open, close] = [link[1], `<a href="${escape(link[2])}">`, '</a>'];
    return [...words.segment(inner)].map(s => ({ text: s.segment, open, close }));
  });
}

// Lines two lists up in order, choosing the pairs with the greatest total score; a pair scoring 0 is never made.
function align<T>(a: T[], b: T[], score: (x: T, y: T) => number): Pair<T>[] {
  const best = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  const s = a.map(x => b.map(y => score(x, y)));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    best[i][j] = Math.max(best[i + 1][j], best[i][j + 1], s[i][j] ? s[i][j] + best[i + 1][j + 1] : 0);
  const out: Pair<T>[] = [];
  let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && s[i][j] && best[i][j] === s[i][j] + best[i + 1][j + 1]) out.push([a[i++], b[j++]]);
    else if (i < a.length && (j === b.length || best[i][j] === best[i + 1][j])) out.push([a[i++], undefined]);
    else out.push([undefined, b[j++]]);
  }
  return out;
}

const same = (x: Token, y: Token) => (x.text === y.text && x.open === y.open ? 1 : 0);

function likeness(a: string, b: string) {
  if (a === b) return 1;
  const x = tokens(a), y = tokens(b);
  const kept = align(x, y, same).reduce((n, [p, q]) => n + (p && q ? p.text.length : 0), 0);
  const ratio = (2 * kept) / (x.reduce((n, t) => n + t.text.length, 0) + y.reduce((n, t) => n + t.text.length, 0) || 1);
  return ratio < 0.45 ? 0 : ratio;
}

const html = (list: Token[]) => {
  let out = '', open = '', close = '';
  for (const t of list) {
    if (t.open !== open) { out += close + t.open; open = t.open; close = t.close; }
    out += escape(t.text);
  }
  return out + close;
};
const removed = (list: Token[]) => (list.length ? `<del>${html(list)}</del>` : '');
const added = (list: Token[]) => (list.length ? `<ins>${html(list)}</ins>` : '');

// One piece of text, its words compared. Undefined on one side: all of it came in, or all of it went.
export function mark(before: string | undefined, after: string | undefined): string {
  if (before === after) return html(tokens(after ?? ''));
  if (before === undefined) return added(tokens(after!));
  if (after === undefined) return removed(tokens(before));
  if (!likeness(before, after)) return removed(tokens(before)) + added(tokens(after));
  const runs: { kept: boolean; out: Token[]; in: Token[] }[] = [];
  for (const [x, y] of align(tokens(before), tokens(after), same)) {
    const kept = !!(x && y);
    if (runs.at(-1)?.kept !== kept) runs.push({ kept, out: [], in: [] });
    if (x) runs.at(-1)!.out.push(x);
    if (y) runs.at(-1)!.in.push(y);
  }
  // A word or two left standing between two changes only breaks the reading: it joins them
  const joined: typeof runs = [];
  runs.forEach((run, n) => {
    const short = run.kept && n > 0 && n < runs.length - 1 && run.in.reduce((k, t) => k + t.text.length, 0) < 4;
    const kept = run.kept && !short, last = joined.at(-1);
    if (last && last.kept === kept) { last.out.push(...run.out); last.in.push(...run.in); }
    else joined.push({ kept, out: [...run.out], in: [...run.in] });
  });
  return joined.map(r => (r.kept ? html(r.in) : removed(r.out) + added(r.in))).join('');
}

export type SectionMarks = { group?: string; title: string; paragraphs: string[]; captions: Record<number, string>; newDividers: number[] };

const gone = (h: string) => `<p class="gone">${h}</p>`;
const goneFigure = (caption: string) => `<div class="gone figure-gone">${mark(caption, undefined)}</div>`;
const captionsOf = (s?: PageSection) => Object.values(s?.placeholdersAfter ?? {});

function wholeSectionGone(s: PageSection) {
  return [s.groupTitle, s.title].filter(Boolean).map(t => `<p class="gone"><strong>${mark(t, undefined)}</strong></p>`).join('')
    + s.text.map(t => gone(mark(t, undefined))).join('') + captionsOf(s).map(goneFigure).join('');
}

// For each section of the page as it is now: its titles, each paragraph (what was taken out beside it included) and captions.
export function changes(before: WorkPage, after: WorkPage): SectionMarks[] {
  const likeSection = (a: PageSection, b: PageSection) => (a.title === b.title ? 3 : 0)
    + (align(a.text, b.text, likeness).filter(([x, y]) => x && y).length / Math.max(a.text.length, b.text.length));
  const marks: SectionMarks[] = [];
  let waiting = '';
  for (const [old, now] of align(before.sections, after.sections, likeSection)) {
    if (!now) {
      const h = wholeSectionGone(old!), last = marks.at(-1);
      if (last) last.paragraphs[last.paragraphs.length - 1] += h; else waiting += h;
      continue;
    }
    const paragraphs: string[] = [], newDividers: number[] = [];
    let ahead = waiting;
    waiting = '';
    for (const [x, y] of align(old?.text ?? [], now.text, likeness)) {
      if (y === undefined) ahead += gone(mark(x, undefined));
      else {
        // A divider belongs to the paragraph under it: that is how one is told from the last round's
        const ruled = now.dividersAfter?.includes(paragraphs.length), was = x !== undefined && old!.dividersAfter?.includes(old!.text.indexOf(x));
        if (ruled && !was) newDividers.push(paragraphs.length);
        if (was && !ruled) ahead += '<hr class="gone">';
        paragraphs.push(`${ahead}<p>${mark(x, y)}</p>`);
        ahead = '';
      }
    }
    const captions: Record<number, string> = {};
    const places = Object.keys(now.placeholdersAfter ?? {}).map(Number);
    for (const [x, y] of align(captionsOf(old), captionsOf(now), likeness)) {
      if (y === undefined) ahead += goneFigure(x!);
      else captions[places[Object.keys(captions).length]] = mark(x, y);
    }
    if (ahead) paragraphs[paragraphs.length - 1] += ahead;
    marks.push({
      group: now.groupTitle || old?.groupTitle ? mark(old?.groupTitle, now.groupTitle) : undefined,
      title: mark(old?.title, now.title), paragraphs, captions, newDividers,
    });
  }
  return marks;
}
