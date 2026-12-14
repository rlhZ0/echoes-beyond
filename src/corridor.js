// The camera and all sail tips share this curved lane. Sweep a capsule
// around it once when placing rocks. Bounds include rotation, roll and fins.
export function line(s){
 const u=-.69+.068*s
 const v=1/(1+Math.exp((s-5)*.87)),out=1/(1+Math.exp((19.43-s)*.92))
 const d=60.6+6.4*v+10*out+1.49*Math.sin(s*.87)
 const h=19*Math.exp(-s*.213)+.72*Math.sin(s*1.33)-.36-13*out
 return [-d*Math.sin(u),h,d*Math.cos(u)]
}
export const shipScale=.39,lead=2.25,hullRadius=5.88*shipScale
const steps=420
const arc=Array.from({length:steps+1},(_,i)=>line(i*(23+lead)/steps))
export function clearance(x,y,z,h){
 // Broad phase on the local polar angle, widened by four neighbouring units.
 let a=(Math.atan2(-x,z)+.69)/.068
 let index=Math.floor(a*steps/(23+lead))
 const r=h+hullRadius+.23
 for(let i=Math.max(0,index-29);i<Math.min(steps,index+29);i++){
   const p=arc[i],b=arc[i+1]
   const j=x-p[0],k=y-p[1],l=z-p[2]
   if(j*j+k*k+l*l>(r+.8)**2)continue
   const u=b[0]-p[0],v=b[1]-p[1],w=b[2]-p[2]
   const t=Math.min(1,Math.max(0,(j*u+k*v+l*w)/(u*u+v*v+w*w)))
   if((j-u*t)**2+(k-v*t)**2+(l-w*t)**2<r*r)return false
 }
 return true
}
export function belt(random,emit){
 for(let pass=0;pass<4;pass++){
  const count=[25900,2260,98,23][pass]
  for(let j=0;j<count;j++){
   const phi=(random()-.5)*(pass?1.88:2.66)+1.94
   const radius=pass===0?45+random()*38:60+(random()-.5)*(pass===1?27:22)
   const h=pass===0?.014+random()**4*.175:pass===1?.071+random()**3*.62:pass===2?.8+random()**2*1.25:1.24+random()*1.36
   const x=radius*Math.cos(phi),z=radius*Math.sin(phi),y=(random()-.5)*(pass===0?1.81:pass===1?6.8:13.5)
   const angle=[random()*6.28,random()*6.28,random()*6.28]
   if(clearance(x,y,z,h*1.34))emit(pass,x,y,z,h,angle)
  }
 }
}
