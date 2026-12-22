const SRV='';const FPS=30;
const SWITCHES = ['mugOn', 'kbOn', 'bookOn', 'paperOn', 'penOn', 'phonesOn', 'signOn'];
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const BASE = { ...params, loopOn: 0, refOn: 0, handlesOn: 0, torsoRed: 0 };
const still = (name, extra = {}) => ({ ...BASE, ...PRESETS[name], ...extra });
const mix = (a, b, k) => { const o = { ...b }; for (const key in b) o[key] = SWITCHES.includes(key) ? (k < 0.5 ? a[key] : b[key]) : a[key] * (1 - k) + b[key] * k; return o; };
const swap=(from,to,p,t)=>{const d=SWITCHES.filter(k=>k!=='signOn'&&from[k]!==to[k]);if(!d.length)return;const w=Math.max(0,Math.min(1,(t-.22)/.56));if(w<=0||w>=1){for(const k of d)p[k]=w<=0?from[k]:to[k];return;}
 const q={...p};for(const k of d){p[k]=from[k];q[k]=to[k];}return{p:q,w:w*w*(3-2*w)};};
const looped = (name, t, extra) => { const p = still(name, extra), off = loopOffsets(name, t); for (const k in off) p[k] += off[k]; return p; };

const signImgs = {};
await Promise.all(Object.entries(SIGNS).map(([k, src]) => new Promise(r => { const i = new Image(); i.onload = r; i.onerror = r; i.src = src; signImgs[k] = i; })));

let T;function picture(p,S_,_s=[],lineK=1){T??={ids:targetTex(S,SH),out:targetTex(S,SH),px:new Uint8Array(S*SH*4),cv:Object.assign(document.createElement('canvas'),{width:S,height:SH})};
 const keep={...params};Object.assign(params,p);renderScene(S,S/720*lineK,T.ids.f,T.ids.t,T.out.f,true,SH);
 gl.bindFramebuffer(gl.FRAMEBUFFER,T.out.f);gl.readPixels(0,0,S,SH,gl.RGBA,gl.UNSIGNED_BYTE,T.px);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 const x=T.cv.getContext('2d'),img=x.createImageData(S,SH);for(let y=0;y<SH;y++)img.data.set(T.px.subarray((SH-1-y)*S*4,(SH-y)*S*4),y*S*4);x.putImageData(img,0,0);Object.assign(params,keep);return T.cv;}
const copy = cv => { const c = Object.assign(document.createElement('canvas'), { width: cv.width, height: cv.height }); c.getContext('2d').drawImage(cv, 0, 0); return c; };

async function send(clip, n, cv) {
  const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
  await fetch(`${SRV}/frame?clip=${clip}&n=${n}`, { method: 'POST', body: blob });
}
const log = m => { window.capStatus = m; fetch(`${SRV}/log`, { method: 'POST', body: m }); };

// ---- a timeline of segments: hold a pose (looping if it has a loop) or move to the next one, like the app ----
// Moves start from whatever was on screen (mid-loop numbers), last 650 ms, ease in-out; signs fade out then in.
function timeline(steps, extra = {}) {
  const frames = []; let shown = null, shownPose = null;
  for (const st of steps) {
    const n = Math.round(st.s * FPS);
    if (st.to) {
      const from = shown, fromPose = shownPose, to = still(st.to, extra);
      for (let i = 1; i <= n; i++) {
        const t = i / n, p = mix(from, to, ease(t)); const other = swap(from, to, p, t);
        const signs = [];
        if (t < 0.5 && from.signOn) signs.push({ pose: fromPose, alpha: 1 - t * 2 });
        if (t >= 0.5 && to.signOn) signs.push({ pose: st.to, alpha: (t - 0.5) * 2 });
        frames.push({ p, signs, other }); shown = p;
      }
      shownPose = st.to;
    } else {
      const L = LOOPS[st.hold];
      for (let i = 0; i < n; i++) {
        const t0 = st.from ?? 0, t = L ? t0 + (i / FPS) * 1000 / L.ms : 0;
        const p = L ? looped(st.hold, t, extra) : still(st.hold, extra);
        frames.push({ p, signs: p.signOn ? [{ pose: st.hold, alpha: 1 }] : [] }); shown = p;
      }
      shownPose = st.hold;
    }
  }
  return frames;
}

const IDLE='idle（托腮握杯）';const S=1080,SH=1350;
/** b over a, with only the part of b below `edge` (px) showing — the costume clip's soft wipe. */
function wipe(top, bottom, edge) {
  const out = copy(top), x = out.getContext('2d'), soft = 0.035 * S;
  const g = x.createLinearGradient(0, edge - soft, 0, edge); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
  const m = copy(bottom), mx = m.getContext('2d'); mx.globalCompositeOperation = 'destination-in'; mx.fillStyle = g; mx.fillRect(0, 0, S, SH);
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = g; x.fillRect(0, 0, S, SH);
  x.globalCompositeOperation = 'source-over'; x.drawImage(m, 0, 0);
  return out;
}
const shifted = (cv, dy) => { const c = Object.assign(document.createElement('canvas'), { width: S, height: SH }); c.getContext('2d').drawImage(cv, 0, dy); return c; };
/** The monkey with the sheet over it, the sheet cut off below a wavy hem at `hem` px, the hem drawn with the app's line. */
function liftHem(bare, sheet, hem, u) {
  const A = 0.018 * S, wave = x => hem + A * Math.sin(x / S * 2 * Math.PI * 2.2 + u * 5);
  const curve = (c, close) => { c.beginPath(); c.moveTo(0, wave(0)); for (let x = 8; x <= S; x += 8) c.lineTo(x, wave(x)); if (close) { c.lineTo(S, -S); c.lineTo(0, -S); c.closePath(); } };
  const top = copy(sheet), tx = top.getContext('2d');
  tx.globalCompositeOperation = 'destination-in'; curve(tx, true); tx.fill();             // sheet above the hem only
  const line = Object.assign(document.createElement('canvas'), { width: S, height: SH }), lx = line.getContext('2d');
  lx.lineWidth = 3 * S / 1080; lx.strokeStyle = '#000'; curve(lx, false); lx.stroke();
  lx.globalCompositeOperation = 'destination-in'; lx.drawImage(sheet, 0, 0);              // the hem line only where there is cloth
  const out = bare.getContext('2d'); out.drawImage(top, 0, 0); out.drawImage(line, 0, 0);
  return bare;
}

Object.assign(window,{swap,BASE,still,mix,looped,picture,timeline,send,copy,wipe,shifted,liftHem,ease,IDLE,S,FPS});window.ready=1;
