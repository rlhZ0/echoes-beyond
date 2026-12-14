import {library} from './lens.js'
import {patina} from './metal.js'
import {autograph} from './hand.js'
import {T,gl,world,shader,U,clamp,V,group,object,mix,ramp,S,bell,TA,pi,rng,cos,sin,halo,specks,light,packing,lit,alloy,track,points,pointFrag,state,add,data,RoundedBoxGeometry} from './lens.js'
function tapeAtlas(){
 const ca=document.createElement('canvas');ca.width=4096;ca.height=1024
 const c=ca.getContext('2d'),r=rng(812)
 c.fillStyle='#e3d5b1';c.fillRect(0,0,4096,1024)
 for(let i=0;i<206000;i++){
   let x=r()*4096,y=r()*1024
   c.fillStyle=i%2?'#4c392718':'#fffcef4a';c.fillRect(x,y,1+r()*4,.9+r()*1.5)
 }
 c.lineWidth=2.9;c.strokeStyle='#78584080'
 for(let y of [51,66,958,973]){c.beginPath();c.moveTo(0,y);c.lineTo(4096,y);c.stroke()}
 for(let i=0;i<160;i++){c.fillStyle='#6b543460';c.fillRect(i*25.6,67,1.7,i%10?10:34)}
 c.font='500 54px Georgia';c.fillStyle='#6a4c2c'
 c.fillText('A. M. TURING      /      COMPUTING MACHINERY AND INTELLIGENCE',150,177)
 c.fillText('OCT.  1950',3544,177)
 c.font='34px Consolas';c.fillText('CAMBRIDGE      ENGLAND                  0 0 0 0 0 0 0 1',153,925)
 c.font='500 184px Georgia';c.fillStyle='#5c4225b3';c.fillText('1950',340,589)
 c.fillStyle='#924e2a';c.font='32px Consolas';c.textAlign='center';c.fillText('01',2048,662)
 for(let i=0;i<96;i++){
   let a=i/96*TA
   c.lineWidth=i%8?1:3
   c.beginPath();c.moveTo(2048+cos(a)*90,512+sin(a)*90);c.lineTo(2048+cos(a)*(i%8?96:112),512+sin(a)*(i%8?96:112));c.stroke()
 }
 const texture=new T.CanvasTexture(ca);texture.wrapS=T.RepeatWrapping;texture.anisotropy=6
 return texture
}
const paperVS=`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
export function paper(last=false){
 const press=U(0),scroll=U(0),more=U(0),gleam=U(0)
 const w=world(`
 uniform float lightup;
 void main(){
  vec2 p=(v-.5)*vec2(aspect,1.);
  float k=exp(-length(p)*4.);
  vec3 c=vec3(.016,.009,.006)+vec3(1.32,.84,.46)*lightup*(.48+1.48*k);
  gl_FragColor=vec4(c,1.);
 }`,{lightup:gleam})
 const g=w.scene
 const tex=tapeAtlas()
 let signature,back
 const ctx=tex.image.getContext('2d')
 const tape=shader(paperVS,`
 varying vec2 q;uniform sampler2D atlas;uniform float press,scroll,more,lightup;
 void main(){
   vec2 p=(q-.5)*vec2(40.,2.);
   p.x+=scroll;
   vec2 uv=p*vec2(.125,.5)+.5;
   vec3 fibers=texture2D(atlas,uv).rgb;
   vec3 stain=fb(p*vec2(.28,.35));
   float fine=fb(p*3.).b;
   vec2 grid=p*3.49;
   vec2 id=floor(grid+.5);
   float hole=length(fract(grid+.5)-.5);
   float center=1.-step(.1,length(id));
   float noise=hash(id);
   float on=(1.-step(2.,abs(id.y)))*step(.41,noise)*curve(.04,.24,more-abs(id.x)*.011);
   on=mix(on,press,center);
   float reply=curve(320.49,320.65,moment)*(1.-step(.5,length(id-vec2(1.,0.))));
   on=max(on,reply);
   float d=hole-on*.359+(.5-fine)*.018;
   if(d<-.022)discard;
   float guide=length(vec2(fract(p.x*4.+.5)-.5,4.*(abs(p.y)-.619)));
   if(guide<.12)discard;
   vec3 material=pow(fibers,vec3(1.4,1.53,1.7))*(.78+.34*stain.g+.19*stain.b+.135*fine);
   vec3 c=material;
   float pat=clamp(p.x*.11+.5,0.,1.);
   c*=vec3(.415,.339,.24)+vec3(.17,.19,.21)*pat;
   c*=.68+.44*stain.r;
   c+=material*vec3(1.18,.64,.28)*lightup*(.16+exp(-length(p)*3.));
   c+=vec3(1.,.54,.16)*lightup*exp(-abs(d)*6.)*on*curve(.505,.37,hole);
   c+=reply*vec3(1.,.67,.29)*.33*exp(-abs(d)*21.);
   c*=1.-.64*smoothstep(.79,1.05,abs(p.y));
   if(d<.0)c*=.55;
   gl_FragColor=vec4(c,1.);
 }`,{atlas:U(tex),press,scroll,more,lightup:gleam},{side:T.DoubleSide})
 object(g,new T.PlaneGeometry(40,2),tape)
 const stamp=group(g)
 for(const item of library.Indexer.children){
   const geo=item.geometry.clone()
   const mat=patina(item.material.clone(),5.1)
   // The outer guides are fixed, the center die follows the metal punch.
   const at=geo.attributes.position
   for(let i=0;i<at.count;i++)if(at.getZ(i)>.45)at.setZ(i,at.getZ(i)+.035)
   const rail=object(g,geo,mat)
   mat.onBeforeCompile=((base)=>s=>{
    base(s);s.uniforms.dieDepth=pressLift
    s.vertexShader='uniform float dieDepth;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n if(abs(position.y)<.69)transformed.z+=dieDepth;')
   })(mat.onBeforeCompile)
   mat.customProgramCacheKey=()=> 'die-metal'
   if(last){
     const geo0=geo.index.array,ids=[]
     for(let i=0;i<geo0.length;i+=3)if(Math.abs(at.getY(geo0[i]))>.69)ids.push(geo0[i],geo0[i+1],geo0[i+2])
     geo.setIndex(ids)
   }
 }
 const pressLift=U(0)
 const m=patina(alloy(0x877c64,.24,.97,.31),5),bronze=patina(alloy(0xdc9953,.25,.91,.42),5)
 for(let [r,z,h] of [[.098,.14,.28],[.148,.37,.18],[.213,.68,.54],[.229,.614,.04],[.267,.814,.066],[.38,1.15,.59],[.48,1.64,.43]]){
   object(stamp,new T.CylinderGeometry(r,r,h,48),h<.1?bronze:m,0,0,z).rotation.x=pi/2
 }
 for(let s of [-1,1]){
  object(g,new RoundedBoxGeometry(12,.8,.185,3,.045),m,0,1.446*s,.038)
  object(g,new T.BoxGeometry(14,.036,.027),bronze,0,1.17*s,.136)
  for(let i=-6;i<=6;i++){
   let head=object(g,new T.CylinderGeometry(.077,.098,.028,16),bronze,i*.94,s*1.34,.14)
   head.rotation.x=pi/2
   object(head,new T.BoxGeometry(.118,.016,.021),alloy(0x141315),0,.01,0).rotation.y=i*.69
  }
 }
 const key=light(g,0xffddba,1.43,-1,3,1);light(g,0x9bcfff,.57,2,-2,1)
 const pin=halo(g,0,0,0,1.48,[1,.65,.27],1,true)
 const pulse=last?halo(g,1/3.49,0,0,2.97,[1,.67,.38],0,true):null
 const mist=specks(g,950,5,[.91,.65,.39],.69)
 // Lint and fibres released by both punches, accelerated away from the paper.
 const r=rng(359),lint=[],speed=[]
 for(let i=0;i<370;i++){
   const a=TA*r(),m=.078+r()*.028
   lint.push(m*cos(a)+(last?1/3.49:0),m*sin(a),0)
   speed.push(.07+.55*r()**2,r(),r())
 }
 const flecks=points(g,{position:[lint,3],launch:[speed,3]},`
   varying vec3 hue;
   attribute vec3 launch;uniform float answer;
   void main(){
    float q=moment-mix(2.64,320.5,answer);
    float b=curve(.0,.12,q)*curve(1.71,.27,q);
    vec3 p=position;
    vec2 radial=vec2(p.x-answer/3.49,p.y);
    p.xy+=radial*(1.-exp(-2.35*q))*launch.y*2.6;
    p.z+=max(.0,q*(launch.x-.28*q));
    p.y-=.19*q*q;
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    hue=mix(vec3(1.25,.69,.24),vec3(1.61,1.31,.66),launch.y)*b;
    gl_PointSize=clamp(pixel*(.71+launch.z*3.)/max(.1,-v.z),1.,12.);
   }`,pointFrag,{answer:U(+last)})
 w.frame=(a,t)=>{
  if(last&&signature!==state.ink){
   if(!back)back=ctx.getImageData(1581,669,934,134)
   ctx.putImageData(back,1581,669)
   signature=state.ink
   autograph(ctx,signature,1633,669,830,119)
   tex.needsUpdate=true
  }
  const b=last?Math.max(0,17-a):a
  press.value=last?1:S(2.59,2.69,b)
  more.value=last?0:S(6,11,b)
  scroll.value=last?0:ramp(8,15,b)**2*8.7
  if(last){
   if(state.branch<0)pulse.tint.set(.25,1.04,1.53)
   else pulse.tint.set(1.14,.64,.26)
   pulse.value=S(10.49,10.74,a)*(1.28+.36*sin(t*3)+4*bell(10.49,10.64,10.8,12.1,a))
  }
  gleam.value=last?.023+S(10.27,7.85,a)*(.82+.26*sin(a*2)):.086+.78*S(2.6,2.93,b)+.75*bell(2.6,2.76,3.05,4,b)
  pin.value=(last?1:S(2.7,2.92,a))*gleam.value*1.48*press.value*(1.-more.value)
  key.intensity=last?S(17,12,a)*2:1.4
  flecks.visible=last?(a>=10.5&&a<12.3):(a>=2.64&&a<4.4)
  stamp.visible=!last
  stamp.position.z=mix(.53,-.011,S(2.12,2.64,b))+S(2.69,3.61,b)*4
  pressLift.value=stamp.position.z
  const focus=last?track(a,[[0,-.03,0,.085,0,0,0,40,.0],[3,-.1,-.07,.47,0,0,0,42,.02],[9,-.38,-.53,1.46,0,0,0,43,.14],[13,-.09,-.42,2.57,0,-.12,0,40,.014],[16,0,-.17,3.33,0,-.17,0,38,0],[17,0,-.17,3.39,0,-.17,0,38,0]]):
  track(a,[[0,-1.32,-1.54,2.28,-.62,0,.03,45,.13],[2.7,-.46,-.52,.36,0,0,.055,38,.16],[4,-.6,-.39,.52,0,0,0,43,.29],[7,-.15,-.17,1.52,0,0,0,47,.21],[10.3,1.25,-.41,2.78,0,0,0,53,-.04],[13.7,4.82,-.07,1.16,0,0,.07,56,-.98],[15.1,6.9,0,.43,2,0,.08,67,-1.5]])
  w.aim(...focus,last?0:.1)
  mist.position.x=focus[0]
 }
 w.dispose=()=>tex.dispose()
 return w
}
export function engineHall(){
 const w=world(`
 void main(){
 vec3 d=ray();
 float k=pow(sat(-d.z),21.);
 gl_FragColor=vec4(vec3(.024,.019,.016)+vec3(.96,.55,.27)*(.16*k+1.4*pow(k,19.)),1.);
 }`)
 const g=w.scene
 g.fog=new T.FogExp2(0x231819,.014)
 const rand=rng(3818),black=patina(alloy(0x212428,.45,.74,.13),1.5),gold=patina(alloy(0xc28c4b,.31,.86,.25),1.86),iron=patina(alloy(0x514d49,.36,.78,.22),1.77)
 const details=[],heater=[],cables=[]
 const box=new T.BoxGeometry(),coil=new T.CylinderGeometry(1,1,1,12)
 function blocks(geo,mat,rows){
  packing(g,geo,mat,rows.length,(o,i)=>{
   let [x,y,z,s,h,d,rot=0,dx=0]=rows[i]
   o.position.set(x,y,z);o.scale.set(s,h,d);o.rotation.set(dx,0,rot)
  })
 }
 const a=[],b=[],c=[],bulbs=[],wire=[],lights=[],pins=[],rails=[]
 for(let k=0;k<47;k++){
  const z=9-k*3.4
  for(let n of [-1,1]){
   a.push([n*8,0,z,3,26,3.24])
   c.push([n*6.26,0,z,.38,27,.324])
   b.push([n*6.01,0,z,.043,22,.075])
   a.push([0,n*10.47,z,17,1.3,3.36])
   c.push([0,n*9.52,z,14.1,.38,.77])
   for(let l=-5;l<6;l++){
    const y=l*1.67
    c.push([n*5.9,y-.61,z,1.34,.165,3.15])
    b.push([n*5.87,y-.48,z,1.24,.029,3.11])
    a.push([n*6.38,y+.06,z,.6,1.21,2.94])
    for(let j=-2;j<=2;j++){
     const d=z+j*.58,off=rand()
     if(k<6&&Math.abs(l)<4){
       details.push([n*5.79,y+.06,d,n])
       continue
     }
     b.push([n*5.79,y-.338,d,.24,.257,.24])
     pins.push([n*5.79,y+.12,d,.189,.7,.189])
     if(off>.29)bulbs.push([n*5.79,y+.08,d,.048,.441,.048])
     for(let v of [-.19,.16,.22])heater.push([n*5.79,y+.08+v,d,.169,.024,.169])
     cables.push([n*6.001,y+.26,d,.027,1.14,.027])
     if(off>.67)lights.push([n*5.69,y+.68,d,.21,.027,.04])
     if(off>.87)wire.push([n*5.71,y+.61,d,.056,.17,.056])
    }
   }
  }
  for(let i=-4;i<=4;i++)if(k%2===0)rails.push([i*1.22,-9.51,z,.222,6.9,.222,0,pi/2])
 }
 const tubeShader=shader(`
  varying vec3 N,W;void main(){
   vec4 p=instanceMatrix*vec4(position,1.);
   N=mat3(instanceMatrix)*normal;W=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,`
  varying vec3 N,W;void main(){
    vec3 n=normalize(N),eye=normalize(cameraPosition-W);
    vec3 v=reflect(-eye,n);
    float rim=pow(1.-sat(abs(dot(n,eye))),3.);
    float band=exp(-abs(v.z+.46)*17.)+.21*exp(-abs(v.z+.37)*97.);
    float glint=exp(-abs(v.y-.44)*24.);
    vec3 col=vec3(.137,.169,.21)*(.61*rim+glint)+vec3(1.18,.61,.21)*(rim*.144+.83*band+.19*glint);
    gl_FragColor=vec4(col,1.);
  }`,{},{...add})
 const core=shader(`varying float heat;void main(){
    vec3 where=instanceMatrix[3].xyz;float k=hash(where.yz);
    heat=.16+.76*step(.34,k)+.05*sin(k*70.+t*5.)+1.1*exp(-abs(where.z+mod(t*3.7,31.)-6.));
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
 }`,`varying float heat;void main(){gl_FragColor=vec4(vec3(3.04,1.07,.22)*heat,1.);}`)
 for(let m of library.Relay.children){
   const name=m.material.name
   let mat=name==='Glass'?tubeShader:name==='Glow'?core:patina(m.material.clone(),4.6)
   packing(g,m.geometry.clone(),mat,details.length,(o,i)=>{
    const [x,y,z,side]=details[i];o.position.set(x,y,z);if(side===-1)o.rotation.y=pi
   })
 }
 blocks(coil,iron,heater);blocks(coil,gold,cables)
 blocks(box,black,a);blocks(box,iron,c);blocks(coil,gold,b);blocks(coil,black,wire)
 blocks(coil,alloy(0x89562b,.13,.37,.63,{transparent:true,opacity:.27,depthWrite:false}),pins)
 blocks(coil,lit([2.55,1.07,.25]),bulbs);blocks(box,lit([1.38,.33,.08]),lights);blocks(coil,gold,rails)
 // rotating tape reels flank the central nave
 const drums=[]
 for(let i=0;i<16;i++){
  let side=i%2?1:-1
  let drum=group(g,side*4.2,i===0?4.61:Math.sin(i*34)*3,4-i*8.4)
  drum.rotation.y=side*1.28
  const wheel=group(drum)
  drums.push(wheel)
  object(wheel,new T.CylinderGeometry(2.21,2.21,.8,48),black).rotation.x=pi/2
  for(let r of [2.29,2.41,.49]){
   object(wheel,new T.TorusGeometry(r,.057,6,64),gold,0,0,.47)
  }
  object(wheel,new T.CylinderGeometry(.37,.37,.38,24),gold,0,0,.53).rotation.x=pi/2
  packing(wheel,box,iron,10,(o,j)=>{
    let th=j*TA/10;o.position.set(1.37*cos(th),1.37*sin(th),.46);o.rotation.z=th;o.scale.set(1.89,.253,.13)
  })
  packing(wheel,box,gold,80,(o,j)=>{
    let th=j*TA/80;o.position.set(2.36*cos(th),2.36*sin(th),.49);o.rotation.z=th;o.scale.set(.114,.028,.075)
  })
 }
 // twists of punched tape, drawn in perspective along the flight path
 const band=shader(paperVS,`
 varying vec2 q;
 void main(){
 vec2 ij=q*vec2(784.,7.);
 vec2 cell=fract(ij)-.5;
 if(length(cell)<.31&&hash(floor(ij))>.48)discard;
 float rim=step(.45,abs(q.y-.5));
 float f=.2+.4*fb(q*vec2(18.,.14)).r;
 float glint=exp(-abs(q.x*162.-moment*5.+72.)*1.7);
 vec3 c=vec3(.97,.69,.34)*f+rim*vec3(.55,.29,.12)+vec3(2.,.8,.13)*glint;
 gl_FragColor=vec4(c*curve(158.,18.,length(cameraPosition)-q.x*159.),1.);
 }`,{},{side:T.DoubleSide})
 for(let i=0;i<6;i++){
   let geo=new T.PlaneGeometry(1,1,530,1),ps=geo.attributes.position
   for(let j=0;j<ps.count;j++){
    let u=geo.attributes.uv.getX(j),v=geo.attributes.uv.getY(j)-.5
    let q=u*11+i*1.048+sin(6*u),r=2.44+.74*sin(u*16+i)
    ps.setXYZ(j,r*cos(q)+v*.95*cos(q+1.4),r*sin(q)+v*.95*sin(q+1.4),9-u*162)
   }
   const sheet=object(g,geo,band);sheet.frustumCulled=false
 }
 const torch=light(g,0xff9c43,53,0,0,0,23)
 light(g,0x81b4de,.96,-1,1,2);light(g,0xfd9f43,.65,1,-1,-4)
 const hub=group(g,0,0,-131)
 for(let k=0;k<8;k++){
   let r=2.24+.71*k
   object(hub,new T.TorusGeometry(r,.121,10,84),k%2?gold:lit([1.48,.48,.122]),0,0,k*1.27)
   packing(hub,box,iron,72,(o,i)=>{
    let th=TA*i/72;o.position.set(r*cos(th),r*sin(th),k*1.27);o.rotation.z=th;o.scale.set(.46,.083,.55)
   })
 }
 halo(hub,0,0,-1,38,[1,.56,.25],4)
 let motes=specks(g,3200,23,[1,.56,.31],1.35)
 w.frame=(a,t)=>{
  let d=track(a,[[0,-4.23,.48,5.6,-5.79,.19,5.2,46,-.63],[3.5,-4.74,.19,3.18,-5.79,.11,2.21,46,-.16],[5,-4.15,.32,1.09,-5.31,-.28,-4.26,52,-.14],[7.7,-.93,1.42,-8,1.6,.55,-19,58,.19],[12.6,.37,-.79,-28,.6,-.06,-44,68,.69],[16.83,-.14,-.2,-58,-.46,-.4,-81,63,-.35],[21,0,.13,-86,0,0,-117,56,0],[24,0,0,-130,0,0,-146,77,1.48]])
  w.aim(...d,.53)
  motes.position.copy(w.cam.position)
  drums.forEach((m,i)=>m.rotation.z=t*(i%2?1.4:-1.36))
  hub.rotation.z=t*.46
  torch.position.copy(w.cam.position);torch.position.z-=3.4
 }
 return w
}

