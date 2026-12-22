await import('/lib.js?'+Date.now());
const {BASE,still,mix,looped,picture,timeline,copy,wipe,shifted,liftHem,ease,IDLE,S,FPS}=window;
params.loopOn=0;
const SH=1350, VIEW={};
const signs={}; await Promise.all(Object.entries(SIGNS).map(([k,src])=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=src;signs[k]=i})));
const bare={...VIEW,ghostOn:0,santaOn:0}, ghost={...VIEW,ghostOn:1,santaOn:0}, santa={...VIEW,ghostOn:0,santaOn:1};
const N=s=>Math.round(s*FPS), out=[];
// daily
out.push(...timeline([{hold:'打字',s:2.1},{to:'灵光一现',s:.65},{hold:'灵光一现',s:1.2},{to:IDLE,s:.65},{hold:IDLE,s:.1},{to:'捧杯喝',s:.65},{hold:'捧杯喝',s:1.4},{to:IDLE,s:.65},{hold:IDLE,s:.2}],bare));
// the sheet comes down, a glance each way is one: left, held, back
const gl0=LOOPS[IDLE].moves[0]; gl0[1]=26; const g=timeline([{hold:IDLE,s:3.3,from:.21},{to:'注意到',s:.65},{hold:'注意到',s:1.5}],ghost), drop=N(.95), m0=N(3.3)+N(.65);
g.forEach((f,i)=>{ if(i<drop) f.lift=1-(i+1)/drop;
  for(const b of [m0+N(.45),m0+N(.8)]){const u=(i-b)/N(.25); if(u>0&&u<1) f.p={...f.p,ghostEyeH:f.p.ghostEyeH*(1-.88*Math.sin(Math.PI*u))};} });
gl0[1]=14; out.push(...g);
// the sheet is pulled off, a hat drops on
const n0=still('注意到',ghost), up=N(.95); for(let i=1;i<=up;i++) out.push({p:n0,signs:i<9?[{pose:'注意到',alpha:1-i/9}]:[],lift:i/up});
const hatY=BASE.santaY, land=N(.5), n1=still('注意到',santa);
for(let i=0;i<3;i++) out.push({p:{...n1,santaOn:0},signs:[]});
for(let i=1;i<=land;i++){const u=i/land; out.push({p:{...n1,santaY:hatY+1.15*(1-u*u)},signs:[]});}
for(let i=1;i<=N(.6);i++){const x=i/N(.6),d=-.06*Math.exp(-4*x)*Math.sin(x*9.42)*(1-x)*1.6; out.push({p:{...n1,santaY:hatY+d,headPitch:n1.headPitch-d*70,blink:Math.sin(Math.PI*Math.min(1,x/.55))},signs:[]});}
const s1=timeline([{hold:'注意到',s:.05},{to:'记笔记',s:.65},{hold:'记笔记',s:2.1},{to:'听歌',s:.65},{hold:'听歌',s:2.2},{to:'点赞',s:.65},{hold:'点赞',s:1.4}],santa);
s1.splice(0,N(.05)); s1.slice(0,N(.65)).forEach(f=>f.signs=f.signs.filter(x=>x.pose!=='注意到')); out.push(...s1);
// the hat flies off on the way back to the keys
const a=still('点赞',santa), b=still('打字',santa), bk=N(.75);
for(let i=1;i<=bk;i++){const u=i/bk, off=Math.min(1,u/.75), p={...mix(a,b,ease(u))}, other=swap(a,b,p,u), y={santaY:hatY+1.7*off*off,santaOn:off<1?1:0}; Object.assign(p,y); if(other)Object.assign(other.p,y); out.push({p,other,signs:u<.4?[{pose:'点赞',alpha:1-u/.4}]:[]});}
window.shots=out; window.tail=s1.length+bk;
function draw(f){ let cv=copy(picture(f.p,S,[],1.15));
  if(f.other){const o=picture(f.other.p,S,[],1.15),m=Object.assign(document.createElement('canvas'),{width:S,height:SH}),c=m.getContext('2d');c.globalAlpha=1-f.other.w;c.drawImage(cv,0,0);c.globalCompositeOperation='lighter';c.globalAlpha=f.other.w;c.drawImage(o,0,0);cv=m;}
  if(f.fall!==undefined) cv=wipe(cv,copy(picture({...f.p,ghostOn:0},S,[],1.15)),f.fall*1.05*SH);
  if(f.lift!==undefined){const u=f.lift,t=ease(u),dy=-.4*S*t,hem=(1-t)*1.02*SH+dy-t*.05*S; cv=liftHem(copy(picture({...f.p,ghostOn:0},S,[],1.15)),shifted(copy(picture({...f.p,ghostVeilOpacity:.5+.5*Math.min(1,u/.3)},S,[],1.15)),dy),hem,u);}
  const x=cv.getContext('2d'); for(const s of f.signs||[]) if(s.alpha>0&&signs[s.pose]){x.globalAlpha=s.alpha;x.drawImage(signs[s.pose],f.p.signX*S,SH-S+f.p.signY*S,S,S);x.globalAlpha=1;}
  return cv;}
window.render=async(clip,ids)=>{let q=[];for(const [j,i] of ids.entries()){const cv=draw(out[i]);q.push(window.send(clip,j,cv)); if(q.length>8){await Promise.all(q);q=[]}} await Promise.all(q);};
