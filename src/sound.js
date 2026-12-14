import {stage} from './foley.js'
import {clamp,loadAsset} from './lens.js'
export function score(){
 let ctx,master,buffer,drone,body,at=0,base=0,end=0,muted=false,wall=false
 let backing=null,studio,nextPhrase=0
 const voices=new Set()
 const now=()=>wall||!ctx?performance.now()/1000:ctx.currentTime
 const ready=(async()=>{
  const scoreData=await loadAsset('Tide.ogg')
  try{
   ctx=new AudioContext({latencyHint:'interactive',sampleRate:32000})
   master=ctx.createGain();master.gain.value=.78;const limiter=ctx.createDynamicsCompressor()
   limiter.threshold.value=-9;limiter.knee.value=7;limiter.ratio.value=7
   limiter.attack.value=.004;limiter.release.value=.19
   master.connect(limiter);limiter.connect(ctx.destination);studio=stage(ctx,master,voice)
   buffer=await ctx.decodeAudioData(scoreData)
  }catch(e){wall=true;console.warn('配乐未能解码',e)}
 })()
 function unlock(){
   if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{wall=true})
 }
 function ramp(g,val,duration){
   const t=ctx.currentTime
   g.cancelScheduledValues(t);g.setValueAtTime(g.value,t)
   g.linearRampToValueAtTime(val,t+duration)
 }
 function clear(){
   if(!ctx)return
   for(let [o,g] of voices){
    ramp(g.gain,0,.048)
    o.stop(ctx.currentTime+.055)
   }
   voices.clear();drone=body=backing=null;nextPhrase=0
 }
 function voice(o,volume=1){
   const g=ctx.createGain();g.gain.value=volume;g.connect(master);o.connect(g)
   const pair=[o,g];voices.add(pair)
   o.onended=()=>{voices.delete(pair);o.disconnect();g.disconnect()}
   return g
 }
 function note(hz,last,level=.05,delay=0,len=2,attack=.045){
   if(!ctx||!buffer)return
   let o=ctx.createOscillator(),g=voice(o,0).gain,s=ctx.currentTime+delay
   o.frequency.setValueAtTime(hz,s);o.frequency.exponentialRampToValueAtTime(last,s+len)
   g.setValueAtTime(.0001,s);g.linearRampToValueAtTime(level,s+attack)
   g.exponentialRampToValueAtTime(.0001,s+len)
   o.start(s);o.stop(s+len+.2)
 }
 function run(s,until,route){
   clear();at=s;end=until
   if(ctx&&ctx.state!=='running')unlock()
   wall=!ctx||ctx.state!=='running'||!buffer
   base=now()
   if(!buffer)return
   const src=ctx.createBufferSource()
   src.buffer=buffer
   const level=backing=voice(src,0)
   const span=end-at,t0=ctx.currentTime
   const rise=Math.min((at===60||at===228)?.036:.3,span*.24)
   ramp(level.gain,.94,rise)
   level.gain.setValueAtTime(.94,t0+Math.max(rise,span-.77))
   level.gain.linearRampToValueAtTime(.0,t0+span)
   src.start(ctx.currentTime,at,buffer.duration-at)
   if(at<257&&until>228){
     // The same four intervals are sung or answered in reverse.
     const intervals=route===1?[146.83,220,293.66,329.63]:[329.63,293.66,220,146.83]
     intervals.forEach((n,i)=>{
       const delay=228.09+i*1.73-at
       if(delay>=0){
        note(n,n*.998,.073,delay,3.9,.62)
        if(route>0)note(n*1.012,n*.741,.031,delay+.21,3.5,.81)
       }
     })
   }
 }
 function coast(stop){
   end=stop
   if(!backing||!ctx)return
   const remaining=stop-(at+now()-base),t0=ctx.currentTime,g=backing.gain
   g.cancelScheduledValues(t0)
   g.setValueAtTime(g.value,t0)
   const dt=Math.max(.011,remaining)
   g.linearRampToValueAtTime(.94,t0+Math.min(.21,dt*.26))
   g.setValueAtTime(.94,t0+Math.max(dt*.28,dt-.77))
   g.linearRampToValueAtTime(0,t0+dt)
 }
 function breathe(mode,place){
  clear()
  if(!buffer)return
  studio.air(mode==='visit'&&place!=='free'?place:mode)
  if(mode==='write'||place==='earth'||place==='pod')return
  const high=mode==='second'
  drone=ctx.createOscillator();body=voice(drone,0)
  drone.frequency.value=high?49:place==='earth'?110:mode==='write'?98:73.416
  ramp(body.gain,high?.034:.014,.88);drone.start()
  for(let j of [1.499,2.006]){
   let o=ctx.createOscillator(),g=voice(o,0)
   o.frequency.value=j*drone.frequency.value
   ramp(g.gain,.011/j,.94);o.start()
  }
 }
 function theme(pitches,place,rhythm=[]){
   if(!buffer)return
   const motif=pitches||[0,2,4,5,6,4,1,2]
   if(place==='pod'||place==='galaxy')return studio.cue(place==='galaxy'?'galaxy':'whale',motif[1])
   if(ctx.currentTime<nextPhrase)return
   const notes=[146.83,164.81,196,220,246.94,293.66,329.63,392]
   const reply=place==='reply'
   const timing=reply&&rhythm.length>1?rhythm.slice(0,4):[0,.55,1.16,2.03]
   nextPhrase=ctx.currentTime+timing.at(-1)+.65
   timing.forEach((at,i)=>{
    const n=notes[motif[reply?timing.length-1-i:i]]
    note(n,n*.998,.083,at,1.64,.12)
    note(n*1.996,n*2,.011,at+.034,1.13,.18)
   })
 }
 function toggle(){
   muted=!muted
   if(master)ramp(master.gain,muted?0:.78,.092)
   return muted
 }
 return {cue:(id,n)=>{if(buffer)studio.cue(id,n)},ready,unlock,clear,run,coast,breathe,theme,toggle,available:()=>!!buffer,
  time:()=>clamp(at+now()-base,at,end),
  stats:()=>({state:ctx?.state,clock:wall?'system':'audio',voices:voices.size,duration:buffer?.duration,muted})}
}
