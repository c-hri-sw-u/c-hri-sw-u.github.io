# Cuts T1's two reel pictures out of their grey ground so they lie on the reel's frosted vellum:
#   glance-t1/open.webp       -> open-cut.webp        (animated: the lid sliding open)
#   glance-t1/iterations.webp -> iterations-cut.webp  (four bodies, one after another)
# The originals stay as they are for the work page.
# The ground is a smooth grey (darker at the corners); a surface fitted to the frame's edges stands in for it.
# What differs from it is the device (what is lighter than the ground or is its dark screen, gaps closed and holes filled); what is only darker than it is the
# device's shadow, kept as black at that strength. Run: python3 scripts/t1-cutout.py [in] [out]
import sys, struct
import numpy as np, cv2
from PIL import Image

def fit(f, m, deg=4):
    """A smooth surface (degree deg in x, y) fitted per channel to the pixels in m."""
    h, w, _ = f.shape
    yy, xx = np.mgrid[0:h, 0:w]; x, y = xx / w - .5, yy / h - .5
    A = np.stack([(x**i * y**j).ravel() for i in range(deg + 1) for j in range(deg + 1 - i)], 1)
    out = np.empty_like(f); r = m.ravel()
    for c in range(3):
        k, *_ = np.linalg.lstsq(A[r], f[..., c].ravel()[r], rcond=None)
        out[..., c] = (A @ k).reshape(h, w)
    return out

def ground(frames):
    """The grey ground: fitted to what no frame's device or shadow ever covers."""
    st = np.stack(frames); h, w = st.shape[1:3]
    m = np.zeros((h, w), bool); m[:20] = m[-20:] = True; m[:, :20] = m[:, -20:] = True
    g = fit(st[0], m)
    for _ in range(3):
        cover = ((np.abs(st - g).max(3) > 10).mean(0) > .03).astype(np.uint8)
        cover = cv2.dilate(cover, np.ones((31, 31), np.uint8))
        g = fit(np.median(st, 0), cover == 0)
    return g

def cut(f, g):
    L, G = f.mean(2), g.mean(2)
    up, down = (f - g).max(2), (g - f).max(2)
    # the device: lighter than the ground, much darker (its screen, the open case), the shadow only somewhat darker
    dev = ((up > 10) | (down > 36) | (L < G * .45)).astype(np.uint8)   # the case's inside is well darker than any shadow
    dev = cv2.morphologyEx(dev, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(dev)
    keep = np.zeros_like(dev)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > 400: keep[lab == i] = 1
    # fill in the case's inside, which comes near the ground's grey or is darker than it: a pixel belongs
    # if the device lies on both sides of it along its row and along its column (a convex hull would also
    # fill the space beside the earbuds when they come out to the sides)
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((15, 1), np.uint8)).astype(bool)   # the lip under the case meets the ground grey at the sides
    row = np.maximum.accumulate(keep, 1) & np.maximum.accumulate(keep[:, ::-1], 1)[:, ::-1]
    col = np.maximum.accumulate(keep, 0) & np.maximum.accumulate(keep[::-1], 0)[::-1]
    keep = (row & col).astype(np.uint8)
    # the darker outline round the body belongs to it: take in what is clearly darker and touches it
    keep = keep | (cv2.dilate(keep, np.ones((5, 5), np.uint8)) & (down > 28).astype(np.uint8))
    a_dev = cv2.GaussianBlur(cv2.erode(keep, np.ones((2, 2), np.uint8)).astype(np.float32), (3, 3), 0)
    shade = np.clip((G - L) / G * 1.3, 0, .55)
    shade = cv2.GaussianBlur(shade, (5, 5), 0); shade[shade < .025] = 0
    a = np.maximum(a_dev, shade * (1 - a_dev))
    rgb = np.where(a_dev[..., None] > 0, f, 0)
    e = (a_dev > 0) & (a_dev < 1)
    rgb[e] = np.clip((f[e] - (1 - a_dev[e, None]) * g[e]) / np.maximum(a_dev[e, None], .2), 0, 255)
    return np.dstack([rgb, a * 255]).clip(0, 255).astype(np.uint8)

def durations(src):
    """Each frame's time, read from the file's ANMF chunks (Pillow doesn't report them for WebP)."""
    b = open(src, 'rb').read(); i, ds = 12, []
    while i < len(b):
        t, n = b[i:i + 4], struct.unpack('<I', b[i + 4:i + 8])[0]
        if t == b'ANMF': ds.append(int.from_bytes(b[i + 20:i + 23], 'little'))
        i += 8 + n + (n & 1)
    return ds

def run(src, dst):
    im = Image.open(src); frames, durs = [], []
    for i in range(getattr(im, 'n_frames', 1)):
        im.seek(i); frames.append(np.asarray(im.convert('RGB'), np.float32)); 
    durs = durations(src) or [100] * len(frames)
    # the clip ends fading to black; on vellum that would be a dark sheet: hold the last frame instead
    edge = [np.median(np.concatenate([f[:8].reshape(-1, 3), f[-8:].reshape(-1, 3)])) for f in frames]
    ok = [abs(e - np.median(edge)) < 6 for e in edge]
    for i in range(len(frames) - 1, 0, -1):
        if not ok[i]: durs[i - 1] += durs[i]; del frames[i], durs[i]
    g = ground(frames)
    out = [Image.fromarray(cut(f, g), 'RGBA') for f in frames]
    out[0].save(dst, save_all=len(out) > 1, append_images=out[1:], duration=durs, loop=0, quality=86, method=4, lossless=False, allow_mixed=True)

if __name__ == '__main__':
    if len(sys.argv) == 3: run(sys.argv[1], sys.argv[2])
    else:
        for n in ('open', 'iterations'): run(f'public/media/works/glance-t1/{n}.webp', f'public/media/works/glance-t1/{n}-cut.webp')
