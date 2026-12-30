# Cuts T1's two reel pictures out of their grey ground so they lie on the reel's frosted vellum:
#   glance-t1/open.webp       -> open-cut.webp        (animated: the lid sliding open)
#   glance-t1/iterations.webp -> iterations-cut.webp  (four bodies, one after another)
# The originals stay as they are for the work page.
# The ground is a smooth grey (darker at the corners); a surface fitted to the frame's edges stands in for it.
# The case is drawn as a clean rounded rectangle over the extent the device fills (colour alone frays its
# edge, light grey on grey); what stands out of it (earbuds, the top button) is taken by colour. What is
# only darker than the ground is the device's shadow, kept as black at that strength. Run: python3 scripts/t1-cutout.py [in] [out]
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

R = 24   # the case's corner radius, in pixels of the renders

def rounded(h, w, x0, y0, x1, y1, r, k=4):
    """A rounded rectangle as a soft mask, drawn k times larger and shrunk, so its edge is smooth."""
    big = np.zeros((h * k, w * k), np.uint8)
    X0, Y0, X1, Y1, rr = [int(round(v * k)) for v in (x0, y0, x1, y1, r)]
    cv2.rectangle(big, (X0 + rr, Y0), (X1 - rr, Y1), 255, -1); cv2.rectangle(big, (X0, Y0 + rr), (X1, Y1 - rr), 255, -1)
    for cx, cy in ((X0 + rr, Y0 + rr), (X1 - rr, Y0 + rr), (X0 + rr, Y1 - rr), (X1 - rr, Y1 - rr)):
        cv2.circle(big, (cx, cy), rr, 255, -1, cv2.LINE_AA)
    return cv2.resize(big, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255

def cut(f, g):
    L, G = f.mean(2), g.mean(2); h, w = L.shape
    up, down = (f - g).max(2), (g - f).max(2)
    light = (up > 10) | (L < G * .45)                      # the body is lighter than the ground; its screen far darker
    dev = light | (down > 36)                              # the open case's inside is darker than any shadow
    # the case: one rounded block (lid over base) whose sides are straight. Its extent from the columns and
    # rows the device fills, its outline drawn, not taken from the colours, so the edge stays clean
    cs = light[:, 20:-20].sum(0); cols = np.where(cs > .4 * cs.max())[0] + 20; x0, x1 = cols[0], cols[-1]
    rs = dev[:, x0:x1 + 1].sum(1); rows = np.where(rs > .5 * (x1 - x0))[0]; y0, y1 = rows[0], rows[-1]
    body = rounded(h, w, x0 - .5, y0 - .5, x1 + .5, y1 + .5, R)
    # what stands out of it (the earbuds coming out at the sides, the button on top): by colour, cleaned up
    near = np.zeros((h, w), np.uint8); near[max(0, y0 - 14):y1 + 14] = 1   # the earbuds fly in from beyond the frame's sides
    out = (((up > 8) | (down > 40)) & (cv2.dilate((body > .02).astype(np.uint8), np.ones((5, 5), np.uint8)) == 0)).astype(np.uint8) & near
    out = cv2.morphologyEx(out, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    out = cv2.morphologyEx(out, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))
    n, lab, st, _ = cv2.connectedComponentsWithStats(out); keep = np.zeros_like(out)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > 40: keep[lab == i] = 1
    # join them to the case across the few pixels left out beside it, and fill them in
    keep = np.maximum(keep, (body > .5).astype(np.uint8))
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    ff = keep.copy(); msk = np.zeros((h + 2, w + 2), np.uint8); cv2.floodFill(ff, msk, (0, 0), 1); keep = keep | (1 - ff)
    # the earbuds are soft and fast: a little of the ground left round them, feathered out
    extra = cv2.GaussianBlur(cv2.dilate(keep, np.ones((3, 3), np.uint8)).astype(np.float32), (7, 7), 0)
    a_dev = np.maximum(body, extra)
    shade = np.clip((G - L) / G * 1.3, 0, .55)
    shade = cv2.GaussianBlur(shade, (5, 5), 0); shade[shade < .025] = 0
    shade[:max(0, y0 - 30)] = 0
    a = np.maximum(a_dev, shade * (1 - a_dev))
    rgb = np.where(a_dev[..., None] > 0, f, 0)
    e = (a_dev > 0) & (a_dev < 1)
    rgb[e] = np.clip((f[e] - (1 - a_dev[e, None]) * g[e]) / np.maximum(a_dev[e, None], .35), 0, 255)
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
