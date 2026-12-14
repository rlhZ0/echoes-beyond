import {patina} from './metal.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export {T,RoundedBoxGeometry,mergeGeometries}
export const pi=Math.PI,TA=pi*2,cos=Math.cos,sin=Math.sin,V=(...a)=>new T.Vector3(...a),V2=(...a)=>new T.Vector2(...a)
export const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x)),ramp=(a,b,x)=>clamp((x-a)/(b-a)),ease=x=>x*x*(3-2*x),S=(a,b,x)=>ease(ramp(a,b,x)),bell=(a,b,c,d,x)=>S(a,b,x)*S(d,c,x),U=value=>({value})
export const rng=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
export function track(t,keys){
 let i=0
 while(i<keys.length-2&&keys[i+1][0]<t)i++
 const a=keys[i],b=keys[i+1],u=ramp(a[0],b[0],t),z=u*u
 return a.slice(1).map((x,k)=>{
  let j=k+1,l=keys[Math.max(i-1,0)],r=keys[Math.min(i+2,keys.length-1)]
  let dx=(b[j]-l[j])/(b[0]-l[0])*(b[0]-a[0]),dy=(r[j]-x)/(r[0]-a[0])*(b[0]-a[0])
  return x+(b[j]-x)*z*(3-2*u)+dx*u*(1-u)*(1-u)-dy*z*(1-u)
 })
}
export const canvas=document.getElementById('world')
export const renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance',antialias:false,stencil:false})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
const gen=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),envmap=gen.fromScene(room,.024).texture
room.dispose();gen.dispose()
export const textures={},library={}
export const state={rhythm:[],beats:[],wave:-99,waveNote:3,home:null,globe:1.93,latitude:.49,signed:0,dawn:.53,hearth:0,visit:'',offset:0,gesture:V2(),zoom:0,sonar:-6,ink:null,message:null,time:0,t:0,branch:0,charge:0,look:V2(),aim:V2(),a:1,portrait:false,width:0,height:0,quality:1,slow:matchMedia('(prefers-reduced-motion: reduce)').matches,energy:0}
const common={moment:U(0),t:U(0),aspect:U(1),pixel:U(1),sizePx:U(V2()),look:U(state.look),signal:U(0),choice:U(0),accent:U(0)}
for(let name of ['day','night','sky','dust','cloud'])common[name]=U(null)
let hull
const maps=['sky','dust','day','night','cloud','bund','sunrise','sundown',
 'steelColor','steelNormal','steelARM','stoneColor','stoneNormal','stoneARM']
const models=['Estuary','Kepler','Humpback','Relay','Indexer','Promenade','Meridian','Conch','Astrolabe','Pavilion','Pelagos']
const total=maps.length+models.length+2 // mask and score
let received=0
function progress(){
 document.querySelector('#loader span').textContent='正在接收深空信号　'+(++received)+' / '+total
}
export async function loadAsset(file,type='arrayBuffer'){
 for(let attempt=0;attempt<3;attempt++){
   try{
     const response=await fetch('./assets/'+file)
     if(!response.ok)throw new Error(file+' '+response.status)
     const data=await response[type]()
     progress()
     return data
   }catch(e){
     if(attempt===2)throw e
     await new Promise(resolve=>setTimeout(resolve,600*(attempt+1)))
   }
 }
}
export async function assets(){
 const loader=new T.TextureLoader()
 async function texture(k){
   const url=URL.createObjectURL(await loadAsset(k+'.jpg','blob'))
   let m
   try{m=await loader.loadAsync(url)}finally{URL.revokeObjectURL(url)}
   m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=k==='dust'?1:4
   if(!common[k])common[k]=U(m)
   textures[k]=m;common[k].value=m;renderer.initTexture(m)
 }
 async function model(k){
   const data=await loadAsset(k+'.glb')
   const scene=(await new GLTFLoader().parseAsync(data,'')).scene
   if(k==='Pelagos')hull=scene
   else library[k]=scene
 }
 await Promise.all([...maps.map(texture),...models.map(model),
   loadAsset('mask.obj','text').then(obj=>{window.faceOBJ=obj})])
 hull.traverse(c=>{
   if(c.isMesh){
     const m=c.material
     const n=parseInt(m.name.at(-1))
     if(n===6||n===7){c.material=lit(n===6?[.29,2.,2.6]:[2.1,1.54,.72])}
     else{m.side=T.DoubleSide;m.envMapIntensity=.44;finish(m)}
   }
 })
}
export function craft(parent,lighting=1){
 const pivot=group(parent),m=hull.clone(true)
 m.traverse(o=>{if(o.isMesh){o.geometry=o.geometry.clone();o.material=o.material.clone();if(o.material.isMeshStandardMaterial){patina(o.material,2.86,true);o.castShadow=true;o.receiveShadow=true}}})
 pivot.add(m)
 const sails=m.children.filter(s=>s.name!=='Keel')
 const flare=halo(pivot,0,0,2.64,4.7,[.36,.75,1.18],lighting)
 const powerJet=U(lighting)
 const material=shader(`
 varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
 varying vec2 q;uniform float power;
 void main(){
   vec2 uv=vec2(abs(q.x-.5)*2.,q.y);
   float spatter=fb(vec2(uv.x*.29,uv.y*.75-t*.84)).b;
   float r=uv.x*(1.39+uv.y*2.)+.073*spatter;
   float k=exp(-r*r*6.)*curve(1.,.0,uv.y)*(.74+.32*spatter);
   vec3 c=mix(vec3(.086,.39,.83),vec3(.67,1.42,1.74),exp(-uv.y*14.));
   gl_FragColor=vec4(c*k*power*pow(1.-uv.y,2.1),1.);
 }`,{power:powerJet},{...add,side:T.DoubleSide})
 for(let i=0;i<3;i++){
  const a=TA*i/3+pi/2
  for(let j=0;j<3;j++){
   const h=group(pivot,.324*cos(a),.324*sin(a),2.63);h.rotation.z=j*pi/3
   object(h,new T.PlaneGeometry(1.03,5.35),material,0,0,2.675).rotation.x=pi/2
  }
 }
 pivot.fold=(angle,power)=>{
  for(let s of sails){s.rotation.z=(s.name.includes('Port')?-1:1)*(s.name.includes('vane')?-1:1)*angle}
  flare.value=power;powerJet.value=power
 }
 return pivot
}
export const gl=`
 uniform float t,moment,age,aspect,pixel,signal,choice,accent;
 uniform vec2 sizePx,look;
 uniform sampler2D day,night,sky,dust,cloud;
 const float PI=3.141592653589793;
 mat2 spin(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
 float sat(float a){return clamp(a,0.,1.);}
 float sq(float a){return a*a;}
 float ramp(float a,float b,float x){return sat((x-a)/(b-a));}
 float curve(float a,float b,float x){float k=ramp(a,b,x);return k*k*(3.-2.*k);}
 float hash(vec2 x){vec3 p=fract(vec3(x.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 vec3 fb(vec2 p){return texture2D(dust,p).rgb;}
 float fbm(vec2 p){return dot(fb(p),vec3(.61,.28,.11));}
 vec3 stars(vec3 d){
   vec2 uv=vec2(atan(d.z,d.x)*.159155,.5+asin(clamp(d.y,-1.,1.))*.31831);
   return pow(texture2D(sky,uv).rgb,vec3(1.29))*vec3(.95,.97,1.18);
 }
 vec3 sunflare(vec2 uv,vec3 col,float k){
   float r=length(uv);
   return col*k*(.026/(r+.003)+.55*exp(-9.*r)+.86*exp(-abs(uv.y)*390.-abs(uv.x)*3.)+.28*exp(-abs(uv.x)*510.-abs(uv.y)*23.));
 }
`
export const add={transparent:true,depthWrite:false,blending:T.AdditiveBlending}
export const planeVS=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`
export function shader(vs,fs,uniforms={},opts={}){
 return new T.ShaderMaterial({vertexShader:gl+vs,fragmentShader:gl+fs,uniforms:{...common,age:U(0),...uniforms},...opts})
}
export function group(g,x=0,y=0,z=0){let h=new T.Group();g.add(h);h.position.set(x,y,z);return h}
export function object(g,geo,mat,x=0,y=0,z=0){
 const o=new T.Mesh(geo,mat);g.add(o);o.position.set(x,y,z);return o
}
export function data(attrs){
 const geo=new T.BufferGeometry()
 for(let [k,[a,n]] of Object.entries(attrs))geo.setAttribute(k,new T.Float32BufferAttribute(a,n))
 return geo
}
export function points(g,attrs,vs,fs,un={},opts=add){
 let p=new T.Points(data(attrs),shader(vs,fs,un,opts));p.frustumCulled=false;g.add(p);return p
}
export const pointFrag=`varying vec3 hue;void main(){
 vec2 xy=gl_PointCoord-.5;float r=dot(xy,xy);
 gl_FragColor=vec4(hue*(exp(-r*26.)+.14*exp(-r*10.)),1.);}`
export function packing(g,geo,mat,num,fn){
 let o=new T.InstancedMesh(geo,mat,num),dummy=new T.Object3D()
 for(let i=0;i<num;i++){
  dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.position.set(0,0,0);fn(dummy,i,o)
  dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix)
 }
 o.frustumCulled=false;g.add(o);return o
}
export function finish(m){
 m.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <colorspace_fragment>','gl_FragColor.rgb=pow(max(vec3(.0),gl_FragColor.rgb),vec3(.49));')
 return m
}
export const alloy=(color,roughness=.34,metalness=.89,envMapIntensity=.35,more={})=>finish(new T.MeshStandardMaterial({color,roughness,metalness,envMapIntensity,...more}))
export const lit=c=>new T.MeshBasicMaterial({color:new T.Color(...c)})
export function light(g,col,p,x,y,z,dist=0){
 let l=dist?new T.PointLight(col,p,dist):new T.DirectionalLight(col,p)
 l.position.set(x,y,z);g.add(l);return l
}
export function halo(g,x,y,z,size,c,i=1,through=false){
 const strength=U(i)
 let o=object(g,new T.PlaneGeometry(size,size),shader(`
 varying vec2 q;
 void main(){q=uv-.5;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
 p.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}`,`
 varying vec2 q;uniform vec3 col;uniform float strength;
 void main(){
 float r=length(q);
 gl_FragColor=vec4(col*strength*(.088*exp(-r*8.)+.41*exp(-r*30.)+1.46*exp(-r*126.)+1.14*exp(-r*340.)+.17*exp(-abs(q.y)*470.-abs(q.x)*8.))*(1.-smoothstep(.35,.5,r)),1.);}`,{col:U(V(...c)),strength},{...add,depthTest:!through}),x,y,z)
 o.frustumCulled=false;o.renderOrder=4;strength.tint=o.material.uniforms.col.value;return strength
}
export function specks(g,n=2500,range=15,c=[.74,.84,1],sz=1,speed=0){
 const rand=rng(400),pos=[],p=[]
 for(let i=0;i<n;i++){pos.push((rand()-.5)*range,(rand()-.5)*range,(rand()-.5)*range);p.push(rand(),rand(),rand())}
 return points(g,{position:[pos,3],param:[p,3]},`
 attribute vec3 param;varying vec3 hue;uniform float limit,velocity,sz;uniform vec3 shade;
 void main(){
  vec3 q=position;
  q.z=mod(q.z+limit*.5+velocity*t,limit)-limit*.5;
  q.xy+=vec2(sin(q.z+t*.49+param.y),cos(t*.61+q.x))*.086;
  vec4 p=modelViewMatrix*vec4(q,1.);
  gl_Position=projectionMatrix*p;
  float fade=curve(.0,limit*.08,-p.z)*curve(limit*.86,limit*.29,-p.z);
  float k=param.x*param.x;
  float b=clamp(.1*limit/max(.1,-p.z),.1,5.);
  hue=shade*(.12+.76*k)*(.57+.43*sin(t*1.19+param.y*136.))*fade/(1.+b*.43);
  gl_PointSize=clamp(pixel*sz*(1.8+3.*param.z)*(.63+b),1.,46.);
 }`,pointFrag,{shade:U(V(...c)),limit:U(range),velocity:U(speed),sz:U(sz)})
}
export function world(back,un={},far=1800){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.016,far)
 scene.environment=envmap
 const angle=U(1),basis=U(new T.Matrix3())
 const o=object(scene,new T.PlaneGeometry(2,2),shader(planeVS,`
 varying vec2 v;
 uniform float angle;
 uniform mat3 basis;
 vec3 ray(){return normalize(basis*vec3((v-.5)*vec2(aspect,1.)*angle,-1.));}
 `+back,{angle,basis,...un},{depthWrite:false,depthTest:false}))
 o.frustumCulled=false;o.renderOrder=-1000
 const aim=(x,y,z,h,k,l,fov=53,roll=0,influence=1)=>{
   cam.position.set(x,y,z)
   cam.lookAt(h,k,l)
   cam.rotateZ(roll)
   cam.rotateY(state.look.x*influence)
   cam.rotateX(state.look.y*influence)
   cam.aspect=state.a
   cam.fov=Math.min(106,Math.atan(Math.tan(fov*pi/360)*Math.exp(-state.zoom*.48)*clamp((1.49/state.a)**.68,1,2.32))*360/pi)
   cam.updateProjectionMatrix();cam.updateMatrixWorld()
   basis.value.setFromMatrix4(cam.matrixWorld);angle.value=2*Math.tan(cam.fov*pi/360)
 }
 return {scene,cam,aim,age:0}
}
export const starSky=`
 void main(){vec3 d=ray();gl_FragColor=vec4(vec3(.004,.009,.018)+stars(d)*.83,1.);}
`
export function release(w){
 const geos=new Set(),mats=new Set()
 w.scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)geos.add(o.geometry);if(o.material)mats.add(o.material)})
 for(let g of geos)g.dispose()
 for(let m of mats){m.map?.dispose();m.dispose()}
 w.scene.traverse(o=>o.shadow?.dispose())
 w.dispose?.()
}
export function connect(w){
 w.uniforms=[]
 w.scene.traverse(o=>{if(o.material?.uniforms?.age)w.uniforms.push(o.material.uniforms.age)})
}
export function shoot(w,a,target){
 common.t.value=state.t;common.moment.value=state.time;common.signal.value=state.charge;common.choice.value=state.branch;common.accent.value=state.energy
 for(let u of w.uniforms)u.value=a
 w.frame(a,state.t)
 w.prepare?.()
 renderer.setRenderTarget(target);renderer.render(w.scene,w.cam)
}
export function resizeCommon(w,h){
 common.pixel.value=h/900;common.aspect.value=state.a;common.sizePx.value.set(w,h)
 renderer.setSize(w,h,false)
}

