// Equal area for all outlines. Polygonal corners use quadratic fillets.
// The smooth family uses a periodic radial curve with an exact circular limit.
export function studyShape(n:number,depth:number,smooth:boolean){
  if(smooth && !depth) return 'M-13 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z';
  type V=[number,number];
  const polar=(r:number,t:number):V=>[r*Math.cos(t),r*Math.sin(t)];
  const cross=(a:V,b:V)=>a[0]*b[1]-a[1]*b[0];
  const v:V[]=[];
  const count=smooth?n*32:depth?2*n:n;
  for(let i=0;i<count;i++){
    const t=i*2*Math.PI/count;
    const r=smooth?1+[0,.095,.21][depth]*Math.cos(n*t):
      depth&&i%2?Math.cos(Math.PI/n)*(depth===1?.82:.57):1;
    v.push(polar(r,t+Math.PI/2+(n===4?Math.PI/4:0)));
  }
  const f=smooth ? .5 : 0;
  const mix=(a:V,b:V):V=>[a[0]*(1-f)+b[0]*f,a[1]*(1-f)+b[1]*f];
  let area=0;
  const arcs=v.map((b,i)=>{
    const next=v[(i+1)%count],a=mix(b,v[(i+count-1)%count]),c=mix(b,next);
    area+=((2*cross(a,b)+cross(a,c)+2*cross(b,c))/3+cross(c,mix(next,b)))/2;
    return [a,b,c];
  });
  const k=13*Math.sqrt(Math.PI/area);
  const xy=(p:V)=>p.map(x=>(x*k).toFixed(3)).join(' ');
  return arcs.map(([a,b,c],i)=>(i?'L':'M')+xy(a)+(smooth?'Q'+xy(b)+' '+xy(c):'')).join('')+'Z';
}
