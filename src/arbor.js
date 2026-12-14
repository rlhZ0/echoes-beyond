import {T,world,shader,U,V,group,object,mix,ramp,S,bell,TA,pi,rng,cos,sin,halo,specks,light,packing,lit,alloy,track,points,pointFrag,state,add,data} from './lens.js'
export function arbor(){
 const w=world(`
 void main(){
 vec3 v=ray();vec2 q=v.xy*.43+v.z*.23+t*.003;
 vec3 n=fb(q+fb(q*.7).rg*.32);
 vec3 c=vec3(.009,.013,.025)+vec3(.086,.21,.33)*pow(dot(n,vec3(.47,.45,.2)),3.);
 c+=vec3(.48,.175,.058)*pow(sat(dot(v,normalize(vec3(.47,.42,-1.)))),14.);
 gl_FragColor=vec4(c,1.);
 }`)
 const g=w.scene,seed=rng(132)
 const segments=[],info=[],vertices=[],hues=[]
 function random(){return V(seed()-.5,seed()-.5,seed()-.5).normalize()}
 function edge(a,b,da,db,k,col){
   segments.push(...a.toArray(),...b.toArray())
   info.push(da,k,col,db,k,col)
 }
 function tendril(p,v,r,d,depth,c){
   const count=depth===4?26:10
   let prev=p.clone(),dir=v.clone()
   for(let i=0;i<count;i++){
    dir.addScaledVector(random(),.34).normalize()
    let next=prev.clone().addScaledVector(dir,r*(.78+.55*seed()))
    edge(prev,next,d,d+r,depth,c)
    if(seed()<.44){
     vertices.push(...next.toArray());hues.push(d,seed(),c)
    }
    if(depth>0&&i>0&&i%4===0)tendril(next,dir.clone().addScaledVector(random(),1.74).normalize(),r*.7,d,depth-1,c)
    prev=next;d+=r
   }
 }
 const cores=[]
 for(let i=0;i<69;i++){
   const big=i===0,center=big?V():V((seed()-.5)*38,(seed()-.5)*21,(seed()-.21)*45)
   if(!big&&Math.hypot(center.x,center.y)<2.3)center.x+=5
   let s=big?1:.23+seed()*.53,c=big?1:seed(),count=big?58:13
   const core=object(g,new T.IcosahedronGeometry(.7*s,5),shader(`
   varying vec3 n,pos;void main(){
    n=normalMatrix*normal;vec3 p=position;pos=p;
    p*=1.+.04*sin(p.y*17.+t*2.)*cos(p.x*15.+p.z*8.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,`
   varying vec3 n,pos;uniform float warm;
   void main(){
    float k=pow(1.-abs(normalize(n).z),2.);
    vec3 f=fb(pos.xy*1.32+pos.z*.21+t*.01);
    float filaments=pow(f.b,3.);
    vec3 a=mix(vec3(.092,.46,.87),vec3(1.,.39,.09),warm);
    gl_FragColor=vec4((k+filaments*.46+pow(f.r,5.)*1.52)*a*(.48+signal*2.4)+vec3(.051,.037,.027),1.);
   }`,{warm:U(c)}),...center.toArray())
   const h=halo(g,...center.toArray(),s*16,c>.65?[1,.4,.11]:[.14,.53,1],1,true)
   cores.push({h,core,s})
   for(let j=0;j<count;j++){
    let dir=random()
    tendril(center.clone().addScaledVector(dir,.57*s),dir,s*(big?.253:.272),0,big?4:2,c)
   }
 }
 const mat=shader(`
 attribute vec3 attrs;varying vec3 col;
 void main(){
  vec3 p=position;
  p.xy+=.093*sin(t*.71+p.yx*.64+p.z*.36);
  vec4 v=modelViewMatrix*vec4(p,1.);
  float dist=attrs.x;
  float run=pow(.5+.5*cos(dist*1.68-t*3.9+attrs.z*10.),18.);
  float pulse=exp(-abs(length(p)-max(0.,age-27.)*6.)*1.65);
  vec3 tint=mix(vec3(.1,.52,.83),vec3(1.,.38,.099),attrs.z);
  float draw=curve(26.6,27.,age)*curve(27.2,27.,age);
  float gather=pow(sat(.5+.5*cos(length(p)*2.21+t*6.83)),6.);
  float pulseLight=draw*signal*signal*gather;
  tint=mix(tint,accent<0.?vec3(.23,.81,1.6):vec3(1.42,.69,.26),sat(abs(accent)*1.71));
  col=tint*(1.+1.42*abs(accent))*(.14+.09*attrs.y+run*.94+pulse*1.84+signal*.19+1.23*pulseLight)*curve(48.,2.,-v.z);
  gl_Position=projectionMatrix*v;
 }`,`varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}`,{},add)
 const lines=new T.LineSegments(data({position:[segments,3],attrs:[info,3]}),mat);lines.frustumCulled=false;g.add(lines)
 points(g,{position:[vertices,3],attrs:[hues,3]},`
 attribute vec3 attrs;varying vec3 hue;
 void main(){
  vec3 p=position;p.xy+=.093*sin(t*.71+p.yx*.64+p.z*.36);
  vec4 v=modelViewMatrix*vec4(p,1.);
  float run=pow(.5+.5*cos(attrs.x*1.68-t*3.9+attrs.z*10.),11.);
  float pulse=exp(-abs(length(p)-max(0.,age-27.)*6.)*1.65);
  hue=mix(vec3(.1,.65,1.),vec3(1.,.6,.18),attrs.z)*(.16+attrs.y*.43+run+pulse*2.)*curve(40.,.8,-v.z);
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(pixel*(.7+attrs.y*1.4+run*2.)*18./max(.1,-v.z),1.,37.);
 }`,pointFrag)
 const motes=specks(g,6300,17,[.56,.82,1],.89)
 w.frame=(a,t)=>{
   let path=track(a,[[0,-3,3,35,-5,2,18,68,-1.11],[5,2.1,-1.75,25,1.1,.4,13,56,-.28],[10,1.7,1.7,11,0,0,0,51,.42],[15,-5,2.4,3,0,0,0,51,.28],[21,-3,-.5,-7,0,0,0,57,-.22],[27,1.7,.33,-5,0,0,0,51,.07],[29,1.06,.12,-4.1,0,0,0,64,0],[32,0,0,-.75,0,0,0,62,-.38],[33,0,0,-.22,0,0,0,48,-.48]])
   path[0]+=.146*sin(t*.52);path[1]+=.11*sin(t*.66)
   path[6]-=state.charge*6.3*bell(26,27,27,28,a)
   w.aim(...path,.32)
   for(let {h,core,s} of cores){
     core.rotation.y=t*.23;core.scale.setScalar(1+Math.abs(state.energy)*.32)
     h.value=(s===1?1.45+state.charge*1.76:.94)*(.84+.17*sin(core.position.x*2+t*2.5))
   }
   motes.position.copy(w.cam.position)
 }
 return w
}

