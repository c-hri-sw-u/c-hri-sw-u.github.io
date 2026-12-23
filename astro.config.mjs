import { defineConfig } from 'astro/config';

// Static site for GitHub Pages (user site, so no base path). Everything in public/ (Assets/, icon/, media/) is copied
// to the output unchanged. The original site's pages live in legacy/, an archive that is not served.
export default defineConfig({
  site: 'https://gochris.work', // c-hri-sw-u.github.io forwards here
  redirects: {
    '/works/glance-t1': '/works/t1', // T1's address until December 2026; sent resumes link to it
    '/playground': '/', // a page of small experiments until December 2026, now in legacy/playground
    '/works/lino': '/works/lino-app', // the 2024 prototype's own page; Lino's page tells that part now
  },
});
