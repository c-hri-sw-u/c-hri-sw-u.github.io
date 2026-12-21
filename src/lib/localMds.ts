// Minimize local distance stress plus squared displacement from score anchors.
// Distances are Euclidean on normalized embeddings, aligned with the input order.
export function localMds(anchors:number[][], items:{id:string; nearest:string[]; distances:number[]}[], fixedY?:number[], strength=0.4) {
  const xy=anchors.map((a,i)=>[a[0], fixedY?.[i] ?? a[1]]);
  const edges=items.flatMap((a,i)=>items.slice(i+1).map((b,k)=>{
    const j=i+k+1;
    const near=a.nearest.includes(b.id)||b.nearest.includes(a.id);
    return {i,j,near,target:60*a.distances[j]};
  }));
  for(let pass=0;pass<400;pass++){
    const grad=xy.map((p,i)=>p.map((v,k)=>v-anchors[i][k]));
    for(const {i,j,near,target} of edges){
      const dx=xy[i][0]-xy[j][0],dy=xy[i][1]-xy[j][1];
      const r=Math.hypot(dx,dy);
      const force=(near ? strength*(r-target):0)+5*Math.min(0,r-28);
      const angle=r?Math.atan2(dy,dx):i+j;
      for(const [k,s] of [Math.cos(angle),Math.sin(angle)].entries()){
        grad[i][k]+=force*s;
        grad[j][k]-=force*s;
      }
    }
    xy.forEach((p,i)=>{
      const a=anchors[i];
      for(let k=0;k<(fixedY?1:2);k++){
        const sign=a[k]<0?-1:1;
        p[k]=sign*Math.max(14,Math.min(168,sign*(p[k]-.035*grad[i][k])));
      }
      // Cap movement at one sixth of the map width, preserving the quadrant.
      if(fixedY){
        // Spend only the remaining displacement budget on the horizontal axis.
        const maxX=Math.sqrt(Math.max(0,56**2-(p[1]-a[1])**2));
        p[0]=a[0]+Math.max(-maxX,Math.min(maxX,p[0]-a[0]));
        return;
      }
      const factor=Math.max(1,Math.hypot(p[0]-a[0],p[1]-a[1])/56);
      for(let k=0;k<2;k++)p[k]=a[k]+(p[k]-a[k])/factor;
    });
  }
  return xy;
}
