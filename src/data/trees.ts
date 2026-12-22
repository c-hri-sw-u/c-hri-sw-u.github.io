// Where the shared woods are kept (server/trees). `npm run dev` talks to the local one, `npm run trees`.
// LIVE is the address `wrangler deploy` prints. If it is empty, the built site hides the plant button.
const LIVE = 'https://trees.gochris.workers.dev/trees';
export const treesUrl = import.meta.env.PUBLIC_TREES_URL ?? (import.meta.env.DEV ? 'http://localhost:8787/trees' : LIVE);
