// A finger does not hover. An iPhone plays a tap as pointing first: every :hover style comes on, and if that brings
// something up, the tap ends there and a second one is needed; the style also stays on after the finger has left.
// So where the main pointer is a finger, :hover never matches, on any page that loads this. What a tap should show, a click shows.
if (matchMedia('(hover: none)').matches) {
  const unhover = rules => {
    for (const r of rules) {
      if (r.selectorText?.includes(':hover')) r.selectorText = r.selectorText.replaceAll(':hover', ':not(*)');
      if (r.cssRules?.length) unhover(r.cssRules);
    }
  };
  for (const s of document.styleSheets) { try { unhover(s.cssRules); } catch { /* another site's sheet cannot be read */ } }
}
// An iPhone shows :active, what a button looks like while pressed, only on a page that listens for touches.
document.addEventListener('touchstart', () => {}, { passive: true });
