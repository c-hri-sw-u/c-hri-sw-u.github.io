"""Direct projections, PCA and average-linkage clustering. Run from the project root."""
import json
from pathlib import Path
import subprocess
import numpy as np
from sklearn.cluster import AgglomerativeClustering
from sklearn.decomposition import PCA
from sklearn.manifold import MDS
from sklearn.metrics import silhouette_score
from sentence_transformers import SentenceTransformer

cards = json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"""
import {cards} from './src/data/map-cards.ts';
import {works,onMap} from './src/data/map-scores.ts';
console.log(JSON.stringify(Object.fromEntries(Object.entries(cards).filter(([id])=>onMap(works[id])||works[id].pick==='reserve'))));
"""]))
model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2',device='cpu',local_files_only=True)
def unit(x):
    return x / np.linalg.norm(x,axis=-1,keepdims=True)

def encode(text):
    assert all(len(model.tokenizer.encode(t)) <= model.max_seq_length for t in text)
    return model.encode(text,normalize_embeddings=True,show_progress_bar=False).astype(float)

fields = ['origin','made','handed','met','need','means']
v = unit(np.mean([encode([c[k]['why'] if k=='origin' else c[k] for c in cards.values()]) for k in fields],axis=0))
poles = {
 'Grounded':['The project addresses an existing practical need in everyday life.', 'People can use the design today with available technology and familiar routines.', 'The solution works under current social and technical conditions.'],
 'Speculative':['The project explores a hypothetical future and questions how people might live.', 'The proposal imagines capabilities beyond available technology and unfamiliar routines.', 'The scenario depends on radically different social or technical conditions.'],
 'Digital':['The work consists of software, data and digital interfaces.', 'People interact with the work on a screen through a computer or phone.', 'The design takes the form of code, virtual content or a web application.'],
 'Physical':['The work consists of tangible materials, mechanical parts or built structures.', 'People handle, wear or walk through the designed object or space.', 'The design takes the form of a fabricated device, installation or architecture.']}
p = np.array([unit(encode(sentences).mean(axis=0)) for sentences in poles.values()])
axes = unit(p[1::2]-p[::2])
projection = v @ axes.T
# Equal cosine similarity to both poles is the midpoint. Never clip a point.
extent = abs(projection).max(axis=0)
pca = PCA(n_components=2,svd_solver='full')
pc = pca.fit_transform(v)
# Pairwise Euclidean distances between unit vectors preserve cosine rankings.
mds = MDS(n_components=2, random_state=42, n_init=32, max_iter=1000, eps=1e-8).fit_transform(v)
# Orthogonal alignment makes layouts comparable without altering distances.
u,_,vt = np.linalg.svd(mds.T @ pc)
mds = mds @ (u @ vt)
neighbors = np.argsort(-v @ v.T, axis=1)[:,1:4]
labels = {}
scores = {}
for k in range(2,9):
    labels[k] = AgglomerativeClustering(n_clusters=k,linkage='average',metric='cosine').fit_predict(v)
    scores[k] = silhouette_score(v,labels[k],metric='cosine')
best = max(scores,key=scores.get)
names = list(cards)
result = dict(poles=poles,fields=fields,variance=pca.explained_variance_ratio_.tolist(),silhouette=scores,best=best,
    extent=extent.tolist(),pcExtent=float(abs(pc).max()),points=[dict(id=id,projection=projection[i].tolist(),
    pc=pc[i].tolist(),mds=mds[i].tolist(),distances=np.linalg.norm(v-v[i],axis=1).round(7).tolist(),nearest=[names[j] for j in neighbors[i]],clusters={k:int(a[i]) for k,a in labels.items()}) for i,id in enumerate(names)])
Path('src/data/map-projections.json').write_text(json.dumps(result,indent=2)+'\n')
print(scores,result['variance'])
for k in range(best):
    print(k,[n for n,l in zip(names,labels[best]) if l==k])
