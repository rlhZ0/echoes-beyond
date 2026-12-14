import {scatter} from './shoal.js'
import {T,world,shader,U,V,group,object,mix,ramp,S,bell,TA,pi,rng,cos,sin,halo,specks,track,points,pointFrag,state,add,data,packing,library,textures} from './lens.js'

const water=`
uniform float depth,call;
vec3 shafts(vec3 d){
 vec3 light=normalize(vec3(.21,.74,-.8));
 float l=sat(dot(d,light));
 vec3 q=d;
 vec2 p=d.xz/(.88+d.y*.7);
 vec2 path=vec2(q.x-.21,q.z+.8);
 float x=atan(d.x-.194,d.z+.746);
 vec2 seed=vec2(x*.066,.36+.003*t);
 vec3 f=fb(seed);
 vec3 z=fb(seed*1.97+vec2(.0,.007*t));
 float streak=.14+.73*pow(f.b,2.1)+.83*pow(z.g,3.9);
 float haze=curve(-.63,.62,d.y);
 vec3 dark=mix(vec3(.002,.014,.026),vec3(.007,.14,.216),haze);
 vec3 oceanLight=vec3(.086,.55,.683)*(.26+.88*l*l);
 vec3 c=dark+oceanLight*streak*pow(haze,2.);
 vec2 st=d.xz/max(.029,d.y)*.078;
 st+=cameraPosition.xz*.005-vec2(.0,.018)*t;
 vec3 a=fb(st*.84+vec2(.006,.0)*t);
 vec3 b=fb(st*vec2(2.4,1.49)+a.rg*.13);
 vec3 f1=fb(st*5.+b.rg*.061-vec2(.012*t,.0));
 float waves=pow(sat(a.g*.52+b.r*.28+f1.g*.38),3.3);
 float top=curve(.0,.47,d.y);
 vec2 streaks=vec2((d.x-.24)/(.71+d.y),.5+d.z*.17);
 float curtain=.0;
 for(int j=0;j<4;j++){
   vec2 uv0=streaks*vec2(.97,.119)+vec2(float(j)*.17-.007*t,t*.019);
   curtain+=pow(sat(.76*fb(uv0).g+.61*fb(uv0*2.17).r),6.)*.19;
 }
 c+=vec3(.17,.53,.57)*curtain*curve(-.6,.35,d.y)*(.43+.57*l);
 c+=vec3(.214,.52,.574)*top*(.23+waves*.74);
 c+=vec3(.59,.95,1.08)*(pow(l,8.)*(.217+.94*waves)+pow(l,73.)*(.38+waves))+vec3(.49,.72,.76)*l*l*haze*.21;
 return c;
}
void main(){gl_FragColor=vec4(shafts(ray()),1.);}`
const swim=`
 uniform float shift,fin,forming;
 vec3 moveWhale(vec3 q){
   float k=sat((q.x+3.2)/6.7);
   float u=shift+t*(1.55+.061*sin(shift*3.));
   float flick=u-5.1*k;
   float weight=curve(.27,1.,k);
   q.y+=sin(flick)*(.031+weight*.91)+.099*cos(u*.43)*k;
   q.x-=weight*.24*sq(cos(flick));
   q.z+=k*.19*sin(.65*u+4.*k);
   if(fin>.5){
    float b=curve(.43,2.21,abs(q.z));
    q.y+=b*(.41*sin(u*.73+.2*sign(q.z))+.1);
    q.x-=b*.23*cos(u*.73);
   }
   return q;
 }`
function humpback(scene,seed,hero){
 const model=group(scene),shift=U(seed),forming=U(hero?0:1),signature=U(0)
 const pieces=library.Humpback.children
 for(let part of pieces){
   const name=part.material.name
   const m=shader(swim+`
   varying vec3 loc,norm,pos,V;varying float dep;
   void main(){
    vec3 p=moveWhale(position);
    pos=(modelMatrix*vec4(p,1.)).xyz;
    loc=position;
    norm=mat3(modelMatrix)*normal;
    vec4 q=viewMatrix*vec4(pos,1.);
    dep=-q.z;V=cameraPosition-pos;
    gl_Position=projectionMatrix*q;
   }`,`
   varying vec3 loc,norm,pos,V;varying float dep;
   uniform float forming,shift,kind,signature,mainWhale,call;
   uniform sampler2D stone;
   void main(){
    vec2 uv=vec2(loc.x*.217+loc.z*.096,loc.y*.41+loc.z*.23);
    vec3 map=texture2D(stone,uv*.93+shift*.103).rgb;
    vec3 f=fb(uv*.63+.132*shift);
    vec3 b=fb(uv*4.11+f.gr*.046);
    float edgeAt=.54+.32*sat((loc.x+3.41)/6.98)+.076*(b.r-.5)+.064*(f.g-.5);
    float reveal=(forming-edgeAt)*3.47+.052;
    if(reveal<.052)discard;
    vec3 N=normalize(norm);
    vec3 face=normalize(cross(dFdx(pos),dFdy(pos)));
    if(dot(N,face)<.0)N=-N;
    N=normalize(mix(N,face,.32)+.063*(b-.5)+.092*(map-.55));
    vec3 L=normalize(vec3(.31,1.,-.47));
    float nl=sat(dot(N,L)),rim=pow(1.-sat(dot(normalize(V),N)),3.);
    float white=curve(-.12,-.41,loc.y+f.r*.18-.19*b.r);
    float mottle=curve(.55,.95,b.b+.28*f.g)*.57;
    if(kind==1.)white=curve(.22,.72,b.g+f.g-.39);
    if(kind==2.)white=curve(.095,-.072,loc.y+.31*(b.g-.47));
    vec3 albedo=mix(vec3(.041,.079,.104),vec3(.45,.583,.569),white)*(.57+.81*map.g+.39*mottle);
    // Pale scars and barnacle colonies.
    albedo+=vec3(.19,.245,.229)*curve(.728,.877,b.b*.74+.24*map.g);
    if(kind==3.)albedo=vec3(.49,.55,.49);
    if(kind==4.)albedo=vec3(.009,.014,.018);
    vec2 sunUv=pos.xz*.092+pos.y*.041+vec2(.009,.094)*t;
    vec3 f2=fb(sunUv+.065*fb(sunUv*2.81).gb);
    float ripple=pow(1.-sat(abs(f2.b-.44)*3.8),5.)+.28*pow(1.-sat(abs(f2.r-.51)*4.),7.);
    float shine=pow(sat(dot(reflect(-L,N),normalize(V))),36.);
    float throat=curve(-1.4,-1.9,loc.x)*exp(-abs(loc.y-.052*sin((loc.x+3.41)*2.24)+.015)*94.);
    vec3 col=albedo*(vec3(.26,.42,.52)+vec3(.92,1.16,1.18)*nl*(.73+.68*ripple))*(1.-throat*.94);
    col+=vec3(.28,.54,.65)*(shine*(.25+.76*nl)+.27*rim*(.15+.95*nl));
    col+=vec3(.21,.51,.62)*ripple*nl*nl*.16;
    float accentLine=abs(loc.y-.04-.144*sin(loc.x*3.28+signature*11.)-.068*cos(loc.x*6.+shift));
    float edge=exp(-abs(reveal-.061)*26.);
    vec3 gold=vec3(1.68,.97,.39);
    col+=gold*edge;
    float wake=exp(-abs(call*4.-length(pos))*.81);
    
    float response=curve(4.6,.91,call)*curve(.0,.37,call);
    col+=vec3(.21,.95,1.24)*response*mainWhale*pow(sat(1.-abs(b.b-.54)*6.),7.)*curve(2.2,.71,abs(loc.x+.73))*.62;
    col+=gold*exp(-accentLine*83.)*(.029*mainWhale+wake*1.1)*curve(2.1,.4,abs(loc.x+.9))*b.b;
    col+=wake*vec3(.13,.63,.74)*(.46*rim+pow(sat(b.b),5.));
    float fog=1.-exp(-.068*max(.0,dep-2.));
    vec3 blue=mix(vec3(.003,.048,.081),vec3(.023,.326,.419),curve(-7.,6.,pos.y));
    gl_FragColor=vec4(mix(col,blue,fog),1.);
   }`,{kind:U(({Fin:1,Fluke:2,Pearl:3,Eye:4})[name]||0),forming,shift,signature,fin:U(+(name==='Fin')),stone:U(textures.stoneColor),call:scene.userData.call,mainWhale:U(+hero)},{side:T.DoubleSide})
   const item=object(model,part.geometry.clone(),m)
   item.frustumCulled=false
 }
 let spores
 if(hero){
  const count=128000,samples=scatter(count,911),p=[],a=[],rand=rng(153)
  for(let k=0;k<samples.length;k+=4){
   p.push(samples[k],samples[k+1],samples[k+2]);a.push(rand(),rand(),rand(),samples[k+3])
  }
  spores=points(model,{position:[p,3],seed:[a,4]},swim.replace('if(fin>.5)','if(abs(q.z)>.43&&q.x<1.1)')+`
   attribute vec4 seed;varying vec3 hue;varying float digit;
   void main(){
    vec3 q=moveWhale(position);
    float lane=floor(seed.x*89.);
    float body=sat((position.x+3.4)/6.84);
    float arrival=.165+.314*body+seed.y*.157;
    float k=curve(arrival-.22,arrival+.023,forming);
    float spiral=lane*2.39+forming*6.+1.51*(1.-k)+t*.16;
    float spread=2.71+4.3*seed.z;
    vec3 seedP=vec3((seed.y-.5)*10.+sin(lane)*1.7,cos(spiral)*spread,sin(spiral)*spread);
    seedP.yz+=vec2(sin(seed.y*19.+t),cos(seed.z*11.+t*.67))*.64;
    q=mix(seedP,q,k);
    q.y+=sin(t*.84+seed.x*24.)*.48*sin(PI*k);
    vec4 p=modelViewMatrix*vec4(q,1.);
    gl_Position=projectionMatrix*p;
    float dis=curve(.27,2.6,-p.z)*curve(16.,4.,-p.z);
    float shine=curve(.51+.32*body,.645+.32*body,forming);
    float g=pow(seed.z,6.);
    float melt=exp(-abs(forming-.545-body*.31)*25.);
    vec3 ice=mix(vec3(.096,.75,1.21),vec3(.51,1.14,1.29),seed.y);
    hue=mix(ice,vec3(1.53,.762,.19),sat(melt+g*.66))*dis*(.16+.82*g+.26*melt)*(.53+.47*k)*(1.-shine);
    digit=step(.908,seed.z)*(1.-k);
    gl_PointSize=clamp(pixel*(1.59+1.28*seed.y+g*3.+digit*4.2)*6.8/max(.4,-p.z),1.,24.);
   }`,`
   varying vec3 hue;varying float digit;
   void main(){
     vec2 p=gl_PointCoord-.5;
     float b=exp(-dot(p,p)*22.)+.17*exp(-dot(p,p)*8.);
     float code=1.-smoothstep(.025,.067,min(abs(p.x)+max(0.,abs(p.y)-.25),abs(length(p*vec2(1.4,1.))-.23)));
     gl_FragColor=vec4(hue*mix(b,code*.74,digit),1.);
   }`,{forming,shift,fin:U(0)})
 }
 model.set=(v,h)=>{forming.value=v;signature.value=h;if(spores)spores.visible=v<1}
 return model
}
export function sea(){
 const call=U(-8)
 const w=world(water,{call,depth:U(0)})
 const g=w.scene,rd=rng(832)
 g.userData.call=call
 const pod=[[0,0,0,1],[-4.8,1.2,-5,.94],[5.32,-.19,-8.9,.88],[-2.37,2.55,-9,.72],[2.41,2.05,-13,1.12],[8.81,1.57,-12,.76],[-9,-1,-12,1.1],[-5,-1.8,-17,.81],[.71,-2.9,-9,.62]].map(([x,y,z,s],i)=>{
   let whale=humpback(g,i*3.7,i===0)
   whale.scale.setScalar(s)
   return {x,y,z,whale}
 })
 const m=specks(g,19160,36,[.52,.83,.93],.91,1.49)
 const fish=data({position:[[1,0,0,-.39,.7,0,-.31,0,1,-.39,-.7,0,-.31,0,-1,-1,0,0,-1.36,.68,0,-1.36,-.68,0,-.78,0,0],3]})
 fish.setIndex([0,1,2,0,2,3,0,3,4,0,4,1,5,2,1,5,3,2,5,4,3,5,1,4,6,7,8])
 packing(g,fish,shader(`
 varying float lightness;uniform float call;
 void main(){
  vec3 c=instanceMatrix[3].xyz;
  float sc=instanceMatrix[0].x;
  float ang=c.z*.22+t*.27;
  vec3 q=position*vec3(.148,.065,.026)*sc;
  q.z+=sin(t*13.+c.x)*q.x*.32;
  c.x+=cos(ang)*2.3;c.y+=1.21*sin(.72*ang+.19*c.x);
  c.y+=sign(c.y)*exp(-abs(call*5.-length(c))*.39)*1.34;
  c.z=mod(c.z+t*.51+25.,36.)-25.;
  q.xz*=spin(-1.34+.49*sin(ang));
  vec4 v=modelViewMatrix*vec4(q*curve(.9,2.36,length(cameraPosition-c))+c,1.);
  lightness=curve(21.,1.,-v.z)*pow(.5+.5*sin(c.z*37.+t*3.+c.x*5.),6.);
  gl_Position=projectionMatrix*v;
 }`,`varying float lightness;void main(){gl_FragColor=vec4(vec3(.008,.085,.11)+vec3(.23,.39,.47)*lightness,1.);}`,{call},{side:T.DoubleSide}),6600,(o,i)=>{
   o.position.set(rd()*32-16,(i%2?1:-1)*(4.1+rd()**2*4.3),rd()*36-25);o.scale.setScalar(.147+rd()*.63)
 })
 const bubbles=[],bubbleAttr=[]
 for(let j=0;j<3700;j++){
  bubbles.push((rd()-.5)*24,rd()*25,(rd()-.5)*19)
  bubbleAttr.push(rd(),rd())
 }
 points(g,{position:[bubbles,3],param:[bubbleAttr,2]},`
  attribute vec2 param;varying vec3 hue;
  void main(){
   vec3 p=position;p.y=mod(p.y+t*.53,25.)-12.;
   p.x+=sin(p.y*2.+t)*.061;
   p.z=mod(p.z+t*1.35+10.,20.)-10.;
   vec4 q=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(pixel*(11.+24.*param.x)/max(.01,-q.z),1.,23.);
   hue=vec3(.41,.75,.81)*curve(1.,3.,-q.z)*curve(19.,4.,-q.z)*param.y;
  }`,`varying vec3 hue;void main(){vec2 u=gl_PointCoord-.5;gl_FragColor=vec4(hue*(.34*exp(-abs(length(u)-.379)*32.)+exp(-length(u+vec2(.143,.26))*12.)),1.);}`)
 w.frame=(a,t)=>{

  call.value=t-state.sonar
  pod.forEach(({x,y,z,whale},i)=>{
   let lead=i===0
   let join=S(11,21,a)
   let swing=sin(.54*t+i*4)
   whale.position.set(x+.28*swing,y+.37*sin(t*.39+i*1.86)+(lead?-.91*(1-join):0)+.18*bell(.0,.96,2.,3.,call.value),z+.39*sin(t*.39+i)+(lead?4.24*(1.-join):0))
   whale.rotation.set(.045*sin(.68*t+i),-pi/2+.057*swing,-.063+.074*cos(.41*t+i))
   whale.set(lead?ramp(1.89,16.38,a):1,state.ink?.shape||0)
  })
  const path=track(a,[[0,5.2,-3.4,10,0,0,5,63,-.41],[5,7.24,-2.09,5.4,0,-.82,4.2,54,-.11],[9,6.04,-1.32,3.26,0,-.76,4.24,49,.034],[13,5.89,-1.09,2.54,0,-.63,3.89,51,.05],[16,5.57,.16,2.14,0,-.29,1.92,54,-.044],[21,2.81,1.57,4.18,0,.32,-1.81,62,-.07],[24,.49,.2,5.2,0,1.,-3,56,-.05],[27,-1.76,-1.15,2.62,.17,.74,-5,67,.18],[30,-1.1,1.96,-3.7,.21,6.,-8.34,65,.26],[31,.4,3.9,-5.9,0,10,-8,54,.4]])
  const b=bell(17,21,21,24,a)
  const phi=.681+state.gesture.x*b+.067*sin(t*.25)
  const dist=7.52-Math.min(1.05,state.zoom*1.24)
  const pitch=-.239+b*state.gesture.y
  path[0]=mix(path[0],dist*sin(phi)*cos(pitch),b)
  path[1]=mix(path[1],dist*sin(pitch)+.16*sin(t*.32),b)
  path[2]=mix(path[2],dist*cos(phi)*cos(pitch),b)
  path[4]=mix(path[4],.21,b);path[5]=mix(path[5],-1.81,b)
  w.aim(...path,.36);m.position.copy(w.cam.position)
 }
 return w
}
