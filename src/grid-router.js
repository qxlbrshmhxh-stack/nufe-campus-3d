// Outdoor A* excerpt from Z30F/4281 route.js.
// Integer A* over the same half-metre cells as the movement controller.
export function routeFinder(plan,z,w){
 const count=plan.length,score=new Int32Array(count),from=new Int8Array(count);
 const costs=[39,23,18,10,11,46,16,32,18],steps=[1,w,-1,-w];
 return (start,end)=>{
   const endX=end%w,endY=Math.floor(end/w);
   const h=i=>10*(Math.abs(i%w-endX)+Math.abs(Math.floor(i/w)-endY));
   score.fill(2147483647);score[start]=0;
   const buckets=Array.from({length:128},()=>[]);
   let priority=h(start),queued=1;
   buckets[priority%128].push(start);
   while(queued){
     while(!buckets[priority%128].length)priority++;
     const here=buckets[priority%128].pop();queued--;
     if(score[here]+h(here)!==priority)continue;
     if(here===end){
       const path=[];
       for(let i=end;i!==start;i-=steps[from[i]])path.push(i);
       path.push(start);return Int32Array.from(path.reverse());
     }
     for(let k=0;k<4;k++){
       const i=here+steps[k];
       if(i<0||i>=count||plan[i]>=128||Math.abs(i%w-here%w)>1)continue;
       const rise=Math.abs(z[here]-z[i]);
       if(rise>40)continue;
       const g=score[here]+costs[plan[i]]+Math.floor(rise*.4);
       if(g>=score[i])continue;
       score[i]=g;from[i]=k;queued++;buckets[(g+h(i))%128].push(i);
     }
   }
   return new Int32Array();
 };
}
