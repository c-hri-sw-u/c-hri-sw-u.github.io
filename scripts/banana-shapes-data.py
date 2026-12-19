# Banana Exoskeleton: the data for the lab figure BananaShapes (src/components/lab/BananaShapes.astro).
# From BananaBrain (April 2025): the six clusters K-Means found (banana_classification/), each with its size, its
# features' means, and outlines of its bananas as the alignment step left them (overlapping_objs/); cluster 5, four
# bananas, was never aligned, so its outlines are the standardized ones (contour_data/), centred.
# Writes src/components/lab/banana/shapes.json. Needs numpy. Run from the repo root:
#   python3 scripts/banana-shapes-data.py /path/to/BananaBrain
import sys, os, json, glob, csv
import numpy as np
BB = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/Documents/GitHub/#ArchivedProj/BananaBrain')
OUT = os.path.join(os.getcwd(), 'src/components/lab/banana/shapes.json')
os.chdir(BB)
r1 = lambda a: [[round(float(x), 1), round(float(y), 1)] for x, y in a]
objpts = lambda f: np.array([[float(v) for v in l.split()[1:3]] for l in open(f) if l.startswith('v ')])
csvpts = lambda f: np.array([[float(r['x']), float(r['y'])] for r in csv.DictReader(open(f)) if r['contour_type'] == 'full_contour'])

rows = list(csv.DictReader(open('banana_classification/banana_clusters_remapped.csv')))
FEAT = ['curvature_index', 'max_curvature_position', 'length_diameter_ratio']
out = []
for k in range(6):
    mine = [r for r in rows if r['new_cluster'] == str(k)]
    files = sorted(glob.glob(f'overlapping_objs/cluster{k}/*.obj'))
    if files:
        pts = [objpts(f) for f in files[:: max(1, len(files) // 40)][:40]]
    else:
        pts = [csvpts(f) for f in sorted(glob.glob(f'contour_data/cluster_{k}/*.csv'))]
    allp = np.vstack(pts); c = (allp.min(0) + allp.max(0)) / 2
    out.append({'cluster': k, 'n': len(mine), 'aligned': bool(files),
                'mean': {f: round(float(np.mean([float(r[f]) for r in mine])), 3) for f in FEAT},
                'outlines': [r1((p - c)[::3]) for p in pts]})
    print(k, len(mine), len(pts), 'aligned' if files else 'standardized')
json.dump(out, open(OUT, 'w'), separators=(',', ':'))
print(OUT, os.path.getsize(OUT) // 1024, 'KB')
