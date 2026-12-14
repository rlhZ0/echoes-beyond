import {T,world,shader,U,V,group,object,mix,ramp,S,bell,TA,pi,rng,cos,sin,halo,specks,track,points,pointFrag,state,add,data,packing,lit,alloy,light,craft} from './lens.js'

// A deflected star field and three visible images of a thin accretion disc.
// Coordinates in the image plane use the apparent shadow as one unit.
export const deepSky=`
vec4 gas(vec2 p,float n,float image){
 float r=max(.31,length(p));
 float a=atan(p.y,p.x);
 float vel=.61/(.33+pow(r,1.31));
 vec2 q=spin(-.9*log(r)+t*vel)*p;
 float wake=fb(q*.051).r-.5;
 float x=r+.115*wake+.015*fb(q*.36).b;
 vec2 s=vec2(x,cos(a-t*vel+1.8*r));
 vec3 small=fb(s*vec2(.79,.055));
 vec3 large=fb(s*vec2(.26,.024)+.33);
 float tide=small.b*.31+large.g*.34+small.r*.16+large.r*.19;
 float filament=fb(vec2(x*1.93+.035*small.g,.31+.021*cos(a-t*vel))).g;
 float k=tide+.21*filament;
 float strength=curve(1.02,1.53,r)*curve(9.2,2.,r);
 float doppler=1.-.68*p.x/r;
 float temp=(.83+1.79*pow(k,4.))*doppler*pow(1.44/r,1.04);
 temp*=.73+1.39*pow(filament,3.);
 vec3 c=mix(vec3(.47,.091,.029),vec3(1.59,.611,.174),curve(.2,1.5,temp));
 c=mix(c,vec3(1.83,1.84,1.72),curve(1.17,3.43,temp));
 c+=vec3(.82,1.23,1.69)*pow(sat(temp*.276),5.);
 float tr=strength*sat(.061+1.32*k);
 return vec4(c*temp*(.5+.48*image),tr);
}
vec3 passage(vec3 d){
 float travel=moment-208.;
 float ob=.105+.21*(1.-curve(4.,19.,travel))+.027*sin(t*.33);
 vec2 p=-d.xy/min(-.001,d.z);
 float radius=.00021+.012*curve(206.,212.,moment)+.208*curve(2.,17.38,travel)+1.55*pow(curve(19.8,23.5,travel),3.);
 p/=radius;
 float r=max(.0001,length(p));
 vec2 n=p/r;
 float theta=atan(radius*r)-curve(206.,212.,moment)*(.85/max(.16,r-1.)+.065/r);
 vec3 k=vec3(sin(theta)*n,-cos(theta));
 k.xy*=spin(.29);
 float advance=curve(195.,207.,moment);
 vec3 c=vec3(.002,.006,.016)+stars(k)*(.28+.79*advance);
 // One slowly expanding band of backlit dust runs through both shots.
 if(advance>0.){
   vec2 plane=spin(-.32)*k.xy/max(.18,-k.z);
   vec2 q=plane*vec2(.21,.75)*mix(1.,.48,curve(204.,218.,moment));
   vec3 plumes=fb(q+.37);
   vec3 haze=fb(q*2.67+plumes.rg*.26);
   float cloudiness=fbm(q*6.3+haze.xy*.08);
   float lane=plane.y+.22*(haze.r-.5)+.23*(plumes.g-.5);
   float light=.28+.79*haze.b+.69*cloudiness;
   float band=exp(-abs(lane)*4.9-abs(plane.x)*.91);
   float opaque=curve(.26,.76,haze.b+cloudiness*.29)*exp(-abs(lane+.032)*19.);
   vec3 center=vec3(.96,.51,.218)*exp(-length(plane*vec2(.71,1.6))*5.6);
   vec3 galaxy=(vec3(.058,.105,.214)*band+center*.52)*light;
   galaxy+=vec3(.082,.104,.199)*pow(plumes.b+haze.r*.28,3.)*.52;
   c+=advance*galaxy*(1.-.88*opaque);
   c+=advance*vec3(.126,.159,.204)*pow(fb(q*4.2).b,5.)*band;
 }
 if(moment<206.)return c;
 c*=curve(.991,1.015,r);
 if(r<11.){
  // Indirect images form arcs around the shadow on both sides.
  for(int j=0;j<2;j++){
   float signY=j==0?1.:-1.;
   float front=j==0?1.:.34;
   float fy=n.y*signY;
   float b=(r-1.)/(.043+max(fy,0.)*.19)/front;
   vec4 shell=gas(vec2(n.x,signY*n.y)*(.73+max(b,0.)),fy,.72);
   c=mix(c,shell.rgb,shell.a*curve(.0,.183,fy)*curve(.99,1.027,r)*(.56+.44*front));
  }
  float arc=exp(-abs(r-1.019)*58.);
  float line=exp(-abs(r-1.008)*265.);
  c+=vec3(2.4,1.51,.84)*(arc*.51+1.41*line)*(.95-.51*n.x);
  c+=vec3(.86,.23,.073)*.16*exp(-abs(r-1.)*4.);
  float x=p.x, y=(p.y+.246/(.96+abs(x*.6)))/ob;
  vec2 coords=vec2(x,y);
  vec4 ring=gas(coords,0.,1.);
  ring.a*=max(curve(.14,-.16,y),curve(1.1,2.67,abs(x)));
  c=mix(c,ring.rgb,ring.a);
  c+=vec3(1.,.37,.089)*exp(-abs(y)*.55)*exp(-abs(x+1.5)*.57)*.34;
  c+=vec3(.094,.37,.73)*.39*pow(1.-abs(n.x),4.)*curve(1.01,1.19,r)/r;
 }
 float wheel=r*radius;
 float pass=curve(20.,22.,travel);
 c+=mix(vec3(.31,.78,1.18),vec3(1.,.73,.34),curve(-.1,.2,choice))*pass*(.061+exp(-wheel*5.)*1.62);
 return c;
}`
export function portal(){
 const w=world(deepSky+`void main(){gl_FragColor=vec4(passage(ray()),1.);}`)
 const g=w.scene,ship=craft(g),rd=rng(711)
 light(g,0xffb064,4,-1,2,-2)
 light(g,0x629fd7,.76,-1,-1,1)
 const pos=[],attrs=[]
 for(let i=0;i<14800;i++){
   const h=rd()*TA,r=.9+23*rd(),x=r*cos(h),y=r*sin(h),z=rd()
   const tone=rd()
   for(let j=0;j<2;j++){pos.push(x,y,z);attrs.push(j,tone,r)}
 }
 let trails=new T.LineSegments(data({position:[pos,3],param:[attrs,3]}),shader(`
 attribute vec3 param;varying vec3 tint;
 void main(){
   float flight=curve(20.,22.,age);
   vec3 p=position;
   float a=fract(p.z+t*.14+age*.48);
   p.z=7.-a*94.-param.x*(.059+24.*flight*flight*(.37+param.y));
   p.xy*=spin(cos(param.z*4.33)*.35+t*.034+p.z*.0017);
   float lum=curve(.0,.14,a)*curve(.89,.54,a)*flight;
   tint=mix(vec3(.24,.56,1.57),vec3(1.62,.72,.28),pow(param.y,3.))*lum*(.1+pow(param.y,4.))*(1.-param.x);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,`varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}`,{},add))
 trails.frustumCulled=false;g.add(trails)
 const motes=specks(g,3800,51,[.69,.46,.28],1.4,2.)
 w.frame=(a,t)=>{
  const path=track(a,[[0,0,0,51,0],[3,0,0,51,0],[6,.018,.017,54,.076],[8,.058,.05,57,.18],[12,-.106,.074,56,.12],[16,-.06,-.035,48,-.26],[20,0,-.05,47,-.14],[23,0,0,68,-.83]])
  w.aim(0,0,9,path[0]*10,path[1]*10,-1,path[2],path[3]+.027*sin(t*.28)*S(3,8,a),.19)
  const [x,y,z,s]=track(a,[[0,3.45,-6.6,1,.24],[3,1.08,-2.31,0,.31],[5,.1,-1.52,-1,.36],[8,-1.09,-1.27,-.69,.28],[13,-2,-.48,-3,.23],[17,-1.5,-1.76,-9,.24],[20,0,-2.4,-16,.27],[23,.3,.45,-72,.12]])
  ship.position.set(x,y+.11*sin(t*1.1),z)
  ship.scale.setScalar(s);ship.rotation.set(.17-.23*sin(.53*t),.17*sin(.61*t),-path[3]+.25*sin(a*.52))
  ship.fold(.045+.7*bell(0,4,6,11,a),.43+.91*bell(1,5,6,11,a)+S(20,22,a))
 }
 return w
}

