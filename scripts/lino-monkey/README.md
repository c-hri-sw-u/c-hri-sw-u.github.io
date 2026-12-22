# Lino's monkey on the reel

Renders `public/media/works/lino-app/monkey-{a,b}.mp4` from the app's 3D monkey. The storyboard is `scene.js`.

1. Copy this folder somewhere temporary, with Lino-lab's `docs/~feature_docs/monkey-3d/prototype.html` beside it.
2. `node server.mjs`, then open `http://localhost:5191/prototype.html?shot`. In its console:
   `await import('/scene.js'); await render('all', shots.map((_, i) => i))`
3. `mv frames/all all && mkdir out`, then `./enc.sh a 0x2e2e2e` and `./enc.sh b 0xffffff`. Copy `out/monkey-*` to the media folder.

`lib.js` is the app's timeline and drawing, taken from Lino-lab's `_kit/monkey/render`, in the app's tall frame (room above for the hat), with props cross-fading during a move.
