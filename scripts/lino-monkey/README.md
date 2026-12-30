# Lino's monkey on the reel

Renders `public/media/works/lino-app/monkey.webm` and `monkey.webp` (transparent, one for both styles) from the app's 3D monkey. The storyboard is `scene.js`.

1. Copy this folder somewhere temporary, with Lino-lab's `docs/~feature_docs/monkey-3d/prototype.html` beside it.
2. `node server.mjs`, then open `http://localhost:5191/prototype.html?shot`. In its console:
   `await import('/scene.js'); await render('all', shots.map((_, i) => i))`
3. Encode with alpha (VF = `crop=1080:1230:0:90,pad=1170:1290:45:0:color=black@0,scale=780:860:flags=lanczos`):
   `ffmpeg -framerate 30 -i frames/all/%04d.png -vf "$VF,format=yuva420p" -c:v libvpx-vp9 -b:v 0 -crf 34 -row-mt 1 -an monkey.webm`
   and for Safari `ffmpeg -framerate 30 -i frames/all/%04d.png -vf "$VF,fps=15" -c:v libwebp_anim -q:v 70 -loop 0 monkey.webp`; poster = frame 0 as WebP with alpha.
   (`enc.sh` is the old flat-ground mp4 encoder, kept for reference.)
   Rendering in headless Chromium is slow with software GL: run a few pages in parallel on parts of the shot range.

`lib.js` is the app's timeline and drawing, taken from Lino-lab's `_kit/monkey/render`, in the app's tall frame (room above for the hat), with props cross-fading during a move.
