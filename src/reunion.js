import {T,world,shader,U,V,TA,rng,cos,sin,points,pointFrag,state,add,packing,track,S} from './lens.js'

// A deep field. Close up, resolve the gas, dust lanes and individual stars
// of the first spiral. Beyond it the same camera passes between loose groups.
const diskVS=`
 attribute vec4 site,form;
 uniform float pulse;
 varying vec2 q;varying vec4 spec;varying float power;
 void main(){
   vec4 p=modelViewMatrix*vec4(site.xyz,1.);
   bool nearDisk=site.w<0.;
   float radius=abs(site.w);
   float d=-p.z;
   float dim=curve(.35,2.5,d/radius);
   float wash=exp(-sq((site.x+3.4-pulse*1.8)*1.9));
   power=form.w*dim*(1.+.82*wash);
   vec2 st=position.xy;q=st;spec=form;
   if(nearDisk){
     p+=modelViewMatrix*vec4(st*radius,0.,0.);
     power*=curve(.007,.039,d);
   }else{
     p.xy+=radius*spin(form.z)*vec2(st.x,st.y*form.y);
   }
   gl_Position=projectionMatrix*p;
 }`
const diskFS=`
 varying vec2 q;varying vec4 spec;varying float power;
 void main(){
   float r=length(q);
   if(r>1.||power<.002)discard;
   float k=spec.x;
   float family=fract(k*7.17);
   float a=atan(q.y,q.x+1.e-6)-.007*t;
   float phase=a-(1.96+.55*sin(k*25.))*log(.086+r)*sign(.59-k);
   vec2 uv=q*.39+k;
   vec3 grain=fb(uv);
   float clouds=fbm(uv*3.1);
   float field=fbm(uv*9.4);
   float arms=cos(phase*(family<.68?2.:3.)+1.81*grain.x+.56*clouds);
   float dustLane=pow(sat(.54+.51*arms),3.);
   float knots=pow(sat(.54+.52*cos(acos(clamp(arms,-1.,1.))+.64)),2.);
   float fall=curve(1.,.44,r);
   float bulge=exp(-12.*r);
   float spiral=family<.78?1.:0.;
   float gas=exp(-3.35*r)*(.4+.93*grain.y);
   gas*=1.+spiral*(1.94*dustLane+knots*(.27+2.82*clouds)-.4);
   vec3 warm=vec3(1.23,.91,.65);
   vec3 ice=mix(vec3(.43,.68,1.07),vec3(.96,.81,.71),fract(23.72*k));
   vec3 c=mix(ice,warm,exp(-r*4.))*(gas*.68+bulge*1.37);
   c+=vec3(.56,.77,1.)*spiral*knots*pow(field,3.)*curve(.04,.28,r);
   c+=vec3(1.,.76,.48)*exp(-r*47.)*2.61;
   c*=1.-.72*spiral*curve(.07,.21,r)*sat((grain.b-.25)*1.84)*dustLane;
   if(spec.y<.29)c*=1.-.93*exp(-18.*abs(q.y+.14*(grain.x-.41)));
   gl_FragColor=vec4(c*power*fall,1.);
 }`

function resolved(g,eye,pulse,knots){
 const r=rng(523),site=[],form=[]
 function disk(at,radius,k,ratio,angle,power){
   site.push(...at.toArray(),radius);form.push(k,ratio,angle,power)
 }
 disk(eye,-.074,.316,1,0,.66)
 for(const [x,y,z,rad,ratio,a] of [
  [.13,.04,-.028,.038,.36,.52],[-.22,.075,.064,.096,.74,-.34],
  [.21,-.127,.15,.064,.18,-.44],[.53,.21,.37,.129,.79,.5],
  [-.72,-.106,.34,.148,.52,.77],[.25,-.57,.49,.079,.73,.62]
 ])disk(eye.clone().add(V(x,y,z)),rad,r(),ratio,a,.65)
 // A few nearby families at progressively larger separations.
 for(let i=0;i<235;i++){
   const d=.22*Math.exp(3.24*r()),p=V(r()-.5,r()-.5,r()-.55).normalize().multiplyScalar(d).add(eye)
   disk(p,d*(.007+.032*r()**4),r(),.17+.77*r(),TA*r(),.14+.57*r()**3)
 }
 for(let i=0;i<490;i++){
   const p=V(r()*15-7.5,r()*9-4.5,r()*8-5.3)
   disk(p,.034+.13*r()**6,r(),.13+.86*r(),TA*r(),.14+.68*r()**3)
 }
 for(const [j,c] of knots.entries()){
   if(j%6)continue
   disk(c,.011+.063*r()**4,r(),.14+.82*r(),TA*r(),.2+.62*r()**2)
 }
 for(const [x,y,z,rad,k,ratio,a] of [
   [-3.32,-1.51,.62,.231,.087,.59,.64],[3.39,1.68,.85,.218,.25,.37,-.63],
   [-1.16,1.98,-.76,.12,.29,.43,.19],[1.48,-1.9,-.37,.118,.096,.84,.36],
   [.27,.79,.46,.132,.56,.49,-.83],[-1.24,-.09,.51,.127,.17,.8,-.31]
 ])disk(V(x,y,z),rad,k,ratio,a,.52)
 const quad=new T.PlaneGeometry(2,2)
 for(const [key,a] of [['site',site],['form',form]])quad.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(a),4))
 packing(g,quad,shader(diskVS,diskFS,{pulse},add),site.length/4,()=>{})
 const xyz=[],keys=[]
 for(let i=0;i<112000;i++){
   const radius=r()**1.17,u=r()+r()+r()-1.5
   let a=1.41*Math.log(.086+radius)-.42+Math.PI*(i%2)+u*.76
   if(i%4===0)a=r()*TA
   const z=(r()+r()+r()-1.5)*(.012+.174*Math.exp(-radius*10))
   xyz.push(radius*cos(a),radius*sin(a),z);keys.push(r(),r(),r())
 }
 points(g,{position:[xyz,3],key:[keys,3]},`
 uniform vec3 eye;attribute vec3 key;varying vec3 hue;
 void main(){
   vec3 u=position;u.xy=spin(-t*.007)*u.xy;
   vec4 p=modelViewMatrix*vec4(eye+.074*u,1.);
   gl_Position=projectionMatrix*p;
   float r=length(u.xy);
   float f=curve(.00045,.016,-p.z)*curve(.54,.105,-p.z)*curve(1.,.55,r);
   vec3 c=mix(vec3(.43,.63,1.),vec3(1.3,.81,.49),curve(.53,.94,key.z));
   hue=mix(c,vec3(1.3,.95,.63),curve(.41,.04,r))*(.039+.95*pow(key.x,9.))*f;
   gl_PointSize=clamp(pixel*(.71+3.42*pow(key.x,5.))*.074/max(.009,-p.z),.65,15.);
 }`,pointFrag,{eye:U(eye)})
}

// The sightline through several independent strands briefly suggests a
// humpback. Nothing is sampled on a skin or clipped to an outline.
function web(g,pulse){
 const knots=[]
 const r=rng(887),p=[],seed=[],cloud=[],haze=[]
 const normal=()=>r()+r()+r()+r()-2
 function groupAt(c,width,energy,n){
   knots.push(c);cloud.push(...c.toArray());haze.push(width,energy,r())
   for(let j=0;j<n;j++){
     const s=width*(.26+1.52*r()**2)
     p.push(c.x+normal()*s,c.y+normal()*s,c.z+normal()*s*1.37)
     seed.push(r(),r(),r(),energy*(.46+.93*r()))
   }
 }
 function strand(path,width,amount,energy){
   const line=new T.CatmullRomCurve3(path.map(v=>V(...v)))
   const phase=r()*TA
   for(let i=0;i<amount;i++){
    const u=r(),c=line.getPointAt(u),k=.51+.28*sin(u*17+phase)+.21*sin(u*39-phase)
    const w=width*(.54+1.53*r()**2+.35*k)
    c.x+=normal()*w;c.y+=normal()*w;c.z+=normal()*w*2.8
    const level=energy*(.24+.86*k)*(.47+.85*r())
    groupAt(c,w*(.38+r()),level,Math.floor(3+14*r()**2))
   }
 }
 // Distant and nearby associations continue in every direction.
 for(let i=0;i<16500;i++){
   p.push(r()*23-11.5,r()*14-7,r()*15-10.2)
   seed.push(r(),r(),r(),.19+.66*r()**3)
 }
 for(let i=0;i<95;i++){
   const x=r()*17-8.5,y=r()*11-5.5,z=r()*9-6.5
   const a=TA*r(),d=.52+1.5*r()
   const path=[]
   for(let j=-2;j<=2;j++)path.push([x+cos(a)*j*d+normal()*.55,y+sin(a)*j*d+normal()*.36,z+normal()*.78])
   strand(path,.11+.22*r(),76,.25+.85*r()**2)
 }
 strand([[-5,-.8,-1.6],[-3.3,.69,-.8],[-2.6,.85,.07],[-1.3,.88,.53],[0,.92,.24],[1.45,.16,-.29],[3,-.33,.05],[4.7,-.95,1]],.19,280,.54)
 strand([[-2.87,.29,.1],[-2.96,.64,.05],[-2.65,.89,.14],[-1.95,.94,.32],[-1.14,.91,.14],[-.04,.92,.05],[.9,.61,-.15],[1.56,.22,-.39],[2.31,.02,-.49]],.089,355,1.07)
 strand([[-2.98,.52,.12],[-2.7,.13,.31],[-1.89,-.23,.19],[-.91,-.55,0],[.07,-.72,.43],[1.16,-.64,.6],[2.25,-.28,.25],[2.93,-.13,-.18]],.086,334,1.07)
 strand([[-3.19,.47,.11],[-2.04,.42,.32],[-1.33,.18,.56],[-.47,-.27,.03],[1.08,-.43,-.34],[2.64,-.15,.05]],.21,231,.72)
 strand([[-1.12,-.17,.42],[-.7,-.42,.59],[-.17,-1.08,.35],[.29,-1.42,.14],[.74,-1.5,-.14]],.078,131,1.06)
 strand([[-.87,-.44,.42],[-.65,-.94,.29],[-.29,-1.34,.22],[.5,-1.53,-.61],[1.6,-1.68,-1.1]],.126,82,.66)
 strand([[1.57,-.06,-.4],[2.33,-.12,-.25],[2.74,.47,.11],[2.82,1.01,.28]],.092,95,.93)
 strand([[2.26,-.17,-.38],[2.8,-.31,-.19],[3.19,-.58,.1],[3.57,-.69,.15]],.081,104,1.01)
 strand([[2.76,.9,.22],[2.95,.14,.22],[3.27,-.5,.1],[3.95,-.89,.3],[4.7,-1.91,.01]],.13,104,.54)
 // Fine secondary branches cross the broader filaments at oblique angles.
 strand([[-3.5,.63,-.36],[-2.86,.62,.16],[-2.44,.48,.19],[-1.99,.25,.41],[-1.03,-.05,.54],[-.2,.02,.12],[1.18,.03,-.21]],.06,159,.73)
 strand([[-2.78,.84,.11],[-2.95,.53,.1],[-2.73,.17,.31],[-2.06,-.21,.19],[-1.1,-.51,0],[-.69,-.57,.13]],.044,197,1.0)
 strand([[-2.45,.97,.14],[-1.66,.93,.19],[-.9,.9,.14],[.14,.89,.05],[.9,.56,-.15],[1.56,.18,-.39],[2.25,.01,-.35]],.046,238,.94)
 strand([[-.86,-.23,.51],[-.47,-.63,.48],[-.06,-1.14,.36],[.64,-1.5,-.14]],.048,122,1.27)
 strand([[.57,-.7,.31],[1.26,-.62,.41],[1.9,-.4,.26],[2.45,-.24,-.11],[3.03,-.43,-.22],[3.51,-.66,.18]],.057,146,.94)
 strand([[2.24,-.09,-.38],[2.53,.06,-.12],[2.73,.46,.09],[2.82,.95,.23],[2.93,.26,.27],[3.35,-.42,.14]],.052,121,1.19)
 const drift=`
 uniform float pulse;
 float song(vec3 p){return exp(-sq((p.x+3.42-pulse*1.83)*2.2));}
 vec3 move(vec3 p){
    p.y+=.047*sin(.42*t-p.x*.82+p.z)+.16*sin(.57*t-p.x)*curve(1.23,3.32,p.x);
    p.xy=spin(.133)*p.xy;
    return p;
 }`
 points(g,{position:[cloud,3],attr:[haze,3]},drift+`
 attribute vec3 attr;varying vec3 hue;
 void main(){
   vec4 p=modelViewMatrix*vec4(move(position),1.);gl_Position=projectionMatrix*p;
   float f=curve(1.,4.,-p.z)*curve(12.,26.,age);
   hue=mix(vec3(.37,.59,1.),vec3(.91,.67,.58),attr.z)*attr.y*f*(.012+.012*song(position));
   float lens=clamp(projectionMatrix[1][1]*.456,.44,1.);
   gl_PointSize=clamp(sizePx.y*attr.x*4.6*lens/max(.1,-p.z),1.,208.);
 }`,pointFrag,{pulse})
 points(g,{position:[p,3],attr:[seed,4]},drift+`
 attribute vec4 attr;varying vec3 hue;varying vec2 shape;
 void main(){
   vec4 v=modelViewMatrix*vec4(move(position),1.);
   gl_Position=projectionMatrix*v;
   float d=-v.z;
   float nearFade=curve(.24,1.72,d)*curve(5.,18.,age);
   float size=pow(attr.x,6.);
   float power=attr.w*(.057+.36*attr.x+1.45*size);
   vec3 c=mix(vec3(.48,.66,.97),vec3(1.19,.87,.61),curve(.17,.88,attr.y));
   hue=c*power*nearFade*(1.+1.12*song(position))*curve(16.,5.,d);
   shape=vec2(attr.z*6.28,.28+.71*fract(18.*attr.y));
   float lens=clamp(projectionMatrix[1][1]*.456,.54,1.);
   gl_PointSize=clamp((2.47+10.8*size)*pixel*lens*sqrt(5./max(.24,d)),1.,24.);
 }`,`
 varying vec3 hue;varying vec2 shape;
 void main(){
   vec2 uv=spin(shape.x)*(gl_PointCoord-.5);
   float d=length(uv*vec2(1.,1./shape.y));
   gl_FragColor=vec4(hue*(.84*exp(-d*10.)+.37*exp(-d*d*36.)),1.);
 }`,{pulse})
 return knots
}

export function reunion(){
 const w=world(`
 void main(){
   vec3 d=ray();
   vec2 uv=.32*d.xy+.11*d.z;
   float m=fbm(uv+.084*fb(uv).xy);
   vec3 tint=mix(vec3(.049,.13,.245),vec3(.22,.112,.08),curve(-.57,.63,d.x));
   vec3 c=vec3(.004,.008,.019)+stars(d)*.88+tint*pow(m,2.61)*(.31+.21*sin(8.*d.y+4.*d.x));
   gl_FragColor=vec4(c,1.);
 }`)
 const eye=V(-1.89,.23,.32),pulse=U(-5)
 w.cam.near=.0002
 resolved(w.scene,eye,pulse,web(w.scene,pulse))
 w.frame=(a,t)=>{
   let [ld,yaw,tilt,roll]=track(a,[[0,-3.84,-.44,.68,-.53],[4,-2.62,-.24,.43,-.37],[8,-1.76,.09,.42,-.09],[13,-.81,.46,.24,.13],[18,.07,.67,.11,.17],[23,1.02,.52,-.05,.048],[28,1.62,.19,.03,.02],[34,1.73,-.046,.038,0],[38,1.76,-.145,.04,0],[41,1.44,-.21,.06,.04],[44,-1.03,.14,.09,-.21],[47,-3.55,.02,.39,-.72]])
   let k=S(15,30,a)*S(43.7,38,a)
   let focus=eye.clone().lerp(V(.06,-.07,0),k)
   yaw+=state.gesture.x;tilt+=state.gesture.y
   let dist=Math.exp(ld)*(1+k*(.045+.48*S(1.8,.46,state.a)+.18*S(.71,.4,state.a)))
   pulse.value=t-state.sonar
   let q=V(sin(yaw)*cos(tilt),sin(tilt),cos(yaw)*cos(tilt)).multiplyScalar(dist).add(focus)
   w.aim(...q.toArray(),...focus.toArray(),49,roll,.47)
 }
 return w
}
