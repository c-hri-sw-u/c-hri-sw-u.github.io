import data from '../data/map-projections.json';
import { works, physical, speculative } from '../data/map-scores';
import { localMds } from './localMds';

// Both layouts include the two reserves in calibration, even when hidden on the map.
const items=data.points;
type Vec=number[];
const dist=(a:Vec,b:Vec)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function fit(points:Vec[]){
  const scale=168/Math.max(...points.flat().map(Math.abs));
  return points.map(([x,y])=>[x*scale,-y*scale]);
}
export const pc=fit(items.map(p=>p.pc));
export const radial=fit(items.map(({pc:[x,y]})=>{
  const k=Math.max(1e-9,Math.hypot(x,y))**(-.55);
  return [x*k,y*k];
}));
export function relax(points:Vec[]){
 const pos=points.map(p=>p.slice());
 for(let pass=0;pass<240;pass++){
   for(let i=0;i<pos.length;i++){
     const a=pos[i];
     for(let k=0;k<2;k++) a[k]+=(points[i][k]-a[k])*.05*(1-pass/240);
     for(const b of pos.slice(i+1)){
       const r=dist(a,b);
       if(r>=28)continue;
       const angle=Math.atan2(a[1]-b[1],a[0]-b[0]);
       for(const [k,u] of [Math.cos(angle),Math.sin(angle)].entries()){
         const shift=u*(28-r)/2;
         a[k]+=shift;b[k]-=shift;
       }
     }
   }
 }
 return pos;
}
export const mds=fit(items.map(p=>p.mds));
export const anchors=items.map(r=>[speculative(works[r.id]),physical(works[r.id])].map(v=>(v-.5)*336));
export const anchored=localMds(anchors,items);
export const blended=relax(pc.map((p,i)=>p.map((v,j)=>(v+mds[i][j])/2)));
