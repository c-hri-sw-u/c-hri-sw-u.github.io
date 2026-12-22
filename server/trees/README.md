# The shared woods

A Cloudflare Worker and a D1 database that keep the list of trees planted on the homepage's map. A tree is only a
seed; the page grows it (`src/pages/index.astro`).

- One tree a day per network, by the UTC day. The address is never stored: only a keyed hash, cleared once a later day's first tree is planted.
- A season is 100 trees, which every screen has room for. The next tree starts a new wood; the old ones stay in the database.

## Run it here

```sh
npm --prefix server/trees install
cp server/trees/.dev.vars.example server/trees/.dev.vars
npm run trees   # http://localhost:8787/trees, beside `npm run dev`
```

## How it was put online (in `server/trees`)

It runs at https://trees.gochris.workers.dev/trees. After a change to the Worker, only step 4 is needed.

1. `npx wrangler login`
2. `npx wrangler d1 create trees`, and put the `database_id` it prints in `wrangler.jsonc`
3. `openssl rand -hex 32 | npx wrangler secret put SALT`
4. `npm run deploy`
5. Put the address it prints, with `/trees` at the end, in `LIVE` in `src/data/trees.ts`. While it is empty the built site hides the plant button.

To take a tree out: `npx wrangler d1 execute trees --remote --command "DELETE FROM trees WHERE id = 12"`.
