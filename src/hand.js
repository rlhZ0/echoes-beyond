import {state,rng,clamp,S,TA} from './lens.js'
export function autograph(ctx,person,x,y,w,h){
 if(!person?.name)return
 ctx.save();ctx.fillStyle='#663221';ctx.textBaseline='middle'
 ctx.font='500 '+Math.round(h*.69)+'px "KaiTi","Kaiti SC","STKaiti","Noto Serif SC","SimSun",serif'
 ctx.textAlign='center';ctx.fillText(person.name,x+w/2,y+.52*h,w-.12*h)
 ctx.restore()
}
// A name seeds a tiny pitch sequence shared by the ocean and the far shore.
export function sign(name){
 const letters=Array.from(name.normalize('NFC').trim().replace(/[\p{Cc}\p{Cf}]/gu,'')).slice(0,12)
 if(!letters.length)return null
 let code=2166136261
 for(const c of letters)code=Math.imul(code^c.codePointAt(0),16777619)>>>0
 const rand=rng(code),pitches=Array.from({length:8},(_,i)=>i===7?0:Math.floor(8*rand()))
 return {name:letters.join(''),shape:rand(),pitches}
}
export function sparks(c){
 let dots=[],w,h,ctx=c.getContext('2d'),previous=null
 const ca=document.createElement('canvas');ca.width=1600;ca.height=200
 const pen=ca.getContext('2d',{willReadFrequently:true})
 function sample(person){
   previous=person;dots=[]
   if(!previous)return
   const random=rng(1765)
   pen.clearRect(0,0,1600,200)
   pen.textBaseline='middle';pen.textAlign='center';pen.fillStyle='white'
   pen.font='500 151px "Georgia","Noto Serif SC","SimSun",serif'
   pen.fillText(previous.name,800,101,1550)
   let img=pen.getImageData(0,0,1600,200).data
   for(let i=0;i<140000&&dots.length<5600;i++){
     const x=~~(random()*1600),y=~~(random()*200)
     if(img[(y*1600+x)*4+3]>96)dots.push([x-800,y-100,random(),random(),random()])
   }
 }
 return (person=state.ink)=>{
   if(w!==state.width||h!==state.height){c.width=w=state.width;c.height=h=state.height}
   if(previous!==person)sample(person)
   ctx.clearRect(0,0,w,h)
   const k=S(60,62.65,state.time),lift=state.time<=60?S(.1,1.16,state.t-state.signed):1
   const s=Math.min(h*.14/156,w*.74/Math.max(530,(previous?.name.length||1)*151))
   for(let [x,y,r,j,l] of dots){
     const age=clamp(k*1.45-.41*l),a=j*TA+age*3.1
     const scatter=(1-lift)*.24+age*age
     const size=(.41+r*1.89)*(h/1200)
     ctx.fillStyle=r<.24?'#a4e6ff':'#ffdaa4'
     ctx.globalAlpha=(.42+.53*Math.sin(j+state.t*.77)**2)*(1-age)*lift
     ctx.fillRect(w*.5+x*s*(1-age)+h*scatter*Math.cos(a)*l,h*(.299+.18*age)+y*s+h*scatter*Math.sin(a)*l+Math.sin(6*l+state.t)*s*3.1,size,size)
   }
 }
}
