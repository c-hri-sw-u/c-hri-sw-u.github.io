"""Run from repo root with Node 22 and sentence-transformers (cached MiniLM)."""
import json
import subprocess
from pathlib import Path
import numpy as np
from sentence_transformers import SentenceTransformer

data = json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"""
import {cards} from './src/data/map-cards.ts';
import {works,onMap,PHYSICAL,NEED,MEANS} from './src/data/map-scores.ts';
const ids = Object.keys(works).filter(id=>onMap(works[id]) || works[id].pick==='reserve');
console.log(JSON.stringify([ids,cards,[...PHYSICAL,...NEED,...MEANS]]));
"""]))
ids,cards,criteria = data
fields = dict(substance=['made'], deliverable=['handed'], encounter=['met'], place=['met'],
              demand=['origin','need'], framing=['need'], scenario=['need'],
              tech=['means'], feasible=['means'], conditions=['means'])
model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2',device='cpu',local_files_only=True)
def encode(texts):
    assert all(len(model.tokenizer.encode(t)) <= model.max_seq_length for t in texts)
    return model.encode(texts, normalize_embeddings=True, show_progress_bar=False)
vectors = {k:encode([cards[i]['origin']['why'] if k=='origin' else cards[i][k] for i in ids])
           for k in sorted(set(sum(fields.values(),[])))}
expanded = json.loads(Path('scripts/map-anchors.json').read_text())
result = {i:{'original':{},'expanded':{}} for i in ids}
for c in criteria:
    k = c['key']
    for version,anchors in [('original', c['anchors']), ('expanded', expanded[k])]:
        assert len(anchors)==5
        similarities = np.mean([vectors[f] for f in fields[k]],axis=0) @ encode(anchors).T
        for i,row in zip(ids,similarities):
            result[i][version][k] = [round(float(v),6) for v in row]
Path('src/data/map-embedding.json').write_text(json.dumps(result,indent=2)+'\n')
