import {rng,library} from './lens.js'
// Triangle area sampling keeps the densely meshed jaw and barnacles from
// outweighing the flukes and pectoral fins. Return an anatomical fin tag.
export function scatter(count,seed){
 const rd=rng(seed),runs=[]
 let area=0
 for(const item of library.Humpback.children){
   const name=item.material.name
   if(name==='Pearl'||name==='Eye'||(name==='Skin'&&!item.name.startsWith('Megaptera')))continue
   const g=item.geometry,a=g.attributes.position.array,ix=g.index?.array
   for(let k=0;k<(ix?.length||a.length/3);k+=3){
    const i=3*(ix?ix[k]:k),j=3*(ix?ix[k+1]:k+1),l=3*(ix?ix[k+2]:k+2)
    let x=a[j]-a[i],y=a[j+1]-a[i+1],z=a[j+2]-a[i+2]
    let u=a[l]-a[i],v=a[l+1]-a[i+1],w=a[l+2]-a[i+2]
    area+=Math.hypot(y*w-z*v,z*u-x*w,x*v-y*u)*(name==='Fin'?1.16:name==='Fluke'?1.41:1)
    runs.push({area,a,i,j,l,fin:Number(name==='Fin')})
   }
 }
 let m=0,out=new Float32Array(count*4)
 for(let k=0;k<count;k++){
   const p=area*(k+rd())/count
   while(runs[m].area<p)m++
   let {a,i,j,l,fin}=runs[m],s=Math.sqrt(rd()),v=rd()*s
   for(let c=0;c<3;c++)out[4*k+c]=(1-s)*a[i+c]+(s-v)*a[j+c]+v*a[l+c]
   out[4*k+3]=fin
 }
 return out
}
