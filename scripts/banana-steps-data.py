# Banana Exoskeleton: the data for the lab figure BananaSteps (src/components/lab/BananaSteps.astro).
# Runs the project's own geometry code (BananaBrain/banana_cluster_6.py, BananaGeometryAnalyzer, April 2025, unchanged)
# on one of the collected bananas, and keeps what each step found: the outline, back and belly, the centreline, the
# widest cross-section, and the transform that levels it and scales its widest diameter to 100.
# Writes src/components/lab/banana/steps.json and public/media/works/banana-exoskeleton/steps-<name>.webp (the cut-out,
# its blue ground made transparent). Also adds, for the end of the figure, 24 other bananas from each of clusters 0 to 4,
# standardized, with how the alignment step moved each (see below).
# Needs numpy, scipy, opencv-python-headless, scikit-learn, matplotlib. Run from the repo root:
#   python3 scripts/banana-steps-data.py /path/to/BananaBrain [banana_raw_00213]
import sys, os, io, json, contextlib, glob, csv
import numpy as np, cv2
BB = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/Documents/GitHub/#ArchivedProj/BananaBrain')
NAME = sys.argv[2] if len(sys.argv) > 2 else 'banana_raw_00126'
REPO = os.getcwd()
sys.path.insert(0, BB)
import matplotlib; matplotlib.use('Agg')
from banana_cluster_6 import BananaGeometryAnalyzer

os.chdir(BB)
a = BananaGeometryAnalyzer(f'no_repeats/{NAME}.jpg')
with contextlib.redirect_stdout(io.StringIO()):
    ok, msg, _ = a.process(save_contours=False, extract_features=True)
assert ok, msg
r1 = lambda arr: [[round(float(x), 1), round(float(y), 1)] for x, y in np.asarray(arr)]

# The widest cross-section: its centre on the centreline and its two ends on the outline
i = int(np.argmax(a.diameters_find_min_max))
c, e1, e2 = a.cross_sections_find_min_max[i]
h, w = a.original_image.shape[:2]
# How the code moved it, as one turn, one scale and one shift (a least-squares fit from the outline to its standardized
# self), so the figure can turn it smoothly rather than slide each point
P, Q = np.asarray(a.parametrized_contour, float), np.asarray(a.standardized_parametrized_contour, float)
pc, qc = P.mean(0), Q.mean(0); U, S_, Vt = np.linalg.svd((P - pc).T @ (Q - qc)); Rm = (U @ Vt).T
if np.linalg.det(Rm) < 0: Vt[-1] *= -1; Rm = (U @ Vt).T
sc = S_.sum() / ((P - pc) ** 2).sum()
fit = {'angle': round(float(np.degrees(np.arctan2(Rm[1, 0], Rm[0, 0]))), 2), 'scale': round(float(sc), 4),
       'from': [round(float(v), 1) for v in pc], 'to': [round(float(v), 1) for v in qc],
       'error': round(float(np.abs((P - pc) @ Rm.T * sc + qc - Q).max()), 2)}
out = {
    'name': NAME, 'size': [w, h],
    'outline': r1(a.parametrized_contour), 'back': r1(a.back_contour_with_stem), 'belly': r1(a.belly_contour_with_stem),
    'centerline': r1(a.centerline_with_stem), 'widest': r1([c, e1, e2]), 'diameter': round(float(a.diameters_find_min_max[i]), 1),
    'standard': r1(a.standardized_parametrized_contour), 'standardCenterline': r1(a.standardized_centerline),
    'fit': fit,
    'features': {k: round(float(v), 3) for k, v in a.classification_features.items()},
}

# Other bananas, to end on: each as the code left it standardized (contour_data/), and the turn, scale and shift that
# aligned it over the rest of its cluster (overlapping_objs/, the alignment step). The aligned files do not say which
# banana each one is, so each is matched to the standardized outline it is an exact turned and shifted copy of.
def proc(P, Q):
    pc, qc = P.mean(0), Q.mean(0); U, S_, Vt = np.linalg.svd((P - pc).T @ (Q - qc)); Rm = (U @ Vt).T
    if np.linalg.det(Rm) < 0: return 1e9, None
    sc = S_.sum() / ((P - pc) ** 2).sum()
    return float(np.abs((P - pc) @ Rm.T * sc + qc - Q).max()), {'angle': round(float(np.degrees(np.arctan2(Rm[1, 0], Rm[0, 0]))), 3), 'scale': round(float(sc), 5), 'from': [round(float(v), 2) for v in pc], 'to': [round(float(v), 2) for v in qc]}
def objpts(f): return np.array([[float(v) for v in l.split()[1:3]] for l in open(f) if l.startswith('v ')])
def csvpts(f): return np.array([[float(r['x']), float(r['y'])] for r in csv.DictReader(open(f)) if r['contour_type'] == 'full_contour'])
others, mine = [], None
for k in range(5):
    src = {os.path.basename(f)[:-4]: csvpts(f) for f in glob.glob(f'contour_data/cluster_{k}/*.csv')}
    al = sorted(glob.glob(f'overlapping_objs/cluster{k}/*.obj'))
    pick = set(al[:: max(1, len(al) // 24)][:24])
    for f in al:
        A = objpts(f)
        err, name, tr = min(((e, n, t) for n, P in src.items() if len(P) == len(A) for e, t in [proc(P, A)]), key=lambda x: x[0])
        if err > .5: continue
        if name == NAME: mine = tr
        if f in pick: others.append({'cluster': k, 'pts': r1(src[name][::3]), 'align': tr})
out['others'] = others
out['align'] = mine
print('aligned', len(others), 'this banana aligned:', mine is not None)

# The cut-out: everything not the blue ground
im = a.original_image
b, g, r = (im[..., k].astype(int) for k in range(3))
alpha = (((b - np.maximum(r, g)) <= 70) * 255).astype(np.uint8)
alpha = cv2.erode(alpha, np.ones((3, 3), np.uint8), iterations=1)
rgba = np.dstack([im, alpha])
os.chdir(REPO)
os.makedirs('public/media/works/banana-exoskeleton', exist_ok=True)
cv2.imwrite(f'public/media/works/banana-exoskeleton/steps-{NAME}.webp', rgba, [cv2.IMWRITE_WEBP_QUALITY, 88])
json.dump(out, open('src/components/lab/banana/steps.json', 'w'), separators=(',', ':'))
print('ok', NAME, out['features'], len(others), 'others', os.path.getsize('src/components/lab/banana/steps.json') // 1024, 'KB')
