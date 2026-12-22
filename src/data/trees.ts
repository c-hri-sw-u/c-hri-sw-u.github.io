// Where the shared woods are kept (server/trees). `npm run dev` talks to the local one, `npm run trees`.
// Set LIVE to the address `wrangler deploy` prints. While it is empty, planting is not offered on the built site.
const LIVE = '';
export const treesUrl = import.meta.env.PUBLIC_TREES_URL ?? (import.meta.env.DEV ? 'http://localhost:8787/trees' : LIVE);
