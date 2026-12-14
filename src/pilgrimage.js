import {line,lead,belt,shipScale} from './corridor.js'
import {patina,shade} from './metal.js'
import {library,textures} from './lens.js'
import {T,world,shader,U,V,group,object,mix,ramp,S,bell,TA,pi,rng,cos,sin,halo,specks,track,points,pointFrag,state,add,data,packing,lit,alloy,light,craft} from './lens.js'
const solar=`
 uniform vec3 sun;
 vec3 flare(vec3 rayDir,vec3 color,float visibility){
  vec3 d=rayDir-sun;
  float r=length(d);
  float v=abs(dot(d,basis[1]));
  return color*(1.36*exp(-r*6.)+.22*exp(-r*1.1)+1.2*exp(-v*536.-r*3.)+4.*exp(-r*39.)+3.91*curve(.019,.017,r))*visibility;
 }
`
function hardware(g){
 const h=group(g)
 for(let o of [...library.Kepler.children,...library.Promenade.children]){
  let name=o.material.name
  let m=name==='Glow'?lit([2.9,1.066,.216]):name==='Cold'?lit([.37,1.17,1.49]):patina(o.material.clone(),1.47,true)
  const mesh=packing(h,o.geometry.clone(),m,24,(p,i)=>p.rotation.z=i*TA/24)
  mesh.receiveShadow=mesh.castShadow=m.isMeshStandardMaterial
 }
 const rim=patina(alloy(0x1c3148,.29,.65),3.96,true)
 const wings=shader(`
   varying vec2 uv0;varying vec3 pos;
   void main(){uv0=uv;pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}
 `,`
   varying vec2 uv0;varying vec3 pos;
   void main(){
     vec2 xy=fract(uv0*vec2(12.,24.));
     float copper=max(step(.93,xy.y),step(.96,xy.x));
     vec3 c=vec3(.026,.053,.098)+vec3(.089,.173,.218)*fb(uv0*.81).g;
     c+=vec3(.28,.18,.087)*copper;
     c+=vec3(.22,.29,.42)*pow(sat(dot(normalize(cameraPosition-pos),normalize(vec3(.11,.73,.74)))),9.);
     gl_FragColor=vec4(c,1.);
   }
 `)
 for(let i=0;i<24;i++){
   let th=(i+.5)*TA/24
   const spoke=group(h);spoke.rotation.z=th
   if(i%3===0)halo(spoke,9.26,0,1.12,8,[1,.39,.17],1.21)
   if(i%2===0)halo(spoke,8,0,-4.36,4,[.24,.54,1],1.02)
   if(i%6===0){
    const sail=object(spoke,new T.BoxGeometry(17,.2,.27),rim,25.35,0,0);sail.castShadow=true
    for(let j=0;j<9;j++){
     const p=group(spoke,18+j*1.79);p.rotation.x=.66
     for(let s of [-1,1]){
      const a=object(p,new T.BoxGeometry(1.72,4.24,.046),wings,0,s*2.39,0)
      a.castShadow=a.receiveShadow=true
      object(p,new T.BoxGeometry(.022,4.21,.064),lit([.37,.63,1]),.85,s*2.39,0)
     }
    }
   }
 }
 return h
}
function fleet(g){
 const far=rng(491),boats=[]
 // Convoys cross the clear lane at the center of the station. The nearer
 // couriers move in the same direction as the craft carrying the letter.
 const routes=Array.from({length:47},(_,i)=>{
   const phase=i%4*TA/4+.41+far()*.15
   return [phase,4.31+far()*2.01,far()*186,far()*.087+.048,far()*2.+3.11]
 })
 const matrix=new T.Object3D()
 for(let part of library.Meridian.children){
   const name=part.material.name
   const mat=name==='Cold'?lit([1.3,2.3,3.3]):name==='Glow'?lit([1.61,.79,.28]):patina(part.material.clone(),3.1,true)
   const geo=part.geometry.clone()
   const batch=new T.InstancedMesh(geo,mat,routes.length)
   batch.frustumCulled=false;batch.receiveShadow=true
   g.add(batch);boats.push(batch)
 }
 return t=>{
   for(let i=0;i<routes.length;i++){
    let [a,r,l,k,speed]=routes[i]
    let z=37-((t*speed+l)%186)
    a+=.0018*z+.07*sin(.14*t+i)
    r+=Math.max(0,-z-8)*.139
    matrix.position.set(cos(a)*r,sin(a)*r,z)
    matrix.rotation.set(.048*sin(t+i),-.045*cos(a),a+pi*.5)
    matrix.scale.setScalar(k);matrix.updateMatrix()
    for(let boat of boats)boat.setMatrixAt(i,matrix.matrix)
   }
   for(let boat of boats)boat.instanceMatrix.needsUpdate=true
 }
}
export function orbit(){
 const sun=U(V(.15,.07,-1).normalize())
 const w=world(solar+`
 void main(){
   vec3 d=ray();
   vec3 ctr=vec3(0.,-128.,-52.);
   float R=117.;
   vec3 b=cameraPosition-ctr;
   float x=dot(b,d),h=x*x-dot(b,b)+R*R;
   float vis=1.-curve(-31.,6.,h)*step(x,0.);
   float height=length(b+d*max(.0,-x))-R;
   vec3 col=stars(d)*.67+vec3(.004,.009,.021);
   vec3 air=vec3(.15,.57,1.46)+vec3(1.53,.46,.13)*pow(sat(dot(d,sun)),9.);
   if(h>.0&&x<.0){
     vec3 n=(b+d*(-x-sqrt(h)))/R;
     float l=dot(n,sun);
     float r=1.-sat(dot(n,-d));
     vec3 q=n;q.yz*=spin(1.19);q.xy*=spin(-.19);
     vec2 uv=vec2(atan(q.x,q.z)*.159155+.76+age*.0017,.5+asin(clamp(q.y,-.999,.999))*.31831);
     vec3 land=texture2D(day,uv).rgb;
     float clouds=texture2D(cloud,uv+vec2(.00018*t,.0)).r;
     vec3 city=texture2D(night,uv).rgb*vec3(1.9,1.19,.47);
     vec2 wv=uv*vec2(42.,21.);
     float noisy=fb(wv).r*.47+.29*fb(wv*2.1).r+.24*fb(wv*6.31).b;
     float relief=texture2D(cloud,uv+.0018*sun.xz).r;
     float shade=sat((clouds-relief)*2.24+.46);
     clouds=curve(.11,.88,clouds*(.61+.73*noisy));
     city*=.78+.44*noisy;
     float spec=pow(sat(dot(reflect(-sun,n),-d)),23.);
     vec3 bright=mix(land*vec3(.65,.86,1.41)+vec3(.95,.53,.24)*spec*.61,vec3(1.02,1.,1.06)*(.49+shade*.54+.24*noisy),clouds);
     bright*=vec3(1.,.71,.57)+vec3(.03,.29,.43)*smoothstep(-.1,.28,l);
     vec3 dark=vec3(.004,.014,.043)+city*(1.-clouds*.41)+vec3(.03,.06,.094)*(clouds+land.r);
     col=mix(dark,bright*(.55+.43*sat(l)),smoothstep(-.27,.28,l));
     col+=air*(.025+.25*pow(r,2.)+.51*pow(r,8.));
   }
   col+=air*(.58*exp(-abs(height)*1.41)+.135*exp(-abs(height)*.24));
   col+=flare(d,vec3(1.,.62,.29),vis);
   gl_FragColor=vec4(col,1.);
 }`,{sun})
 const g=w.scene,h=hardware(g),s=craft(g)
 g.environmentIntensity=.115
 const lum=shade(light(g,0xffd7ab,5.9,1,0,-4),g,17,3072)
 light(g,0x7cb2ef,.57,-2,-3,1)
 const dust=specks(g,3600,46,[.82,.91,1],1.18)
 const couriers=fleet(g)
 // an equatorial chain of service platforms
 const chain=group(g,0,-128,-52)
 const rim=alloy(0x636879,.42,.84,.28)
 object(chain,new T.TorusGeometry(124,.12,6,400),rim)
 object(chain,new T.TorusGeometry(124.2,.041,5,400),lit([.42,.86,1.23]))
 packing(chain,new T.BoxGeometry(),rim,800,(o,i)=>{
  let a=i*TA/800
  o.position.set(124*cos(a),124*sin(a),0);o.rotation.z=a;o.scale.set(i%9?.34:1.19,.336,i%9?.41:1.68)
 })
 chain.rotation.set(.31,-.53,.2)
 w.frame=(a,t)=>{
   couriers(t)
   const path=track(a,[[0,9,39,61,1,-24,-16,64,.42],[3,7,21,39,.54,-4,-2,55,.18],[5.42,12.6,4.8,11.88,8.15,.25,1.62,51,.03],[6.36,9.27,1.19,5.22,7.37,.11,-1.31,58,.16],[7.51,5.4,.82,9.66,.38,.13,6.65,54,.23],[9.44,1.13,-2.6,10.55,0,.1,6,62,-.08],[11.3,-5.91,-1.57,5.75,0,.13,4.58,56,-.16],[14,-3.16,.93,10,0,0,1.49,56,-.19],[17,.83,1.45,10,0,0,-4.52,64,.07],[20,1,.68,-3,0,1,-15,67,.29],[23,3.15,.63,-22,0,2,-49,62,.22],[27,.023,1.36,-65,0,3,-89,78,.31]])
   const inspect=bell(6.5,11.,11.,17,a)
   if(inspect>0){
    const theta=state.gesture.x*inspect,phi=state.gesture.y*inspect
    let dx=path[0]-path[3],dz=path[2]-path[5]
    path[0]=path[3]+dx*cos(theta)-dz*sin(theta)
    path[2]=path[5]+dx*sin(theta)+dz*cos(theta)
    path[1]+=phi*3.4
   }
   w.aim(...path,.46)
   const f=track(a,[[0,0,0,7],[7.6,0,.11,6.71],[12.36,0,.16,4.51],[15,0,0,1.61],[18,0,.35,-4.08],[21,0,.86,-18],[24,0,1.34,-43],[27,0,1.71,-88]])
   s.position.set(...f);s.scale.setScalar(.545)
   s.rotation.set(.036+.071*sin(t*.52),.06*sin(t*.35),.14*sin(t*.62))
   s.fold(.99*S(13,6.6,a),.24+S(11.61,15,a)*1.25)
   h.rotation.z=.031*t
   sun.value.set(mix(.68,.05,S(2,22,a)),mix(-.55,.18,S(1,20,a)),-1).normalize()
   lum.position.copy(sun.value).multiplyScalar(37)
   dust.position.copy(w.cam.position)
 }
 return w
}

export function Saturn(){
 const sun=U(V(.65,.12,-1).normalize())
 const w=world(solar+`
 float groove(float x){
   float v=fb(vec2(x*8.,.192)).g;
   float z=fb(vec2(x*2.,.49)).b;
   float opacity=.07+.83*pow(v,1.21)+.21*z+.071*cos(680.*x);
   opacity*=smoothstep(1.22,1.39,x)*curve(2.47,2.16,x);
   opacity*=1.-.98*curve(.056,.045,abs(x-1.95));
   opacity*=1.-.84*curve(.012,.009,abs(x-1.593));
   return opacity;
 }
 void main(){
  vec3 d=ray(),b=cameraPosition,center=vec3(0.,0.,0.);
  float R=36.;
  float dp=dot(b,d),disc=dp*dp+R*R-dot(b,b);
  float planet=dp<.0&&disc>.0?-dp-sqrt(disc):1e5;
  float depth=length(b+d*max(0.,-dp))-R;
  vec3 c=vec3(.006,.011,.029)+stars(d)*1.12;
  c+=vec3(.28,.18,.59)*pow(fbm(d.xz*.57+.17),3.41);
  vec3 rim=vec3(1.,.55,.26);
  if(planet<1e4){
    vec3 n=(b+d*planet)/R;
    vec2 coord=vec2(atan(n.z,n.x)*.15+t*.00076,n.y*1.21);
    vec3 dye=fb(coord*vec2(.6,.97));
    coord.y+=.015*(dye.g-.5)+.02*(fb(coord*2.).b-.5);
    float row=fb(coord*vec2(.16,1.48)).b+.77*fb(vec2(coord.y*.87,.71)).g;
    float l=dot(n,sun);
    c=mix(vec3(.36,.149,.083),vec3(1.13,.93,.61),curve(.43,1.31,row));
    float h=-n.y/sun.y;
    if(h>0.)c*=1.-sat(groove(length(n+h*sun)))*.83;
    c=c*pow(sat(l),.61)+vec3(.031,.046,.091)+vec3(.056,.059,.098)*row*.73;
    c+=rim*pow(1.-sat(-dot(n,d)),3.)*(.15+sat(l));
  }
  c+=rim*.21*exp(-abs(depth)*1.41);
  float plane=-b.y/d.y;
  if(plane>.0&&plane<planet){
    vec3 p=b+d*plane;
    float r=length(p)/R;
    float a=groove(r);
    float dark=length(p-sun*min(.0,dot(p,sun)));
    float shadow=curve(34.,38.,dark);
    vec3 rock=mix(vec3(.45,.28,.22),vec3(1.28,1.034,.714),a)*(.22+.96*shadow)*(.5+.54*sat(b.y));
    c=mix(c,rock,sat(a*1.23)*curve(.0,3.,plane)*(.31+.69*curve(2.,10.,abs(b.y))));
  }
  c+=flare(d,vec3(1.,.65,.36),planet>1e4?1.:0.);
  gl_FragColor=vec4(c,1.);
 }`,{sun})
 const g=w.scene,r=rng(1731)
 const rock=shader(`
 varying vec3 n,q,viewDir;varying float k;
 void main(){
  k=fract(instanceMatrix[3].x*.77);
  vec3 b=position,nn=normal;
  mat2 tw=spin((.067+.35*k)*t);
  b.xz*=tw;nn.xz*=tw;
  vec4 p=instanceMatrix*vec4(b,1.);
  n=normalize(mat3(instanceMatrix)*nn);q=position;
  viewDir=cameraPosition-p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
 }`,`
 uniform sampler2D stoneColor,stoneNormal,stoneARM;uniform vec3 sun;varying vec3 n,q,viewDir;varying float k;
 void main(){
   vec2 uv=q.xy+q.zy*.47+q.xz*.12+k;
   vec3 a=fb(uv*.55+k),f=fb(uv*1.6+.08*a.rg);
   vec3 terrain=texture2D(stoneColor,uv*.47).rgb;
   float occlusion=texture2D(stoneARM,uv*.47).r;
   float crag=curve(.16,.78,a.g*.63+f.b*.47)*occlusion;
   f+=.78*(texture2D(stoneNormal,uv*.47).xyz-vec3(.5,.5,1.));
   vec3 N=normalize(n+(f-.52)*.62+(a-.45)*.41);
   float l=sat(dot(sun,N));
   float rim=pow(1.-sat(abs(dot(normalize(n),normalize(viewDir)))),2.);
   float dusting=.24+crag*.76;
   float ice=pow(sat(dot(N,normalize(vec3(.37,.82,-.11)))),7.);
   vec3 c=vec3(.98,.72,.43)*(.108+1.78*l)*(.39+k*.51+a.b*.19)*dusting;
   c+=vec3(.026,.062,.131)*(.32+.85*a.r)*(.41+crag)+vec3(.17,.25,.33)*ice*dusting;
   c+=vec3(.39,.21,.078)*rim*(.11+.21*crag);
   c+=vec3(.87,.74,.6)*pow(f.b,6.)*(.06+.48*l);
   gl_FragColor=vec4(c*(.38+1.31*terrain.g),1.);
 }`,{sun})
 const bags=[[],[],[],[]]
 belt(r,(pass,...rock)=>bags[pass].push(rock))
 for(let pass=0;pass<4;pass++){
   const geo=new T.IcosahedronGeometry(1,[0,2,10,23][pass]),p=geo.attributes.position
   for(let i=0;i<p.count;i++){
    let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    let d=.84+.116*sin(x*4+y*4.1+pass)*cos(z*3.23+x*4.6)+.104*sin(z*3.87-y*2+x)
    for(let a=0;a<pass*2;a++){
     const f=5.21*1.58**a
     d+=.091*sin((y+z)*f+x*2.13)*cos((x-z*.25)*f+pass)*Math.pow(.64,a)
    }
    d=Math.min(d,1.12)
    p.setXYZ(i,d*x,d*y,d*z)
   }
   geo.computeVertexNormals()
   packing(g,geo,rock,bags[pass].length,(o,i)=>{
     const [x,y,z,h,a]=bags[pass][i]
     o.position.set(x,y,z);o.rotation.set(...a);o.scale.set(h,h*.78,h*1.18)
   })
 }
 const ship=craft(g),sparks=specks(g,4600,38,[1,.89,.42],1.19)
 light(g,0xffdfc6,5,1,1,-1);light(g,0x7e97cc,1.8,-2,1,1)
 w.frame=(a,t)=>{
   const center=V(...line(a)),forward=V(...line(a+lead))
   const target=forward.clone()
   const [fov,roll]=track(a,[[0,65,.6],[4.4,61,.39],[8,54,.07],[11,62,-.18],[14.8,67,.36],[17.35,60,-.27],[20,55,-.22],[23,51,.04]])
   const pull=1-S(1,9,a)
   target.x-=pull*4;target.z-=pull*7
   target.y+=1.29+.51*sin(a*.72)
   w.aim(...center.toArray(),...target.toArray(),fov,roll,.33)
   ship.position.copy(forward)
   ship.lookAt(V(...line(a+lead-.29)))
   ship.rotateZ(-roll*.78+.13*sin(a*.83));ship.scale.setScalar(shipScale)
   ship.fold(.19+.51*bell(6,9,15,19,a),1.04+.46*sin(a*2.2))
   sparks.position.copy(center)
   sun.value.set(-.95,.273,-.68).normalize()
 }
 return w
}

