import {T,world,shader,U,V,group,object,mix,S,bell,TA,pi,rng,cos,sin,halo,specks,track,points,pointFrag,state,add,packing,lit,alloy,light,RoundedBoxGeometry} from './lens.js'
import {patina} from './metal.js'
import {autograph} from './hand.js'
import {fallback} from './reply.js'
const font='"KaiTi","Kaiti SC","STKaiti","Noto Serif SC","SimSun",serif'
function stationery(isDesk=false){
 const ca=document.createElement('canvas');ca.width=2048;ca.height=1152
 const c=ca.getContext('2d')
 let last,signature,site
 const tex=new T.CanvasTexture(ca);tex.anisotropy=8
 function edit(){
  const letter=isDesk?state.page:(state.message||fallback)
  const tag=isDesk?null:state.home
  if(last===letter&&signature===state.ink&&site===tag)return
  site=tag
  last=letter;signature=state.ink
  const rd=rng(74)
  c.fillStyle='#f9eacf';c.fillRect(0,0,2048,1152)
  for(let j=0;j<93000;j++){
    c.fillStyle=j%2?'#b9763439':'#fffaf78e';c.fillRect(rd()*2048,rd()*1152,rd()*6+1,1.47)
  }
  for(let y=0;y<8;y++){
   c.fillStyle='#b28b663b';c.fillRect(98,183+122*y,1852,1.4)
  }
  tex.needsUpdate=true
  if(!last)return
  c.strokeStyle='#a44b34';c.lineWidth=3
  for(let j=0;j<6;j++)c.strokeRect(103+58*j,80,42,55)
  c.fillStyle='#984834';c.textAlign='center';c.font='31px Georgia'
  c.fillText('1    9    5    0    0    1',269,119)
  c.font='32px '+font;c.fillText('地 球 发 出',1842,125)
  c.save();c.translate(1682,894);c.rotate(-.24)
  c.strokeStyle='#9d3b28a0';c.fillStyle='#9d3b28d8'
  for(let rad of [123,116,86]){c.beginPath();c.arc(0,0,rad,0,TA);c.stroke()}
  c.font='bold 44px '+font;c.fillText('远 航',0,13);c.font='24px Georgia';c.fillText('SOL    •    03',0,56)
  for(let j=-2;j<=2;j++){
   c.beginPath()
   for(let i=-195;i<=226;i++)if(Math.abs(i)>114)c.lineTo(i,j*18+12*sin(i*.035));else c.moveTo(i,j*18+12*sin(i*.035))
   c.stroke()
  }
  c.restore()
  c.fillStyle='#734123';c.font='48px '+font;c.fillText('致  收 到 这 封 信 的 你',1024,276)
  const {draft,answer}=last
  c.font='85px '+font;c.fillStyle='#432812';c.fillText(draft,1024,462,1780)
  c.fillStyle='#17415a';c.fillText(answer,1024,631,1780)
  autograph(c,signature,547,742,954,207)
  c.font='30px Georgia';c.fillStyle='#7c573e';c.fillText(site?.text||'E C H O E S     B E Y O N D       /       0 1',1024,1087)
  tex.needsUpdate=true
 }
 return {tex,edit}
}
const faceVS=`varying vec2 st;varying vec3 wp;void main(){
 st=uv;vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`
export function study(){
 const w=world(`
 uniform sampler2D bund;
 vec4 drop(vec2 uv,float sc,float tick){
  vec2 x=uv*vec2(sc,sc*.54);
  vec2 cell=floor(x);
  float seed=hash(cell);
  float life=fract(t*tick*(.21+hash(cell+7.))+seed);
  vec2 p=fract(x)-vec2(.16+.69*seed,.87-.68*life*life);
  p.x+=.025*sin(p.y*32.+seed*100.);
  p.y*=1.5;
  float r=length(p);
  float radius=.03+.16*pow(hash(cell+1.71),4.);
  float body=curve(radius,radius*.78,r)*curve(.0,.08,life)*curve(1.,.9,life);
  float tail=curve(.034,.0,abs(p.x))*curve(.0,.1,p.y)*curve(1.,.25,p.y)*step(.11,radius);
  return vec4(p*body,tail,body*curve(.5,.93,r/radius)*sat(.51+p.y/radius));
 }
 void main(){
   vec3 d=ray();vec2 g=d.xy/max(.37,-d.z);
   vec4 rain=drop(g,19.,.081)+drop(g+.24,43.,.123)+drop(g+.53,85.,.06);
   vec2 st=vec2(.584+atan(d.x,-d.z)*.151,.542+.289*asin(clamp(d.y,-1.,1.)));
   st.y=max(.502,st.y);
   float fog=.48+.32*fb(g*.84).g+.22*sin(t*.09);
   vec3 city=textureLod(bund,st+rain.xy*.153,1.06+fog*1.61-rain.z*1.88).rgb;
   city=mix(city,vec3(dot(city,vec3(.23,.67,.1))),.32);city=pow(city,vec3(1.84))*vec3(.39,.66,.82);
   city+=vec3(1.32,.84,.46)*pow(city.r,1.82);
   city+=vec3(.41,.59,.74)*rain.w*.39;
   city+=vec3(.146,.258,.269)*rain.z*curve(.35,.02,length(rain.xy))*.21;
   vec2 offset=g+vec2(.486,-.045);
   city+=vec3(.81,.36,.12)*(.123+max(0.,rain.w))*exp(-length(offset)*3.7);
   gl_FragColor=vec4(city,1.);
 }`)
 const g=w.scene,rd=rng(5603)
 const brass=alloy(0xc28945,.32,.91,.45),ink=alloy(0x181414,.52,.34,.17),rim=alloy(0x5b4129,.36,.82,.47)
 const china=alloy(0xb89c71,.61,.039),trim=alloy(0x2c2320,.36,.23,.19)
 const lightbulb=lit([2.31,1.27,.49]),gauges=lit([.98,.61,.26])
 function box(parent,x,y,z,a,b,d,m,r=.005){
  return object(parent,r?new RoundedBoxGeometry(a,b,d,2,r):new T.BoxGeometry(a,b,d),m,x,y,z)
 }
 function cylinder(parent,x,y,z,a,b,h,m){
  return object(parent,new T.CylinderGeometry(a,b,h,48),m,x,y,z)
 }
 const lamp=light(g,0xffba68,1.24,-.93,.79,.41,2.94)
 light(g,0x79beff,.37,1,1,-1)
 light(g,0xffdea0,.061,1,1,1)
 g.environmentIntensity=.21
 patina(rim,1.16);patina(brass,1.43)
 const vinyl=alloy(0x252326,.66,.11,.21)
 const matte=alloy(0x533621,.51,.19,.16)
 const glass=group(g,0,0,-.91)
 for(let x of [-2.62,-1.72,1.68,2.18]){
   box(glass,x,1.05,0,.115,4,.185,trim)
   box(glass,x+.055,1.05,.089,.009,4,.012,brass)
 }
 box(glass,0,.054,0,7,.39,.201,trim)
 box(glass,0,.25,.04,7,.018,.21,rim)
 box(glass,0,.17,.118,7,.016,.019,ink)
 const wood=shader(faceVS,`
 varying vec2 st;varying vec3 wp;
 void main(){
   vec2 uv=wp.xz*vec2(.25,.68);
   float f=fbm(uv*.41);
   vec3 n=fb(uv*vec2(1.,6.)+.056*f);
   float ring=sin(f*128.+uv.y*355.+n.g*7.)*.075;
   vec3 c=vec3(.265,.153,.088)*(.31+f*.61+n.r*.4+ring);
   float cndl=length(wp.xz-vec2(-1.26,.16));
   vec3 l=normalize(vec3(-.92,.78,.41)-wp);
   float reflected=sat(dot(reflect(normalize(wp-cameraPosition),vec3(.01,.999,.018*n.r)),l));
   c*=vec3(.26,.32,.51)+vec3(1.67,1.37,.86)*exp(-cndl*.94);
   c+=vec3(1.,.59,.19)*pow(reflected,31.)*(.09+.15*n.g);
   c*=1.-.49*exp(-9.*max(.0,length((wp.xz-vec2(.93,-.24))*vec2(.6,1.))-.28));
   c*=1.-.91*exp(-18.*max(.0,cndl-.256));
   vec2 q=(wp.xz-vec2(1.14,-.297))*spin(.266);
   c*=1.-.84*exp(-18.*length(max(vec2(0.),abs(q)-vec2(.55,.25))));
   q=(wp.xz-vec2(-.097,.476))*spin(-.135);
   c*=1.-.91*exp(-24.*length(max(vec2(0.),abs(q)-vec2(.595,.35))));
   c+=vec3(.86,.39,.088)*pow(reflected,21.)*n.g*.27;
   gl_FragColor=vec4(c,1.);
 }`)
 object(g,new T.PlaneGeometry(8,4),wood,0,0,.96).rotation.x=-pi/2
 // A brass desk lamp, a pair of bolted joints and a rolled reflector.
 const arm=group(g,-1.26,0,.16)
 for(const [r,y,h] of [[.262,.024,.048],[.234,.057,.02],[.191,.081,.03],[.086,.109,.039],[.059,.166,.101],[.027,.59,.79]]){
  cylinder(arm,0,y,0,r,r*1.025,h,r>.21?rim:brass)
 }
 for(let j of [0,.62]){
  object(arm,new T.SphereGeometry(.064,32,16),rim,0,.344+j,0)
  cylinder(arm,0,.344+j,.06,.028,.028,.023,brass).rotation.x=pi/2
 }
 const head=group(arm,.206,.954,.033);head.rotation.z=-.057
 cylinder(head,-.037,.032,0,.023,.023,.409,brass).rotation.z=pi/2
 const shade=group(head,.17,-.063,0);shade.rotation.z=.254;shade.rotation.x=-.087
 const profile=[[.001,.157],[.047,.154],[.052,.14],[.052,.092],[.071,.083],[.079,.068],[.086,.052],[.123,.032],[.19,.011],[.28,-.039],[.312,-.139],[.306,-.148]]
 const bowl=object(shade,new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a,b)),80),rim)
 bowl.material.side=T.DoubleSide
 object(shade,new T.TorusGeometry(.306,.009,10,96),brass,0,-.143,0).rotation.x=pi/2
 cylinder(shade,0,-.143,0,.294,.294,.009,lightbulb)
 object(shade,new T.SphereGeometry(.098,36,24),lightbulb,0,-.124,0)
 for(let j=0;j<3;j++)object(shade,new T.TorusGeometry([.312,.08,.055][j],.0041,8,80),brass,0,[-.135,.067,.137][j],0).rotation.x=pi/2
 for(let i=0;i<18;i++){
  const a=i*TA/18
  box(shade,.092*cos(a),.051,.092*sin(a),.011,.019,.014,ink,.002)
 }
 halo(shade,0,-.221,.09,2.96,[1.43,.72,.27],1.15)
 // Vented walnut radio with calibrated AM dial and a moving tuning needle.
 const rx=group(g,1.14,0,-.297);rx.rotation.y=-.266
 for(let s of [-1,1]){
  for(let r of [-1,1])cylinder(rx,s*.41,.022,r*.136,.043,.045,.044,vinyl)
 }
 box(rx,0,.343,0,1.04,.657,.484,matte,.057)
 box(rx,0,.35,.244,.949,.562,.011,brass)
 box(rx,0,.35,.255,.932,.541,.018,ink)
 for(let j=0;j<13;j++)box(rx,-.201,.135+j*.033,.278,.444,.016,.029,rim)
 const fabric=shader(faceVS,`
 varying vec2 st;varying vec3 wp;void main(){
  vec2 a=st*vec2(223.,196.);
  float q=sin(a.x)*sin(a.y);
  float band=smoothstep(.32,.54,length(st-.5));
  vec3 col=mix(vec3(.047,.028,.02),vec3(.254,.148,.063),band);
  gl_FragColor=vec4(col*(1.+q*.53),1.);
 }`)
 object(rx,new T.PlaneGeometry(.451,.451),fabric,-.201,.331,.269)
 box(rx,.218,.431,.278,.36,.225,.019,gauges)
 for(let j=0;j<44;j++)box(rx,.05+j*.00775,.488,.29,.002,j%5?.029:.068,.002,ink,0)
 const dial=box(rx,.22,.417,.295,.005,.159,.007,ink)
 const scale=document.createElement('canvas');scale.width=960;scale.height=536
 const ctx=scale.getContext('2d');ctx.textAlign='center';ctx.font='bold 49px Georgia';ctx.fillStyle='#371e10'
 ctx.fillText('5 4     6 0     7 0     9 0     1 1 0     1 6 0',480,279)
 ctx.fillRect(39,293,883,4)
 ctx.font='39px Georgia';ctx.fillText('A M     •     S T E R E O',480,365)
 for(let i=0;i<60;i++)ctx.fillRect(34+15*i,411,3,i%5===0?79:37)
 const scaleMap=new T.CanvasTexture(scale)
 object(rx,new T.PlaneGeometry(.35,.213),new T.MeshBasicMaterial({map:scaleMap,transparent:true}),.218,.43,.292)
 for(let i=0;i<4;i++){
   cylinder(rx,i%2?.445:-.445,i>=2?.59:.116,.265,.011,.011,.009,brass).rotation.x=pi/2
 }
 for(let x of [.105,.32]){
  cylinder(rx,x,.201,.298,.093,.093,.102,rim).rotation.x=pi/2
  cylinder(rx,x,.201,.352,.074,.078,.018,brass).rotation.x=pi/2
  box(rx,x,.246,.363,.004,.043,.003,ink)
  for(let j=0;j<43;j++){
    const a=j*TA/43
    box(rx,x+.092*cos(a),.201+.092*sin(a),.328,.004,.007,.034,vinyl,0).rotation.z=a
  }
  for(let radius of [.038,.044,.068,.071])object(rx,new T.TorusGeometry(radius,.0012,4,60),rim,x,.201,.3623)
 }
 const pen=group(g,.606,.021,.576);pen.rotation.y=1.38
 for(const [x,r,h,m] of [[0,.019,.43,ink],[.206,.02,.011,brass],[.288,.021,.16,ink],[.375,.021,.022,brass],[-.25,.015,.069,brass]])cylinder(pen,x,0,0,x<0?.001:r,r,h,m).rotation.z=pi/2
 box(pen,.287,.021,0,.161,.006,.009,brass)
 const book=group(g,-.097,.017,.476);book.rotation.y=.135
 box(book,0,0,0,1.182,.033,.691,ink)
 box(book,0,.026,0,1.167,.038,.679,china)
 for(let j=0;j<6;j++)box(book,0,.012+j*.0056,.339,1.157,.001,.0023,rim,0)
 const page=stationery(true)
 const sheet=object(book,new T.PlaneGeometry(1.15,.659),shader(faceVS,`
 varying vec2 st;varying vec3 wp;uniform sampler2D letter;
 void main(){
   vec3 c=texture2D(letter,st).rgb;
   c*=vec3(1.,.714,.43)*(.33+.58*exp(-1.12*length(wp.xz-vec2(-.55,.32))));
   gl_FragColor=vec4(c,1.);
 }`,{letter:U(page.tex)}),0,.046,0)
 sheet.rotation.x=-pi/2
 specks(g,530,5,[1.38,.89,.38],.774)
 const pos=[],prop=[]
 for(let j=0;j<2600;j++){
  pos.push(rd()*6-3,rd()*2,rd()*.45-1.45);prop.push(rd(),rd())
 }
 points(g,{position:[pos,3],param:[prop,2]},`
  attribute vec2 param;varying vec3 hue;
  void main(){
    vec3 p=position;p.y=mod(p.y-t*(.37+param.y),2.);
    p.x+=p.y*.22;
    vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
    hue=vec3(.46,.65,.88)*param.x*.61;
    gl_PointSize=clamp(pixel*(3.+param.y*9.),2.,29.);
  }`,`varying vec3 hue;void main(){
    vec2 q=gl_PointCoord-.5;q.x+=.22*q.y;
    gl_FragColor=vec4(exp(-dot(q*q,vec2(338.,14.)))*hue,1.);
  }`)
 w.frame=(a,t)=>{
   page.edit()
   const k=S(0,3.17,a),out=S(3.83,7.24,a)
   lamp.intensity=1.08+.016*sin(t*6.1)
   dial.position.x=.193+.053*Math.sin(t*.92)+.019*sin(t*1.77)
   w.aim(mix(-.429,.08,k)+.018*sin(t*.46),mix(.45,.817,k)+out*.22,mix(1.4,2.55,k)-1.64*out,
    0,.432+.218*out,-.24,42+out*9,-.05*(1-k)+sin(t*.26)*.005,.36)
 }
 w.dispose=()=>{page.tex.dispose();scaleMap.dispose()}
 return w
}
export function archive(){
 const w=world(`
 void main(){
  vec3 d=ray();float k=sat(dot(d,normalize(vec3(.0,.086,-1.))));
  vec3 s=stars(d);
  vec3 c=mix(vec3(.012,.026,.072),vec3(.023,.016,.043),step(.0,choice))+.53*s;
  vec2 q=d.xy;
  q*=spin(-.46);
  float haze=fbm(vec2(q.x*.367,q.y*.747)+.09+.023*t*.05);
  vec3 flame=mix(vec3(.21,.49,.87),vec3(1.16,.486,.21),step(.0,choice));
  c+=flame*exp(-abs(q.y+haze*.32-.31)*4.)*pow(haze,3.)*.7;
  c+=vec3(.98,.714,.455)*(.28*pow(k,13.)+1.71*pow(k,176.))*haze;
  gl_FragColor=vec4(c,1.);
 }`,{},900)
 const g=w.scene,rd=rng(411),page=stationery()
 const path=group(g)
 // Curling sheets flying in 3-dimensional arms. The foreground letter
 // belongs to the visitor, the others thin into flecks of light.
 const swarm=shader(`
   varying vec2 st;varying vec3 tint;varying float seed,glint;
   void main(){
     vec3 k=instanceMatrix[3].xyz;
     float f=instanceMatrix[0].x;
     float theta=k.x+t*(.076+f*.024)+age*.084;
     float r=k.y;
     vec3 center=vec3(r*cos(theta),r*sin(theta),k.z-44.);
     center.xy*=spin(-.045*k.z);
     center.y*=.55;
     float a=theta+.41*sin(3.*k.y+t*.58);
     vec3 p=position;
     p.z+=.15*sin(p.x*3.+theta+t*.81)+.04*p.x*p.y;
     p.yz*=spin(cos(k.y*5.+t*.4)*1.34);
     p.xz*=spin(.13*t+k.z);
     p.xy*=spin(a+1.43);
     vec4 u=modelViewMatrix*vec4(p*f+center,1.);
     float fade=curve(2.2,7.,-u.z)*curve(125.,12.,-u.z);
     float rdm=hash(k.xy);
     vec3 paper=mix(vec3(.89,.551,.267),vec3(.29,.497,.654),step(.61,rdm));
     glint=pow(abs(sin(a*3.+k.z)),10.);
     tint=paper*(.29+1.53*glint+.5*rdm)*fade;
     st=uv;seed=rdm;gl_Position=projectionMatrix*u;
   }
 `,`
  varying vec2 st;varying vec3 tint;varying float seed,glint;
  void main(){
    vec2 l=st-.5;
    float stem=step(.058,abs(l.y))*step(abs(l.y),.391)*step(abs(l.x),.39);
    float lines=step(.62,fract(st.y*13.))*step(.21,hash(vec2(floor(st.x*29.),floor(st.y*13.))+seed));
    vec3 c=tint*(1.-.48*stem*lines);
    c+=glint*tint*3.*curve(.043,.0,min(.5-abs(l.x),.5-abs(l.y)));
    gl_FragColor=vec4(c,1.);
  }`,{},{side:T.DoubleSide})
 packing(path,new T.PlaneGeometry(1.84,1,7,1),swarm,12560,(o,i)=>{
  const a=rd(),b=rd(),near=i<490
  o.position.set(i%3*TA/3+3.43*a+rd()*.71,near?6.7+rd()*19:1+48*a+rd()*5,near?rd()*33+21:rd()*70-47)
  o.scale.setScalar(near?.23+rd()**3*1.23:.048+.53*rd()**3)
 })
 const cloth=object(g,new T.PlaneGeometry(4.12,2.318,96,32),shader(`
  varying vec2 st;varying vec3 wp;varying float curveLight;
  void main(){
   vec3 p=position;st=uv;
   float angle=position.x*1.431+sin(t*.88);
   float bend=.052+.26*(curve(3.4,.0,age)+curve(6.,9.,age));
   p.z+=bend*sin(angle)+.041*cos(p.y*2.+t*.44);
   curveLight=sin(angle)*.15+.83;
   vec4 q=modelMatrix*vec4(p,1.);wp=q.xyz;
   gl_Position=projectionMatrix*viewMatrix*q;
  }`,`
   varying vec2 st;varying vec3 wp;varying float curveLight;uniform sampler2D letter;
   void main(){
    vec3 c=texture2D(letter,st).rgb;
    vec2 p=abs(st-.5);
    float cut=max(p.x,p.y);
    float rip=fb(st*vec2(1.,1.9)).b;
    if(cut>.496+(.59-rip)*.009)discard;
    vec3 key=mix(vec3(.71,.92,1.05),vec3(1.12,.897,.716),step(.0,choice));
    c=pow(c,vec3(1.42))*key*(curveLight+.066*rip);
    c+=vec3(1.,.49,.23)*exp(-abs(.493-cut)*311.)*.47;
    gl_FragColor=vec4(c,1.);
  }`,{letter:U(page.tex)},{side:T.DoubleSide}))
 const dust=specks(g,16400,60,[1.38,.97,.55],1.31,2.72)
 const star=halo(g,0,0,-46,112,[1.49,.741,.347],2.36)
 w.frame=(a,t)=>{
  page.edit()
  const top=S(0,3.64,a),out=S(6.26,11.34,a)
  path.rotation.z=-.37+.051*sin(t*.51)+out*.99
  path.position.z=2.6*a-12.
  const c=track(a,[[0,1.71,-1.83,17,0,.4,0,67,-.42],[2.95,-.35,.22,8,0,0,0,52,-.09],[4.76,.05,.07,5.35,0,0,0,45,.01],[6,.09,.06,5.42,0,0,0,46,.007],[9,-.24,-.36,-6.3,0,0,-15,66,.413],[12,1.41,-.96,-24,0,0,-40,77,.66]])
  w.aim(...c,.12)
  cloth.position.set(.054*sin(t*.61),.046*cos(t*.86)+out*7.,-.17)
  cloth.rotation.set((1.-top)*3.01+.039*sin(t*.84)+out*4.2,-.17+.08*cos(t*.57)+out, .15*(1.-top)-.049+.032*sin(t*.53)-.52*out)
  cloth.visible=a<9
  star.value=1.91+out*1.61
  dust.position.copy(w.cam.position)
 }
 w.dispose=()=>page.tex.dispose()
 return w
}

