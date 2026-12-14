import {waterBuses} from './ferry.js'
import {atmosphere} from './troposphere.js'
import {T,world,shader,U,V,group,object,mix,ramp,S,bell,TA,pi,rng,cos,sin,halo,specks,track,points,pointFrag,state,add,data,packing,lit,alloy,light,library,renderer} from './lens.js'
import {patina,shade} from './metal.js'

const clouds=`
uniform sampler2D bund,sundown,sunrise;
uniform vec3 sun;
uniform float hour;
vec2 polar(vec3 d){return vec2(.607+atan(d.x,-d.z)*.159155,.5+.31831*asin(clamp(d.y,-1.,1.)));}
vec3 heaven(vec3 d){
 vec2 uv0=polar(d);
 uv0.y=max(.503,uv0.y);
 float dotL=sat(dot(sun,d));
 vec3 c=texture2D(sunrise,uv0+vec2(.00024*t,.0)).rgb;
 vec3 front=texture2D(sundown,uv0+vec2(.059+.00043*t,.004)).rgb;
 c=mix(front,c,.56);
 c*=mix(vec3(.108,.212,.341),vec3(1.08,.952,.867),hour);
 c+=vec3(1.,.537,.21)*(.28*pow(dotL,12.)+.41*pow(dotL,132.)+1.12*pow(dotL,967.)+2.93*curve(.99976,.99991,dotL))*curve(.05,.49,hour)*(.43+.7*hour);
 return mix(c,c*vec3(.43,.59,.82)+stars(d)*.32,1.-curve(.0,.19,hour));
}
vec3 fog(vec3 pt,vec3 original){
 vec3 d=pt-cameraPosition;
 float depth=length(d);
 float density=(.0034+.0025*exp(-abs(pt.y)*.026))*(1.-.68*curve(81.,277.,cameraPosition.y));
 float k=sat(dot(normalize(d),sun));
 vec3 haze=mix(vec3(.09,.146,.196),vec3(.56,.64,.69),hour);
 haze+=vec3(1.09,.48,.143)*(.59*pow(k,8.)+.34*pow(k,51.))*(.42+.86*hour);
 float banks=curve(124.,384.,depth)*curve(26.,-11.,pt.y);
 float horizon=curve(410.,836.,depth)*curve(34.,130.,cameraPosition.y);
 vec3 result=mix(original,haze,max(banks,1.-exp(-depth*density)));
 return mix(result,heaven(normalize(d)),horizon*curve(-.26,.0,d.y/length(d)));
}`
const glazing=`
 varying vec3 N,P,W;
 varying float lot;
 varying vec3 scale;
 void main(){
  vec4 p=instanceMatrix*vec4(position,1.);
  W=p.xyz;N=normalize(mat3(instanceMatrix)*normal);
  scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  P=position*scale;
  lot=hash(floor(instanceMatrix[3].xz));
  gl_Position=projectionMatrix*viewMatrix*p;
 }`
function curtains(un,mode){
 return shader(glazing,clouds+`
 varying vec3 N,P,W,scale;
 varying float lot;
 uniform float kind;
 void main(){
  vec3 rd=normalize(W-cameraPosition);
  vec3 n=normalize(N);
  if(dot(n,rd)>.0)n=-n;
  float elevation=curve(1.,81.,W.y);
  float angle=atan(P.z,P.x);
  float lat=kind<.5?angle*5.93*scale.x:dot(P,vec3(1.,0.,1.));
  vec2 uv=vec2(lat*1.49,P.y/(1.29*scale.y));
  if(kind>.5)uv.y=P.y*.79;
  vec2 block=floor(uv);
  vec2 unit=fract(uv);
  float seed=hash(block+floor(lot*63.));
  float floorMatt=hash(vec2(block.y,lot*71.));
  vec2 del=fwidth(uv);
  float l=sat(dot(n,sun));
  vec3 q=reflect(rd,normalize(n+.006*vec3(cos(5.*uv.x),sin(6.1*uv.y),.0)));
  vec2 st=polar(q);st.y=clamp(st.y,.491,.92);
  vec3 city=texture2D(bund,vec2(st.x,.483+abs(st.y-.49)*.87)).rgb;
  vec3 refl=heaven(q);
  float high=smoothstep(.012,.41,abs(q.y)+W.y*.002);
  float fresnel=pow(1.-sat(-dot(n,rd)),3.);
  float sub=.58+.24*seed+.18*floorMatt;
  vec3 color=mix(city*vec3(.42,.51,.62),refl,high);
  color*=vec3(.541,.708,.853)*sub*(.52+.62*fresnel)*(.4+.66*elevation);
  color+=vec3(.017,.021,.032);
  color+=vec3(1.16,.53,.16)*pow(sat(dot(q,sun)),270.)*hour;
  float strut=max(step(.941,unit.x),step(.944,unit.y));
  float sill=curve(.59,.46,abs(unit.y-.46))*curve(.078,.131,unit.y)*curve(.89,.76,unit.y);
  sill*=curve(.018,.107,unit.x)*curve(.99,.923,unit.x);
  float inward=clamp(-dot(rd,n),.076,1.);
  vec2 interior=unit+vec2(dot(rd,cross(n,vec3(0.,1.,0.))),rd.y)*.48/inward;
  float shade=step(.12,interior.x)*step(.24,interior.y)*step(interior.x,.91)*step(interior.y,.88);
  float blind=step(.4,fract(interior.y*9.))*step(.58,seed);
  float desks=step(.42,hash(floor(interior*vec2(6.,3.))+floor(uv)*3.31));
  float light=step(.671-.15*(1.-hour),hash(floor(uv*vec2(.41,1.))+lot*17.));
  float lamps=step(.86,fract(interior.y*2.))*step(.6,unit.y);
  float glow=(.17+.51*shade+.71*lamps+.16*desks-.09*blind)*sill*light*(.88-.61*hour)*(.67+.43*seed);
  color=mix(color,vec3(.04,.054,.067)+l*vec3(.39,.228,.113)*hour,strut*.91);
  color+=mix(vec3(1.75,.934,.483),vec3(.68,.88,1.31),step(.62,floorMatt*.61+lot*.39))*glow;
  color*=.67+.42*curve(.0,12.,W.y);
  if(kind>1.5)color=vec3(.06,.072,.095)*(1.+l*hour*1.96)+.09*color;
  if(kind>2.5)color=vec3(.33,.195,.096)*(.17+hour*.43+.28*lot);
  if(kind>3.5)color=vec3(1.65,.844,.412)*(1.-.72*hour)*(.28+.63*lot);
  if(kind>4.5)color=vec3(.52,.76,.94)*(.22+.78*lot)*(.55+.19*elevation);
  gl_FragColor=vec4(fog(W,color),1.);
 }`,{...un,kind:U(mode)},{side:T.DoubleSide})
}
function buildings(g,un){
 const rd=rng(616),types=[[],[],[],[]],far=[],roads=[],sides=[]
 for(let x=-19;x<=19;x++)for(let z=-26;z<=16;z++){
   if(x===0)continue
   let dx=x*16.7+Math.sign(x)*5.7+(rd()-.5)*2,dz=z*17.3+(rd()-.5)*2
   let w=rd()*.4+.73,d=rd()*.39+.746
   let h=rd()**2.32*.934+.195
   if(Math.abs(x)<2)h=(.24+.59*rd())*(z%4===0?1.5:1)
   if(Math.abs(x)<6&&z>-12&&z<=6){
     let type=Math.floor(rd()*4)
     types[type].push([dx,dz,w,h,d])
     if(Math.abs(x)===1){
      sides.push([dx*.69,1.1,dz,6.5,2.2,17.3])
      for(let n=0;n<4;n++){
       sides.push([dx*.68,1.77+rd(),dz+n*3.1-6,4+rd()*2,2+rd()**2*5,2.95])
      }
     }
   }else{
    let H=h*71+rd()*14,W=w*10.51,D=d*10.3
    if(Math.abs(x)<2)H*=.42
    far.push([dx,H/2,dz,W,H,D])
    for(let j=0;j<2;j++){
     const f=1.5+rd()*6
     far.push([dx,H+f*.5,dz,W*(.71-.19*j),f,D*(.76-.21*j)]);H+=f
    }
   }
 }
 const wall=curtains(un,0),concrete=curtains(un,2),amber=curtains(un,4),cool=curtains(un,5)
 const plate=curtains(un,3),groups=library.Estuary.children
 for(let ob of groups){
   const lots=types[+ob.name[6]]
   const mat=({Glass:wall,Glow:amber,Cold:cool,Copper:plate})[ob.material.name]||concrete
   packing(g,ob.geometry.clone(),mat,lots.length,(o,i)=>{
    const [x,z,w,h,d]=lots[i]
    o.position.set(x,0,z);o.scale.set(w,h,d)
   })
 }
 function place(arr,mat){
  packing(g,new T.BoxGeometry(),mat,arr.length,(o,i)=>{
   const [x,y,z,w,h,d]=arr[i];o.position.set(x,y,z);o.scale.set(w,h,d)
  })
 }
 for(let i=-15;i<15;i++)if(i!==0){
  roads.push([i*16.7,1,-60,16.7,1.88,712])
 }
 place(far,curtains(un,1));place(sides,curtains(un,1));place(roads,concrete)
 const bridge=group(g)
 // Receding streets, with a second skyline terminating the canal.
 let skyline=[]
 for(let i=0;i<970;i++){
   const x=(rd()-.5)*1220,z=-329-rd()*529,h=16+rd()**2*103
   skyline.push([x,h/2,z,6+rd()*16,h,6+rd()*12])
 }
 place(skyline,curtains(un,1))
 const stone=patina(alloy(0x424d52,.395,.61),.47),rail=patina(alloy(0xa2aba7,.37,.74),.47)
 function cable(a,b,r=.021,m=rail){
   const p=a.clone().add(b).multiplyScalar(.5)
   const item=object(bridge,new T.CylinderGeometry(r,r,a.distanceTo(b),7),m,...p.toArray())
   item.quaternion.setFromUnitVectors(V(0,1,0),a.clone().sub(b).normalize())
 }
 for(const [j,z] of [-21,-123,-216].entries()){
  const y=j===0?8:4.5
  object(bridge,new T.BoxGeometry(46,.59,2.81),stone,0,y,z)
  for(let k of [-1,1]){
    cable(V(-19,y+.72,z+1.37*k),V(19,y+.72,z+1.37*k),.032)
    for(let j=-19;j<20;j++){
      cable(V(j,y+.29,z+1.37*k),V(j,y+.72,z+1.37*k),.024,stone)
      cable(V(j,y-.69,z+1.29*k),V(j+.9,y-.27,z+1.29*k),.028,stone)
    }
    cable(V(-19,y-.69,z+1.29*k),V(19,y-.69,z+1.29*k),.066,stone)
  }
  for(let s of [-1,1]){
    object(bridge,new T.BoxGeometry(46,.036,.054),lit([1.97,.84,.18]),0,y+.037,z+s*1.413)
    for(let k of [-1,1]){
     cable(V(s*9.71,y-.18,z+k),V(s*12.6,24,z+k),.214)
     cable(V(s*11.31,-1,z+k),V(s*9.71,y,z+k),.44,stone)
     for(let i=0;i<9;i++){
      cable(V(s*(i*1.143),y+.17,z+k),V(s*12.53,23.81-i*.87,z+k),.026)
     }
    }
    halo(g,s*12.6,24,z,7,[1.4,.28,.04],1.7)
   }
 }
 for(let s of [-1,1]){
   for(let j=0;j<59;j++){
    const z=63-j*5
    const x=s*11.31
    cable(V(x,1.6,z),V(x,3.5,z),.041,stone)
    object(g,new T.BoxGeometry(.061,.36,.106),lit([1.45,.66,.251]),x,3.53,z)
    if(j%3===0)halo(g,x,3.53,z,6,[1.3,.49,.13],.96)
   }
 }
 for(let side of [-1,1]){
  for(let h of [.08,1.07,1.84,2.16]){
    const r=h>1.99?.044:.122
    cable(V(8.47*side,h,-339),V(8.47*side,h,174),r,rail)
  }
  let mat=alloy(0x313331,.32,.51)
  packing(g,new T.BoxGeometry(.147,1.139,.241),mat,192,(o,i)=>{o.position.set(8.47*side,1.65,120-i*2.39)})
  packing(g,new T.BoxGeometry(.084,.029,1.64),lit([1.13,.496,.17]),192,(o,i)=>{o.position.set(8.36*side,1.89,120-i*2.39)})
 }
 const pod=shader(`
 varying float a;varying vec3 n,pos;
 void main(){
  vec3 seed=instanceMatrix[3].xyz;
  float s=instanceMatrix[0].x;
  vec3 p=seed;
  p.z=mod(seed.z+sign(seed.x)*t*(7.+s*5.),465.)-312.;
  vec3 body=position*vec3(.42,.32,1.09)*s;
  body.y+=s*.217;
  body.z*=1.-.27*curve(.0,.53,position.y);
  n=normal;a=seed.x;pos=p;
  gl_Position=projectionMatrix*viewMatrix*vec4(body+p,1.);
 }`,clouds+`varying float a;varying vec3 n,pos;void main(){
  float glass=curve(.02,.13,n.y)*curve(.9,.75,n.y);
  vec3 paint=mix(vec3(.26,.267,.284),vec3(.04,.09,.121),glass);
  float lamp=curve(.16,.28,abs(n.x))*curve(.96,.72,abs(n.x))*curve(.3,.06,abs(n.y+.19))*curve(.6,.76,abs(n.z));
  gl_FragColor=vec4(fog(pos,paint*(.41+abs(n.y))+lamp*mix(vec3(3.13,.35,.051),vec3(1.36,1.79,2.16),step(.0,a*n.z))),1.);
 }`,un)
 packing(g,new T.SphereGeometry(1,16,10),pod,850,(o,i)=>{
   let x=(rd()>.5?1:-1)*(i%3?10.56:39.44)
   o.position.set(x,2.01,rd()*464)
   o.scale.setScalar(.51+rd()*.41)
 })
}
// Reflect the animated city using the true viewing frustum. A second winding reversal
// keeps winding consistent while mirroring the camera below the waterline.
function river(w,un){
 const target=new T.WebGLRenderTarget(1600,920,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const reflection=U(target.texture),p=new T.PerspectiveCamera()
 const mesh=object(w.scene,new T.PlaneGeometry(1600,1600),shader(`
 varying vec3 P;
 void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
 `,clouds+`
 uniform sampler2D reflection;varying vec3 P;
 void main(){
   vec2 uv=gl_FragCoord.xy/sizePx;uv.y=1.-uv.y;
   vec3 d=normalize(P-cameraPosition);
   float reach=distance(P,cameraPosition);
   vec2 x=P.xz;
   vec3 a=fb(x*.054+vec2(.0012,-.012)*t);
   vec3 b=fb(x*vec2(.17,.23)+.071*a.bg+.024*t);
   vec3 c=fb(x*.31+.082*b.bg-.029*t);
   vec2 bump=(a.rg+.58*b.bg+.31*c.rg-.953)*vec2(.051,.121)*curve(135.,3.,reach);
   vec3 mirrored=texture2D(reflection,uv+bump).rgb;
   float shine=pow(sat(dot(normalize(reflect(d,normalize(vec3(bump.x,1.,bump.y)))),sun)),180.);
   vec3 col=mirrored*(.27+.68*pow(1.-abs(d.y),2.))+.019*vec3(.2,1.,1.17);
   col+=vec3(1.,.61,.19)*shine*1.71*hour;
   col=mix(col,vec3(.035,.086,.11),curve(190.,400.,reach));
   col=mix(col,vec3(.42,.451,.471)*hour,curve(340.,721.,reach));
   gl_FragColor=vec4(mix(fog(P,col),heaven(d),curve(480.,706.,reach)),1.);
 }`,{...un,reflection}));mesh.rotation.x=-pi/2
 const flip=new T.Matrix4().makeScale(1,-1,1)
 w.prepare=()=>{
  p.copy(w.cam);p.matrixAutoUpdate=false
  p.matrix.multiplyMatrices(flip,w.cam.matrixWorld).multiply(flip)
  p.matrixWorldNeedsUpdate=true;p.updateMatrixWorld(true)
  mesh.visible=false
  renderer.setRenderTarget(target);renderer.render(w.scene,p)
  mesh.visible=true
 }
 w.dispose=()=>target.dispose()
}
export function metropolis(){
 const sun=U(V(.08,.123,-1).normalize()),hour=U(0),un={sun,hour}
 const w=world(clouds+`void main(){
  vec3 d=ray();vec3 c=heaven(d);
  float v=curve(.0,-.16,d.y);
  c=mix(c,mix(vec3(.09,.146,.196),vec3(.55,.61,.671),hour),v);
  gl_FragColor=vec4(c,1.);
 }`,un,4000)
 const g=w.scene
 g.fog=new T.FogExp2(0x64727f,.0074)
 g.environmentIntensity=.137
 buildings(g,un);river(w,un);atmosphere(w,sun)
 const ferry=waterBuses(g)
 const flock=gulls(g)
 let sunKey=light(g,0xffa86b,3.8,6,2,-10)
 light(g,0x9dc8f7,.61,1,2,3)
 // Small flecks catch the low sun above the roofs.
 const pts=[],props=[],rd=rng(214)
 for(let i=0;i<2810;i++){
  pts.push(rd(),rd(),rd());props.push(rd(),rd(),rd())
 }
 points(g,{position:[pts,3],tone:[props,3]},`
  attribute vec3 tone;varying vec3 hue;
  void main(){
   float q=fract(position.z+.061*t);
   float a=q*7.41+position.y*.39+floor(position.x*3.)*2.0944;
   float r=10.+q*24.+tone.x*3.;
   vec3 p=vec3(cos(a)*r,4.+q*q*246.+position.y*4.,-91.+sin(a)*r);
   hue=mix(vec3(.53,.86,1.31),vec3(1.46,.69,.23),tone.y)*pow(tone.z,2.)*curve(.0,.26,q)*curve(1.,.74,q);
   vec4 v=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*v;
   gl_PointSize=clamp(pixel*(.47+tone.x*1.41)*118./max(1.,-v.z),1.,14.);
  }`,pointFrag)
 w.frame=(a,t)=>{
  let b=S(1,22,a)
  hour.value=mix(b,state.dawn,bell(13,18,18,22,a)*state.hearth)
  b=hour.value
  g.fog.color.setRGB(.09+.47*b,.146+.49*b,.196+.49*b)
  sun.value.set(-.197+.29*b,-.14+.334*b,-1).normalize()
  sunKey.intensity=.06+3.8*b
  ferry(118+a,t);flock(a,t)
  const path=track(a,[[0,-1,2.55,50,.2,8,11,54,.09],[4,2,1.77,29,0,3.6,-4,57,-.04],[8,-2.97,1.64,-6,-.5,4,-44,63,.11],[10,1,3.37,-26,2.4,9,-55,62,.05],[13,4,15,-51,1,26,-82,65,-.23],[16,-3,42,-73,-11,51,-106,58,-.111],[18,0,75,-86,1,71,-147,46,.018],[21,21,119,-77,1,77,-154,54,.195],[23,46,177,-39,0,41,-123,57,.38],[25,91,366,18,0,47,-247,61,.53],[27,132,578,53,0,141,-567,63,.24],[29,147,878,69,0,397,-998,67,-.1]])
  w.aim(...path,.71)
 }
 return w
}

// Gulls lift off ahead of the camera. The wings hinge at shoulder and
// wrist; the outer feathers trail on the upstroke and spread in a glide.
function gulls(g){
 const r=rng(178),birds=[]
 const hull=new T.SphereGeometry(1,12,9)
 const pearl=alloy(0xd8d4c4,.73,.01),slate=alloy(0x454850,.61,.01),beak=alloy(0xc08142,.64,0)
 pearl.side=slate.side=T.DoubleSide
 function wedge(m,rows){
   const v=[]
   for(let j=1;j<rows.length;j++){
    const [a,y,z,w]=rows[j-1],[b,h,k,p]=rows[j]
    v.push(a,y,z,b,h,k,a,y,w,b,h,k,b,h,p,a,y,w)
   }
   const geo=data({position:[v,3]});geo.computeVertexNormals()
   return new T.Mesh(geo,m)
 }
 const wing=wedge(pearl,[[0,0,-.12,.16],[.21,.065,-.17,.15],[.44,.115,-.18,.096]])
 const hand=wedge(pearl,[[0,0,-.18,.096],[.21,-.055,-.089,.11],[.33,-.094,.028,.136]])
 hand.add(wedge(slate,[[.33,-.094,.028,.136],[.46,-.152,.203,.218]]))
 const root=group(g)
 for(let i=0;i<32;i++){
   const bird=group(root),hinges=[]
   object(bird,hull,pearl).scale.set(.085,.078,.241)
   object(bird,hull,pearl,0,.041,-.198).scale.set(.066,.064,.076)
   object(bird,hull,beak,0,.036,-.288).scale.set(.029,.021,.066)
   object(bird,hull,pearl,0,.006,.212).scale.set(.114,.019,.133)
   for(const s of [-1,1]){
     const side=group(bird);side.scale.x=s
     const joint=wing.clone(),tip=hand.clone()
     side.add(joint);joint.add(tip);tip.position.set(.44,.115,0)
     hinges.push([joint,tip])
   }
   bird.scale.setScalar(.55+.45*r())
   birds.push({bird,hinges,phase:r()*TA,x:r()*49-29,y:r()*17-8,z:r()*31-19,lag:r(),turn:r()-.5})
 }
 return (a,t)=>{
   root.visible=a>11&&a<23
   if(!root.visible)return
   for(const {bird,hinges,phase,x,y,z,lag,turn} of birds){
     const u=a-16,phase0=t*(4.86+lag*1.8)+phase
     const flap=.17+.76*S(-.4,.78,sin(t*.86+phase))
     bird.position.set(x+u*4.7+sin(t*.57+phase)*4,51+y+u*7.9+sin(t*.85+phase)*1.9,-107+z-u*6)
     bird.rotation.set(.19+.047*sin(phase0),-.63+turn*.36+.26*sin(t*.57+phase),-.22+.37*cos(t*.63+phase))
     for(const [joint,tip] of hinges){
       joint.rotation.z=flap*.71*sin(phase0)
       tip.rotation.z=flap*.67*sin(phase0-.96)+.083
     }
   }
 }
}
