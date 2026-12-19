# Banana Exoskeleton: the data for the lab figure BananaFit (src/components/lab/BananaFit.astro).
# Runs the project's own optimizer (BananaBrain/Optimization.py, April 2025, unchanged) on the ten outlines it was run on
# for each of the three clusters that got a case (selected_objs_10/cluster0, 3, 4), and keeps the ring at every iteration.
# Writes src/components/lab/banana/fit.json: per cluster, the ten outlines (as the optimizer sees them: 100 points each,
# centred) and the 24-point ring at each of its 100 iterations, rounded to one decimal.
# Needs numpy, scipy, trimesh, matplotlib (the optimizer imports them). Run from the repo root:
#   python3 scripts/banana-fit-data.py /path/to/BananaBrain
import sys, os, json, contextlib, io
BB = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/Documents/GitHub/#ArchivedProj/BananaBrain')
sys.path.insert(0, BB)
import numpy as np
from Optimization import ContourOptimizer

OUT = 'src/components/lab/banana/fit.json'
os.makedirs(os.path.dirname(OUT), exist_ok=True)
r1 = lambda a: [[round(float(x), 1), round(float(y), 1)] for x, y in a]

data = {}
for c in (0, 3, 4):
    with contextlib.redirect_stdout(io.StringIO()):
        opt = ContourOptimizer(os.path.join(BB, f'selected_objs_10/cluster{c}'), num_points=24)
    poly, rings, energy = opt.polygon.copy(), [], []
    # The same loop as the project's main(): one gradient step a time, the topology check, 100 iterations
    for it in range(opt.max_iterations):
        e, _ = opt.compute_total_energy(poly)
        rings.append(r1(poly)); energy.append(round(float(e), 1))
        g = opt.compute_energy_gradient(poly)
        new = poly - opt.learning_rate * g
        if opt.check_topology(poly, new): poly = new
        else:
            k = .5
            while k > 1e-4:
                test = poly - opt.learning_rate * k * g
                if opt.check_topology(poly, test): poly = test; break
                k *= .5
    rings.append(r1(poly)); e, _ = opt.compute_total_energy(poly); energy.append(round(float(e), 1))
    # The interior angles at the end, as the project's angle plots show them
    ang = []
    for i in range(len(poly)):
        a, b, d = poly[i - 1], poly[i], poly[(i + 1) % len(poly)]
        v1, v2 = a - b, d - b
        ang.append(round(float(np.degrees(np.arccos(np.clip(v1 @ v2 / np.linalg.norm(v1) / np.linalg.norm(v2), -1, 1)))), 1))
    data[str(c)] = {'outlines': [r1(o) for o in opt.contours], 'rings': rings, 'energy': energy, 'angles': ang}
    print(f'cluster {c}: energy {energy[0]:.0f} -> {energy[-1]:.0f}, angles {min(ang)}-{max(ang)}')

json.dump(data, open(OUT, 'w'), separators=(',', ':'))
print(OUT, os.path.getsize(OUT) // 1024, 'KB')
