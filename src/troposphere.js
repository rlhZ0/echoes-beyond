import {T,shader,planeVS,object,renderer,state,U,rng,V} from './lens.js'
// A slab of cumulus above the towers. Integrate extinction along view rays,
// then sample toward the sun to shade the overlapping volumes.
function air(){
 const n=96,buf=new Uint8Array(n**3),random=rng(8190)
 for(let i=0;i<buf.length;i++)buf[i]=Math.floor(random()*256)
 const t=new T.Data3DTexture(buf,n,n,n)
 t.format=T.RedFormat;t.type=T.UnsignedByteType;t.minFilter=t.magFilter=T.LinearFilter
 t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true
 return t
}
export function atmosphere(w,sun){
 const volume=air()
 const m=new T.Matrix3(),p=V(),alpha=U(.5),time=U(0)
 const effect=shader(planeVS,`
 varying vec2 v;uniform highp sampler3D vapor;
 uniform mat3 viewBasis;uniform float scaleHF,offset;uniform vec3 origin,sun;
 float n(vec3 p){return texture(vapor,p).r;}
 float field(vec3 p){
   float alt=(p.y-241.)/91.;
   vec3 q=(p-vec3(1.33,.0,.96)*t)*.000213;
   float cover=.69*n(q*.41)+.31*n(q*.27+.193);
   float density=1.11*cover-.19-.56*abs(alt);
   if(density<-.37)return .0;
   vec3 z=vec3(q.x-.48*q.z,q.y,q.z+.48*q.x);
   float billow=.49*n(z)+.27*n(q*2.24)+.13*n(z*5.32)+.074*n(q*11.59)+.036*n(z*24.4);
   return sat((density+billow-.697)*2.9)*curve(151.,189.,p.y)*curve(337.,298.,p.y);
 }
 void main(){
  vec3 dir=normalize(viewBasis*vec3((v-.5)*vec2(aspect,1.)*scaleHF,-1.));
  float b0=(151.-origin.y)/dir.y;
  float b1=(338.-origin.y)/dir.y;
  float lo=max(.0,min(b0,b1)),hi=min(2400.,max(b0,b1));
  float skyFade=curve(190.,392.,origin.y);
  float phase=sat(dot(dir,sun));
  vec3 L=normalize(sun+vec3(.0,.31,.0));
  float dstep=clamp((hi-lo)/48.,.02,32.);
  float jitter=hash(gl_FragCoord.xy);
  float reach=lo+jitter*dstep;
  float trans=1.;
  float edge=curve(.0,3.12,offset);
  vec3 col=vec3(0.);
  for(int i=0;i<52;i++){
    if(trans<.009||reach>=hi)break;
    vec3 pt=origin+reach*dir;
    float rho=field(pt);
    if(rho>.008){
     float a=1.-exp(-rho*dstep*.107);
     float block=field(pt+L*9.)+.59*field(pt+L*24.)+.31*field(pt+L*55.);
     float lum=exp(-3.01*block);
     vec3 scatter=mix(vec3(.097,.149,.234),vec3(.37,.43,.54),curve(151.,327.,pt.y));
     scatter*=.68+.31*exp(-rho*1.52);
     vec3 daylight=mix(vec3(.74,.73,.68),vec3(1.46,.87,.42),phase*phase);
     vec3 c=scatter+daylight*(.073+.79*lum)+vec3(1.51,.853,.52)*pow(phase,15.)*(.28+lum);
     float sh=length((pt.xz-vec2(0.,-91.))*.014);
     c+=vec3(1.24,.61,.24)*exp(-sh*2.71)*(.44+sin(t*.66+.5)*.33);
     c=mix(c,vec3(.618,.666,.756)+vec3(.53,.147,.041)*phase,1.-exp(-.00165*reach));
     col+=trans*a*c;trans*=1.-a;
    }
    reach+=dstep;
  }
  float beyond=curve(168.,379.,origin.y);
  float distant=curve(310.,936.,hi);
  float gate=beyond*curve(.06,-.25,dir.y);
  vec3 background=mix(vec3(.068,.168,.316),vec3(.42,.56,.68),curve(.36,-.082,dir.y));
  background+=vec3(.962,.52,.21)*pow(phase,7.);
  float fill=max(skyFade,max(gate,beyond*distant));
  background=mix(background,vec3(.013,.046,.098),skyFade*curve(-.044,.14,dir.y));
  background+=vec3(.38,.54,.71)*exp(-abs(dir.y+.116)*12.)*skyFade;
  col+=background*trans*fill;
  trans*=1.-fill;
  col*=1.-.14*curve(295.,700.,origin.y);
  gl_FragColor=vec4(col*edge,(1.-trans)*edge);
 }`,{vapor:U(volume),viewBasis:U(m),scaleHF:alpha,origin:U(p),sun,offset:time})
 const sc=new T.Scene(),cam=new T.Camera()
 object(sc,new T.PlaneGeometry(2,2),effect).frustumCulled=false
 const buffer=new T.WebGLRenderTarget(2,2,{depthBuffer:false,type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType})
 const plane=object(w.scene,new T.PlaneGeometry(2,2),shader(planeVS,`
  varying vec2 v;uniform sampler2D air;void main(){
   vec4 c=texture2D(air,v);
   gl_FragColor=c;
  }`,{air:U(buffer.texture)},{transparent:true,depthWrite:false,depthTest:false,premultipliedAlpha:true}))
 plane.frustumCulled=false;plane.renderOrder=2800
 const prior=w.prepare,clean=w.dispose
 w.prepare=()=>{
   plane.visible=false
   if(state.time<141)prior()
   if(state.time<136||state.time>=147)return
   plane.visible=true
   const h=Math.max(96,Math.round(Math.min(state.height*.68,796)))
   buffer.setSize(Math.round(h*state.a),h)
   m.setFromMatrix4(w.cam.matrixWorld);p.copy(w.cam.position)
   time.value=state.time-136
   alpha.value=2*Math.tan(w.cam.fov*Math.PI/360)
   renderer.setRenderTarget(buffer);renderer.render(sc,cam)
 }
 w.dispose=()=>{clean();effect.dispose();buffer.dispose();volume.dispose();sc.children[0].geometry.dispose()}
}

