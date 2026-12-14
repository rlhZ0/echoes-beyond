import {T,library,renderer,world,shader,U,V,group,object,mix,ramp,S,bell,TA,pi,rng,cos,sin,halo,specks,track,points,pointFrag,state,add,data,packing,lit,alloy,light} from './lens.js'

const sky=`
uniform vec3 sun;
uniform float lift;
vec3 celeste(vec3 d,float daybreak){
 vec3 dir=normalize(vec3(mix(.438,-.482,daybreak),.31+.127*lift,-1.));
 float l=sat(dot(d,sun));
 float h=sat(d.y);
 float fog=exp(-h*4.91);
 vec3 top=mix(vec3(.004,.015,.052),vec3(.034,.158,.296),daybreak);
 vec3 bottom=mix(vec3(.074,.413,.462),vec3(1.,.611,.307),daybreak);
 vec3 c=mix(top,bottom,fog);
 c+=stars(d)*(.97-.72*daybreak);
 // A close companion planet seen through a high stratum of haze.
 vec3 v=d-dir;
 float R=.236;
 float a=length(v)/R;
 float x=dot(v,normalize(vec3(.34,.9,.41)))/R;
 float y=dot(v,normalize(vec3(-.9,.27,.31)))/R;
 float r=length(vec2(x*4.9,y));
 float bands=fb(vec2(r*.41,.39)).b;
 float ring=curve(2.65,2.16,r)*curve(1.16,1.43,r)*(.17+.53*bands)*(.86+.14*cos(r*356.));
 ring*=1.-curve(.02,.01,abs(r-1.92));
 if(a<1.){
   vec3 n=normalize(v/R-dir*sqrt(1.-sq(a)));
   float side=dot(normalize(vec3(mix(-.9,.89,daybreak),-.28,-.12)),n);
   vec3 b=fb(n.xy*.19+n.z*.19);
   float noise=fb(vec2(n.y*.37+n.x*.13+b.g*.011,n.x*.02+n.z*.04)).g;
   vec3 pigment=mix(vec3(.38,.61,.82),vec3(1.04,.67,.38),daybreak);
   vec3 surface=(.21+.79*pow(sat(side),.78))*(.68+noise*.49)*pigment;
   surface+=.13*pow(a,12.);
   c=mix(c,surface,curve(.0,.44,h)*.94);
   ring*=step(x,0.);
 }
 float air=exp(-abs(1.-a)*57.);
 c+=vec3(.9,.94,1.)*(air*.27+ring)*curve(.0,.19,h);
 // Crosswinds / curtains of ionized gas.
 vec2 plane=d.xz/(h+.047);
 vec2 p=plane*.042+vec2(t*.0019,.0);
 vec3 f=fb(p*.82);
 float clouds=fbm(p*1.42+.153*f.rg);
 float edge=curve(.379,.64,clouds)*curve(.98,.542,clouds);
 vec3 vapor=mix(vec3(.024,.22,.33),vec3(.96,.611,.47),daybreak);
 c=mix(c,vapor,curve(.38,.87,clouds)*.58);
 c+=vapor*(.41+.23*daybreak)*edge;
 float arc=d.x*.43+.58*d.z+.035*sin(5.*d.y+6.*d.x+t*.46);
 float strands=fb(vec2(arc*.99+.011*t,.17+.042*d.y)).b;
 float green=exp(-abs(h-.33-.13*sin(t*.4+4.*arc+4.*d.x)-.131*strands)*7.7);
 c+=(1.-daybreak)*vec3(.065,1.,.656)*green*pow(strands,2.)*(.35+.65*curve(.0,.2,h));
 float rim=.31*exp(-h*3.);
 vec3 flame=mix(vec3(.58,.72,1.),vec3(1.,.648,.317),daybreak);
 c+=flame*(.49*pow(l,11.)+.77*pow(l,212.)+curve(.99936,.99954,l)*3.18)*(.36+.68*daybreak);
 return c;
}
uniform float mirror;
void main(){
 vec3 d=ray();
 if(mirror>.5){
   d=normalize(basis*vec3((vec2(v.x,1.-v.y)-.5)*vec2(aspect,1.)*angle,-1.));d.y=-d.y;
 }
 gl_FragColor=vec4(celeste(d,step(.0,choice))*.91,1.);
}
`
const lighting=`
 uniform vec3 sun;
 uniform float elapsed,note;
 vec3 foggy(vec3 p, vec3 c){
   float k=length(cameraPosition-p);
   float haze=1.-exp(-.0056*max(0.,k-38.)*(.47+.76*exp(-max(p.y,.0)*.057)));
   vec3 vapor=mix(vec3(.104,.474,.51),vec3(.98,.672,.468),step(.0,choice));
   return mix(c,vapor,haze);
 }
 float wave(float r){
    float a=elapsed-r*.063;
    return curve(-.14,.18,a)*exp(-max(a,0.)*1.84);
 }
`
function ranges(g,un){
 // Profile ridges stretch around the sanctuary, leaving the strait open.
 const geo=new T.PlaneGeometry(1,1,488,54)
 const pos=geo.attributes.position
 for(let j=0;j<=54;j++)for(let i=0;i<=488;i++){
   const a=(i/488-.5)*TA,u=j/54,r=113+216*u+104*S(1.84,2.62,Math.abs(a))
   const shelf=.56+.21*cos(14*a+u*21)+.19*sin(19*a-16*u)+.101*cos(68*a+u*86)+.052*sin(a*157+u*178)
   const b=(.42+1.1*u)*(.2+S(.06,.78,Math.abs(a))*.8)
   const ridge=46*b*shelf*(.64+.48*sin(a*5+u*26))+.31*sin(i*7+j)
   pos.setXYZ(j*489+i,r*sin(a),-4+ridge*S(0,.07,u),-92-r*cos(a))
 }
 geo.computeVertexNormals()
 object(g,geo,shader(`
 varying vec3 P,N;void main(){
   P=position;N=normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
 }`,lighting+`
 varying vec3 P,N;
 void main(){
   if(P.y<0.)discard;
   vec3 n=normalize(N);
   if(n.y<.0)n=-n;
   float warm=step(.0,choice);
   vec3 b=fb(P.xy*.018+P.z*.006);
   float k=dot(sun,normalize(n+.39*(b-.5)));
   vec3 col=mix(vec3(.014,.042,.056),vec3(.098,.187,.194),b.g);
   col+=mix(vec3(.06,.153,.24),vec3(.68,.49,.29),warm)*pow(sat(k),2.)*(.52+b.b*.8);
   col+=vec3(.44,.63,.77)*curve(37.,61.,P.y+b.r*10.)*curve(.51,1.,n.y);
   gl_FragColor=vec4(foggy(P,col),1.);
 }`,un,{side:T.DoubleSide}))
}
function tidalSea(w,un){
 const target=new T.WebGLRenderTarget(1488,832,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const reflection=U(target.texture),p=new T.PerspectiveCamera()
 const mesh=object(w.scene,new T.PlaneGeometry(1600,1600),shader(`
 varying vec3 P;
 void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
 `,lighting+`
 uniform sampler2D reflection;varying vec3 P;
 void main(){
   vec2 uv=gl_FragCoord.xy/sizePx;uv.y=1.-uv.y;
   vec3 d=normalize(P-cameraPosition);
   float reach=length(P-cameraPosition);
   float warm=step(.0,choice);
   vec2 x=P.xz*vec2(.052,.09);
   vec3 a=fb(.32*x+vec2(-.018,.011)*t);
   vec3 b=fb(x+.06*a.gr-.016*t);
   vec3 c=fb(2.*x+.082*b.bg-.027*t);
   vec2 delta=P.xz-vec2((note-3.5)*4.,-72.);
   float radius=length(delta),current=wave(radius);
   vec2 slope=(a.rg+.58*b.bg+.33*c.rg-.956)*vec2(.048,.139);
   slope+=.132*normalize(delta+.0001)*current*sin(radius*2.11-11.*elapsed);
   vec2 bump=slope*curve(141.,2.,reach);
   vec3 mirrored=texture2D(reflection,clamp(uv+bump,.002,.998)).rgb;
   float shine=pow(sat(dot(normalize(reflect(d,normalize(vec3(slope.x,1.,slope.y)))),sun)),287.);
   vec3 col=mirrored*(.39+.53*pow(1.-abs(d.y),2.))+.042*vec3(.2,1.,1.27);
   col+=vec3(1.,.71,.35)*shine*(.36+warm*1.29);
   col+=mix(vec3(.22,1.32,1.6),vec3(1.42,.76,.22),warm)*current*(.24+.67*pow(max(.0,cos(7.21*radius-elapsed*59.+b.r*3.)),4.));
   gl_FragColor=vec4(foggy(P,col),1.);
 }`,{...un,reflection}));mesh.rotation.x=-pi/2
 const flip=new T.Matrix4().makeScale(1,-1,1)
 w.prepare=()=>{
  p.copy(w.cam);p.matrixAutoUpdate=false
  p.matrix.multiplyMatrices(flip,w.cam.matrixWorld).multiply(flip)
  p.matrixWorldNeedsUpdate=true;p.updateMatrixWorld(true)
  mesh.visible=false;un.mirror.value=1
  renderer.setRenderTarget(target);renderer.render(w.scene,p)
  mesh.visible=true;un.mirror.value=0
 }
 w.dispose=()=>target.dispose()
}
const colors={Basalt:[.16,.19,.23],Titanium:[.38,.53,.61],Glass:[.034,.139,.18],Foam:[.97,.926,.79],Copper:[.53,.239,.087],Gold:[.92,.53,.17],Glow:[1.62,1.23,.72]}
function ceramic(un,key,ao=false){
 const type=Object.keys(colors).indexOf(key)
 return shader((ao?'attribute vec4 color;':'')+`
 varying vec3 P,N;varying float access;
 void main(){
  mat4 m=modelMatrix*instanceMatrix;
  P=(m*vec4(position,1.)).xyz;
  N=mat3(m)*normal;
  access=`+(ao?'color.r':'1.')+`;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,lighting+`
 uniform vec3 tone; uniform float type;
 varying vec3 P,N;varying float access;
 void main(){
   if(P.y<0.)discard;
   float warm=step(.0,choice);
   vec3 n=normalize(N);
   vec3 d=normalize(P-cameraPosition);
   if(dot(d,n)>0.)n=-n;
   vec3 rd=reflect(d,n);
   vec3 light=mix(vec3(.51,.88,1.),vec3(1.33,.97,.61),warm);
   float lambert=sat(dot(n,sun));
   float sheen=pow(1.-sat(dot(-d,n)),4.);
   float grain=fbm(.43*P.xy+P.z*.19);
   vec3 q=P-vec3(0.,18.,-92.);
   float flash=wave(length(q));
   float source=pow(sat(dot(n,-normalize(q))),1.3)*exp(-length(q)*.128)*(.92+flash);
   vec3 color=tone*(.71+.29*grain);
   vec3 skylight=mix(vec3(.098,.211,.29),vec3(.419,.459,.482),warm)*(.85+.29*n.y);
   vec3 c=color*(skylight+light*(lambert*.86+source))*(.28+.72*access);
   float metal=step(3.5,type);
   vec3 spark=light*pow(sat(dot(sun,rd)),94.);
   c+=spark*(.29+metal*1.55);
   c+=light*(sheen*.26+(.23+.53*metal)*exp(-abs(rd.y-.2)*5.5))*(.16+.85*access);
   if(type==2.)c+=light*curve(.01,.49,rd.y)*.32;
   if(type==6.)c=tone*light*(.68+.68*sq(cos(P.y*.5-t*1.7))+1.2*flash);
   gl_FragColor=vec4(foggy(P,c),1.);
 }`,{...un,tone:U(V(...colors[key])),type:U(type)},{side:T.DoubleSide})
}
function architecture(g,un){
 const island=group(g,0,0,-92),lens=group(island,0,18,0)
 function assemble(parent,model,n,fn){
   for(let item of model.children){
    let geo=item.geometry.clone()
    packing(parent,geo,ceramic(un,item.material.name,!!geo.attributes.color),n,fn)
   }
 }
 assemble(island,library.Conch,1,()=>{})
 assemble(lens,library.Astrolabe,24,(o,i)=>o.rotation.z=TA*i/24)
 const locations=[[-45,0,7],[45,0,7],[-77,0,34],[77,0,34],[-88,0,-34],[88,0,-34]]
 assemble(island,library.Pavilion,locations.length,(o,i)=>{
    o.position.set(...locations[i]);o.scale.setScalar(i<2?1.24:.89)
 })
 const stone=ceramic(un,'Foam'),gold=ceramic(un,'Gold'),glint=ceramic(un,'Glow')
 // Continuous arched walks from the two galleries to the main observatory.
 for(let side of [-1,1]){
   for(let [y,mat,rad] of [[3.09,stone,.46],[3.71,gold,.115],[3.86,glint,.035],[4.39,stone,.054]]){
    const path=new T.CatmullRomCurve3(Array.from({length:40},(_,i)=>V(side*(10+35*i/39),y+.44*sin(i/39*pi),sin(i/39*pi*.5)*7)))
    packing(island,new T.TubeGeometry(path,100,rad,10,false),mat,1,()=>{})
   }
   for(let j=0;j<5;j++){
     const curve=new T.CatmullRomCurve3(Array.from({length:30},(_,i)=>{
       let u=i/29,k=(u+j)/5
       return V(side*(10+35*k),-.54+3.39*sin(pi*u)**.58+.44*sin(pi*k),7*sin(k*pi*.5))
     }))
     packing(island,new T.TubeGeometry(curve,40,.245,9,false),stone,1,()=>{})
   }
   packing(island,new T.CylinderGeometry(.046,.062,.89,6),gold,52,(o,i)=>{
     let k=i/52;o.position.set(side*(10+35*k),3.95+.44*sin(k*pi),7*sin(k*pi*.5))
   })
 }
 const orrery=group(island,0,18,0)
 const rings=[]
 for(let i=0;i<4;i++){
   const gyro=group(orrery);rings.push(gyro)
   const radius=4.41+i*1.23
   packing(gyro,new T.TorusGeometry(radius,.065,9,140),gold,1,()=>{})
   packing(gyro,new T.TorusGeometry(radius-.096,.032,6,140),glint,1,()=>{})
   packing(gyro,new T.SphereGeometry(.232,22,16),glint,1,o=>o.position.x=radius)
 }
 const sphere=object(orrery,new T.SphereGeometry(1.94,96,64),shader(`
 varying vec3 P,N,D;
 void main(){
  P=position;N=normalMatrix*normal;
  vec4 p=modelViewMatrix*vec4(position,1.);D=normalize(-p.xyz);gl_Position=projectionMatrix*p;
 }`,lighting+`
 varying vec3 P,N,D;
 void main(){
   float rim=1.-sat(dot(normalize(N),normalize(D)));
   float noise=fbm(P.xy*.12+t*.016+P.z*.17);
   vec3 c=mix(vec3(.034,.63,.94),vec3(1.48,.62,.07),step(.0,choice));
   gl_FragColor=vec4(c*(.052+1.6*noise+sq(rim)*1.7)+vec3(.52,.6,.44)*(.84*noise+rim+wave(0.)),1.);
 }`,un))
 const glow=halo(orrery,0,0,0,56,[1.,.74,.286],1,true)
 const stream=group(orrery)
 const coord=[],param=[],rd=rng(182)
 for(let j=0;j<7300;j++){
  let a=rd()*TA,d=2.18+rd()**2*8.19
  coord.push(d*cos(a),d*sin(a),2.3*(rd()-.5))
  param.push(rd(),rd(),rd())
 }
 points(stream,{position:[coord,3],info:[param,3]},`attribute vec3 info;varying vec3 hue;
 uniform float note,elapsed;
 void main(){
  vec3 p=position;
  p.xy=spin(t*(.18+info.r*.21))*p.xy;
  float f=exp(-sq((length(p.xy)-elapsed*13.)*.48));
  float ray=sat(cos(atan(p.y,p.x)-(note/8.)*6.283));
  hue=mix(vec3(.26,1.27,1.43),vec3(1.57,.81,.27),step(.0,choice))*(.22+2.*f*ray)*info.g;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  gl_PointSize=clamp(pixel*(1.46+3.2*info.b)*42./max(1.,gl_Position.w),.81,9.);
 }`,pointFrag,un)
 return (a,t)=>{
   const on=state.branch>=0,flash=Math.exp(-2.1*un.elapsed.value)
   lens.rotation.z=.056*t
   for(let i=0;i<rings.length;i++){
     rings[i].rotation.set(.38+.77*sin(i*2.33+t*.39),.83*cos(t*.32+i*1.36),.18*t+i)
   }
   glow.tint.set(...(on?[1.18,.79,.24]:[.19,1.,1.2]))
   glow.value=.89+.12*sin(t*2.15)+flash*1.36
   sphere.rotation.y=t*.32
 }
}
function flock(g){
 const rd=rng(225)
 const bird=data({position:[[-1,.13,.31,-.5,.08,-.09,0,0,.19,0.,0.,-.39,-.5,.08,-.09,0,0,.19,1.,.13,.31,.5,.08,-.09,0,0,.19,0.,0.,-.39,.5,.08,-.09,0,0,.19],3]})
 packing(g,bird,shader(`
 varying vec3 c;
 void main(){
   vec3 b=instanceMatrix[3].xyz;
   float s=instanceMatrix[0].x,phase=b.x+sin(t*.1)*.45+t*.18;
   float radius=b.z*10.+21.;
   vec3 p=vec3(radius*cos(phase),b.y*6.+7.+sin(phase*2.)*2.,-92.+radius*sin(phase));
   vec3 v=position*s;
   v.y+=sin(b.y*32.+t*4.2)*.48*abs(v.x);
   v.xz=spin(-phase)*v.xz;
   c=mix(vec3(.15,.74,1.29),vec3(1.3,.86,.5),step(.0,choice))*(.69+.56*sin(phase));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p+v,1.);
 }`,`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`,{},{side:T.DoubleSide}),193,o=>{
   o.position.set(rd()*.95+(rd()<.51?0:pi),rd(),rd());o.scale.setScalar(.128+rd()*.24)
 })
}
export function landfall(){
 const sun=U(V()),lift=U(0),un={sun,lift,note:U(0),elapsed:U(100),mirror:U(0)}
 const w=world(sky,un),g=w.scene
 ranges(g,un);tidalSea(w,un);flock(g)
 const motion=architecture(g,un)
 const mist=specks(g,1270,56,[.92,.82,.65],1.27)
 w.frame=(a,t)=>{
   const warm=state.branch>=0
   lift.value=S(4,28,a)
   un.elapsed.value=Math.max(.0,t-state.wave);un.note.value=state.waveNote
   sun.value.set(warm?.39:-.29,.124+.122*lift.value,-1).normalize()
   motion(a,t)
   const path=track(a,[[0,-24,16,81,-48,3,-74,56,-.12],[4,-15,4.5,34,-18,8,-87,58,-.034],[8,3,1.84,2,3,11,-92,55,.034],[13,13,4.2,-21,1,12,-92,53,.06],[18,0,4.78,-41,0,13,-92,51,0],[21,-8.4,6.9,-52,0,14,-92,53,-.05],[24,-13.,14,-63,0,18,-92,51,-.117],[27,-3.7,18.4,-73,0,18,-92,46,.04],[30,.0,18,-85,0,18,-92,48,.12],[32,0,18,-89,0,18,-92,48,.24]])
   w.aim(...path,.56)
   mist.position.copy(w.cam.position)
 }
 return w
}
