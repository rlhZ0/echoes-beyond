// All voices and the room return pass through the same master and limiter.
export function stage(ctx,master,voice){
 const rate=ctx.sampleRate
 const make=(channels,sec,fn)=>{
  const out=ctx.createBuffer(channels,Math.round(rate*sec),rate)
  for(let c=0;c<channels;c++){
   let v=out.getChannelData(c)
   for(let i=0;i<v.length;i++)v[i]=fn(i/rate,c)
  }
  return out
 }
 const noise=make(1,6,()=>Math.random()*2-1)
 const field=ctx.createConvolver()
 field.buffer=make(2,3.5,(x,c)=>x<.033+.006*c?0:(Math.random()*2-1)*Math.exp(-2.38*x))
 const wet=ctx.createGain();wet.gain.value=.19;field.connect(wet);wet.connect(master)
 const notes=[146.83,164.81,196,220,246.94,293.66,329.63,392]
 const rand=Math.random
 let lastKey=-1
 const last=new Map()
 function hit(f,h,amp,len,delay=0,pan=0,attack=.008,bw=0,room=true){
   const src=bw?ctx.createBufferSource():ctx.createOscillator(),out=ctx.createStereoPanner()
   let t=ctx.currentTime+delay
   let filter=bw?ctx.createBiquadFilter():src
   const g=voice(src,0)
   src.disconnect();g.disconnect()
   if(bw){
     src.buffer=noise;src.loop=true
     filter.type='bandpass';filter.Q.value=bw;src.connect(filter)
   }
   filter.frequency.setValueAtTime(f,t);filter.frequency.exponentialRampToValueAtTime(h,t+len)
   out.pan.setValueAtTime(pan,t)
   filter.connect(g);g.connect(out);out.connect(master)
   if(room)out.connect(field)
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+attack)
   g.gain.exponentialRampToValueAtTime(.00001,t+len)
   if(bw)src.start(t,rand()*4)
   else src.start(t)
   src.stop(t+len+.01)
 }
 function key(machine=false){
  let t=ctx.currentTime
  if(t-lastKey<.044)return
  lastKey=t
  const k=machine?1.29:1,p=(machine?.19:-.19)+.19*(rand()-.5)
  const f=(390+rand()*110)*k
  hit(f*.69,f*.39,.035,.142,0,p,.003,0,false)
  hit(f*2.8,f*.91,.127,.137,0,p,.005,1.17,false)
 }
 // The two calls share a contour but have different ranges and delays.
 function sing(index,far){
   const base=notes[index]*.46
   const phrase=(start,duration,shift,pan,gain)=>{
    const at=ctx.currentTime+start,p=ctx.createStereoPanner()
    p.pan.setValueAtTime(pan,at);p.pan.linearRampToValueAtTime(-pan*.62,at+duration)
    p.connect(master);p.connect(field)
    for(let [ratio,level] of [[1,1],[1.996,.36],[3.017,.125],[4.01,.031]]){
     const src=ctx.createOscillator(),g=voice(src,0)
     g.disconnect();g.connect(p)
     const curve=Float32Array.from({length:189},(_,j)=>{
      const x=j/188
      const rise=.86+.66*Math.sin(Math.PI*x**.67)+.19*Math.sin(Math.PI*x*2.2)
      return base*ratio*shift*rise*(1+.017*Math.sin(41*x+1.2*Math.sin(x*26))+.008*Math.sin(124*x))
     })
     src.frequency.setValueCurveAtTime(curve,at,duration)
     g.gain.setValueAtTime(0,at)
     g.gain.linearRampToValueAtTime(gain*level,at+duration*.26)
     g.gain.exponentialRampToValueAtTime(.0001,at+duration)
     src.start(at);src.stop(at+duration+.01)
    }
   }
   phrase(0,3.24,far?.81:1,-.54,.124)
   phrase(2.07,3.78,far?1.02:.747,.71,.076)
   hit(180,930,.088,1.97,.02,-.42,.31,1.41)
 }
 function cue(which,n=0){
   const gap=({pin:.83,wave:.38,light:1.4,flare:.68,whale:4.5,galaxy:4.5,print:.51})[which]
   if(gap&&ctx.currentTime-(last.get(which)??-9)<gap)return
   last.set(which,ctx.currentTime)
   if(which==='whale'||which==='galaxy')sing(n,which==='galaxy')
   if(which==='print'){
     hit(1410,430,.112,.46,0,-.28,.067,.82,false)
     hit(165,105,.052,.32,.24,.29,.018)
   }
   if(which==='beat'||which==='beatBack'){
     const blue=which==='beatBack',f=blue?110:73.41
     hit(f*1.46,f*.57,.137,.57,0,blue?.22:-.22,.022)
     hit(f,f*.69,.064,.45,.174,0,.026)
     hit(550,110,.089,.53,0,.26,.026,.72)
   }
   if(which==='key'||which==='answer')key(which==='answer')
   if(which==='pin'){
     hit(notes[n%8],notes[n%8]*.995,.081,1.93,0,-.18,.19)
     hit(160,73,.061,1.89,0,.12,.097,1.09)
   }
   if(which==='wave'){
     hit(notes[n],notes[n]*.998,.081,1.42,0,n/7-.5,.123)
     hit(410,1300,.097,1.44,0,n/7-.5,.227,1.2)
   }
   if(which==='send'){
     hit(1130,397,.19,.48,0,.22,.061,.7)
     hit(132,49,.143,.82,.39,0,.009)
     hit(620,230,.14,.32,.39,0,.002,.77)
   }
   if(which==='light'){
     hit(47,87,.14,3.8,0,0,.51)
   }
   if(which==='flare'){
    hit(1750,470,.1,.83,0,0,.19,.8)
   }
 }
 function air(id){
   const spec=({write:[1260,.044,3370,.029],pod:[156,.136,590,.021],shore:[596,.064,1400,.02],dock:[116,.125,456,.023],dawn:[305,.064,1560,.019],earth:[720,.009,320,.012],second:[86,.113,270,.037],rings:[160,.12,780,.022],letters:[880,.032,2180,.012]})[id]
   if(!spec)return
   for(let j=0;j<2;j++){
     const src=ctx.createBufferSource();src.buffer=noise;src.loop=true;src.playbackRate.value=.8+rand()*.37
     const bp=ctx.createBiquadFilter(),p=ctx.createStereoPanner(),g=voice(src,0)
     bp.type='bandpass';bp.Q.value=.82;bp.frequency.value=spec[j*2];p.pan.value=j?.47:-.47
     src.disconnect();src.connect(bp);bp.connect(p);p.connect(g)
     g.gain.linearRampToValueAtTime(spec[1+2*j],ctx.currentTime+1.26)
     src.start(ctx.currentTime,rand()*3)
   }
   if(id==='second')hit(86,137,.056,4.9,.61,-.35,1.44)
 }
 return {cue,air}
}
