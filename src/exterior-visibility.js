// Conservative projected rectangles for the *opaque* parts of Zhongyuan.
// No portals, windows, paths or voids are occluders. In particular 07 has
// walkable rooms and stairs and is never treated as an opaque building.
// All coordinates here are renderer XYZ, with Z increasing towards the south.
const drift=1.23;
export function corePlanes(houses){
 const planes=[];
 for(const h of houses){
  if(h.id===7)continue;
  const {x,y,length,width,slope}=h;
  const c=1/Math.sqrt(1+slope*slope),s=slope*c;
  // Interior of the extruded masonry in zfacade4.shell, excluding stair
  // notches through all floors. Keep margins inside its solid volume.
  const south=-width*.5+(h.face<0?7.245:1.93);
  const north= width*.5-(h.face>0?7.14:2.32);
  const mid=.5*(north+south),dy=mid/c;
  const half=Math.min((length*.5-.29-Math.abs(s*dy))/c, (north-mid)/Math.max(1e-5,Math.abs(s)));
  const base=h.h-1.18,top=h.h+3*h.floors-.21;
  if(half<1||north<=south)throw Error('Invalid occluder '+h.id);
  planes.push([2,-y-dy,x-half,x+half,base,top]);
  // Shorter end planes inside both gables. Same rectangular clearance,
  // with the tilt of the axis included in the north and south endpoints.
  for(const sign of [-1,1]){
    const u=(length*.5-.81)*sign;
    planes.push([0,x+u,-y-(north+s*u)/c,-y-(south+s*u)/c,base,top]);
  }
 }
 return planes;
}

// Each cone below covers only points behind a particular wall for EVERY
// eye in a +/- drift cube. Local translation between refreshes and view
// rotation (including the camera zoom) cannot uncover clipped geometry.
function lower(delta,d){
 const n=delta+drift;
 return n/(n>0?d-drift:d+drift);
}
function upper(delta,d){
 const n=delta-drift;
 return n/(n<0?d-drift:d+drift);
}
export function courtVisibility(cores=[]){
 const cones=cores.map(([axis,p,left,right,base,top])=>({axis,p,left,right,base,top}));
 const active=[];
 function setup(x,y,z){
  active.length=0;
  for(const q of cones){
   const sideways=q.axis===0;
   const offset=q.p-(sideways?x:z);
   const d=Math.abs(offset);
   if(d<=drift+.116||d>154)continue;
   const a=sideways?z:x;
   if(Math.max(q.left-a,a-q.right)>d*1.66+5)continue;
   q.positive=offset>0;
   q.l=lower(q.left-a,d);q.r=upper(q.right-a,d);
   q.b=lower(q.base-y,d);q.t=upper(q.top-y,d);
   active.push(q);
  }
  return active.length;
 }
 function hidden(box){
  // Four bounding rays and the near side of the box suffice. Each
  // inequality is evaluated at the worst corner of the complete AABB.
  for(let j=0;j<active.length;j++){
   const q=active[j],a=q.axis;
   const near=q.positive?box[a]-q.p:q.p-box[a+3];
   if(near<.012)continue;
   const far=q.positive?box[a+3]-q.p:q.p-box[a];
   const i=2-a;
   if(box[i]<q.left+q.l*(q.l>0?far:near))continue;
   if(box[i+3]>q.right+q.r*(q.r<0?far:near))continue;
   if(box[4]>q.top+q.t*(q.t<0?far:near))continue;
   if(box[1]<q.base+q.b*(q.b>0?far:near))continue;
   return true;
  }
  return false;
 }
 return {setup,hidden};
}
export function renderBounds(sphere,layout){
 if(layout?.length===12)return new Float64Array(layout.slice(6));
 const {center:{x,y,z},radius:r}=sphere;
 return new Float64Array([x-r,y-r,z-r,x+r,y+r,z+r]);
}
export function distanceSquared(box,x,y,z){
 const dx=Math.max(0,box[0]-x,x-box[3]);
 const dy=Math.max(0,box[1]-y,y-box[4]);
 const dz=Math.max(0,box[2]-z,z-box[5]);
 return dx*dx+dy*dy+dz*dz;
}
