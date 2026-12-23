// Where the shared woods are kept (server/trees). `npm run dev` talks to the local one, `npm run trees`.
// LIVE is the address set in server/trees/wrangler.jsonc. If it is empty, the built site hides the plant button.
const LIVE = 'https://trees.gochris.work/trees';
export const treesUrl = import.meta.env.PUBLIC_TREES_URL ?? (import.meta.env.DEV ? 'http://localhost:8787/trees' : LIVE);
