import {T,canvas,renderer,state,shader,U,planeVS,object,resizeCommon,connect,shoot,release,V,clamp,ramp,S} from './lens.js'
const fp=renderer.extensions.has('EXT_color_buffer_float')&&renderer.extensions.has('OES_texture_float_linear')
const targets=[0,1].map(()=>new T.WebGLRenderTarget(1,1,{type:fp?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}))
const post=new T.Scene(),quadCam=new T.Camera()
const effect=shader(planeVS,`
 varying vec2 v;
 uniform sampler2D first,second;
 uniform float transition,sceneID,curtain,lum,rest;
 vec3 lens(sampler2D a,vec2 q){
   q=clamp(q,.0,1.);
   vec3 c=texture2D(a,q).rgb;
   vec2 ab=(q-.5)*.00121;
   c.r=mix(c.r,texture2D(a,q+ab).r,.56);
   c.b=mix(c.b,texture2D(a,q-ab).b,.56);
   vec3 l1=textureLod(a,q,1.35).rgb;
   // Smooth subpixel wire, sail and skyline edges in the HDR target.
   float edge=length(c-l1);
   if(edge>.147){
     vec2 stepPx=1./sizePx;
     vec3 a1=textureLod(a,q+vec2(stepPx.x,0.),0.).rgb;
     vec3 a2=textureLod(a,q-vec2(stepPx.x,0.),0.).rgb;
     vec3 a3=textureLod(a,q+vec2(0.,stepPx.y),0.).rgb;
     vec3 a4=textureLod(a,q-vec2(0.,stepPx.y),0.).rgb;
     vec3 mid=.25*(a1+a2+a3+a4);
     float k=sat(1.-.33*length(a1-a2+a3-a4));
     c=mix(c,mid,.13+.117*k);
   }else c+=clamp((c-l1)*.093,-.03,.066);
   vec3 b=textureLod(a,q,3.).rgb*.31+textureLod(a,q,4.65).rgb*.28+textureLod(a,q,6.2).rgb*.22+textureLod(a,q,7.45).rgb*.19;
   float macro=curve(16.,12.,moment)*curve(-.1,.5,moment)+curve(310.,315.,moment);
   float radius=length((q-.5)*vec2(1.,.81));
   float depth=curve(.23,.65,radius)*mix(.25,.91,macro);
   c=mix(c,textureLod(a,q,2.36+depth).rgb,depth);
   c+=max(vec3(0.),b-.146)*.45;
   c*=1.-.44*depth;
   return max(c,vec3(.0));
 }
 void main(){
   vec2 q=v-.5,p=q*vec2(aspect,1.);
   float r=length(p);
   // Arrival fronts are measured in screen heights. One radiates out, one closes in.
   float heart=signal*curve(59.96,60.,moment)*curve(61.9,60.,moment);
   float front=abs(r-.06-max(.0,moment-60.)*.85);
   float echo=curve(228.,228.15,moment)*curve(230.,229.1,moment);
   float radial=choice>0.?moment-228.:229.47-moment;
   float pulse=abs(length(p+vec2(0.,.091))-.61*radial);
   vec2 rayOffset=q*(heart*.31*exp(-front*21.)+echo*.19*exp(-pulse*29.));
   q-=rayOffset;
   float f=transition,k=sq(sin(f*PI));
   vec3 col;
   if(f<=.0)col=lens(first,v-rayOffset);
   else{
    float seed=fbm(v*.81+moment*.015);
    float m=curve(.24,.79,f);
    vec2 u=v-rayOffset,l=v-rayOffset;
    float flare=.0;
    if(sceneID==14.){
      // Let the ship recede into darkness before bringing up the city lights.
      float retreat=curve(.04,.52,f);
      float rise=curve(.38,.94,f);
      m=curve(.2,.53,f);
      u=.5+q*(1.-.056*retreat);
      l=.5+q*(.92+.08*rise);
    }else if(sceneID==8.){
      m=curve(.07,.96,f);
      flare=0.;
    }else if(sceneID==0.){m=curve(.11,.94,f);u=.5+q*(1.-.26*m);}
    else if(sceneID==1.||sceneID==10.){
      float circle=1.-curve(-.26,.19,r-f*1.79+.28+seed*.15);
      m=mix(circle,f,f*f*f);
      u=.5+spin(k*.15)*q*(1.-k*.44);
      l=.5+q*(1.-k*.055);
      flare=.3*k*exp(-abs(r-f*.6)*9.);
    }else if(sceneID==2.||sceneID==3.||sceneID==7.||sceneID==11.){
      m=curve(.12,.75,f-.22*r+.12*seed);
      u=.5+spin(k*.11)*q*(1.-.69*k);
      l=.5+q*(1.-.058*k);
      flare=(.41+seed*.41)*k*exp(-r*2.1);
    }else{
      float h=sceneID==4.?v.x:v.y;
      float z=f*1.9-.46+.39*(seed-.5)-h;
      m=curve(-.24,.35,z);
      u-=q*k*.15;
      l-=q*k*.036;
      flare=.13*exp(-abs(z)*6.);
    }
    col=mix(lens(first,u),lens(second,l),m);
    if(sceneID==14.)col*=1.-.73*curve(.07,.39,f)*curve(.9,.39,f);
    col+=flare*mix(vec3(1.,.69,.42),vec3(.38,.77,1.),float(sceneID==3.||sceneID==7.));
   }
   col+=vec3(1.,.63,.26)*heart*exp(-front*78.)*.64;
   col+=mix(vec3(.19,.91,1.23),vec3(1.21,.69,.24),step(.0,choice))*echo*exp(-pulse*96.)*.78;
   col+=mix(vec3(.16,.69,1.1),vec3(1.,.42,.086),step(0.,accent))*abs(accent)*(.39*exp(-r*3.)+exp(-abs(r-.09-.31*(1.-abs(accent)))*45.));
   float bright=lum;
   if(moment>=59.92&&moment<=60.66)bright*=1.-.51*signal*curve(60.66,60.,moment);
   if(moment<.0)bright*=1.-.74*curve(.46,.065,r);
   bright*=1.-.23*curve(12.,17.,moment)*curve(34.,29.,moment);
   col*=bright;
   vec3 compressed=1.-exp(-max(vec3(0.),col)*1.52);
   col=mix(col*1.06,compressed,clamp(col*.82,0.,.978));
   col*=1.02-.54*dot(q,q);
   col+=.022*(hash(gl_FragCoord.xy+fract(t*13.))-.5);
   col=pow(max(col,vec3(.0)),vec3(1.058,1.049,1.034));
   col*=1.-rest*.36;
   col=mix(col,vec3(.009,.014,.024),curtain);
   gl_FragColor=vec4(col,1.);
 }`,{first:U(targets[0].texture),second:U(targets[1].texture),transition:U(0),sceneID:U(0),curtain:U(0),lum:U(1),rest:U(0)})
object(post,new T.PlaneGeometry(2,2),effect).frustumCulled=false
export const fx=effect.uniforms
export function resize(){
 const w=innerWidth,h=innerHeight,a=w/h
 state.a=a;state.portrait=a<.95
 let dpr=Math.min(devicePixelRatio,2,Math.sqrt(8430000/(w*h)))*state.quality
 let W=state.width=Math.round(w*dpr),H=state.height=Math.round(h*dpr)
 targets.forEach(rt=>rt.setSize(W,H))
 resizeCommon(W,H)
}
export function movie(marks,factories,preface){
 if(preface)factories[-1]=preface
 let cache=new Map(),index=0,lag=0
 // On desktops, assemble geometry and compile all programs before the first downbeat.
 // Narrow screens and lower-memory devices keep a rolling three-shot window.
 const resident=!state.portrait&&(navigator.deviceMemory??4)>=8
 async function prime(notify){
   if(!resident)return
   const warm=new T.WebGLRenderTarget(96,54,{type:fp?T.HalfFloatType:T.UnsignedByteType})
   try{
    for(let i=0;i<marks.length;i++){
      notify(i,marks.length)
      await new Promise(resolve=>setTimeout(resolve,16))
      let w=resolve(i)
      shoot(w,i===4?11:0,warm)
    }
   }finally{renderer.setRenderTarget(null);warm.dispose()}
 }
 function resolve(i){
  if(!cache.has(i)){
   const w=factories[i]();connect(w);cache.set(i,w)
  }
  return cache.get(i)
 }
 function render(){
   const p=state.time
   index=marks.findLastIndex(a=>p>=a)
   const elapsed=index<0?0:p-marks[index],transition=elapsed<3&&index>0
   const intro=index===0&&cache.has(-1)&&p<1.49
   for(let [i,w] of cache){
    if((!resident||i===-1)&&(i<index-1||i>index+1)){release(w);cache.delete(i)}
   }
   if(intro){
    shoot(resolve(-1),0,targets[0]);shoot(resolve(0),p,targets[1])
   }else if(transition){
    shoot(resolve(index-1),p-marks[index-1],targets[0])
    shoot(resolve(index),elapsed,targets[1])
   }else shoot(resolve(index),elapsed,targets[0])
   fx.transition.value=intro?p/1.49:transition?elapsed/3:0;fx.sceneID.value=[0,1,2,3,4,12,5,6,7,14,8,9,13,10,11][index]??-1
   renderer.setRenderTarget(null)
   renderer.render(post,quadCam)
   let until=marks[index+1]-p
   if((index<0||until<6.9&&until>3.1)&&!cache.has(index+1)){
    const next=resolve(index+1)
    shoot(next,0,targets[1])
    renderer.setRenderTarget(null)
   }
 }
 return {render,prime,get index(){return index},monitor(dt){
  if(dt>.032&&dt<.19)lag+=1
  else if(dt<.027)lag=Math.max(0,lag-.41)
  if(lag>17&&state.quality>.51){state.quality=Math.max(.5,state.quality*.82);resize();lag=0}
 }}
}

