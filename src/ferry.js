import {T,pi,V,object,group,alloy,lit,halo,shader,add,mergeGeometries,RoundedBoxGeometry,sin} from './lens.js'

// The deck, rub rail, boot stripe and waterline follow the same stations.
// z runs aft from the stem. Batch the repeated fittings by finish.
function launch(){
 const navy=alloy(0x133246,.29,.26),red=alloy(0xbe492b,.43,.19),cream=alloy(0xf2dfb9,.38,.09)
 const brass=alloy(0xd09b55,.25,.68),rubber=alloy(0x131921,.82,0),teak=alloy(0x995431,.59,.08)
 const lamps=[lit([.72,.357,.13]),lit([1.34,.76,.29]),lit([.29,.143,.06]),lit([.068,.152,.173])]
 const paints=new Map(),model=new T.Group()
 function part(m,geo,x=0,y=0,z=0){
  if(!paints.has(m))paints.set(m,[])
  const shape=geo.index?geo.toNonIndexed():geo
  shape.translate(x,y,z);shape.deleteAttribute('uv')
  paints.get(m).push(shape)
 }
 const box=(m,x,y,z,w,h,d,r=0)=>part(m,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),x,y,z)
 const tube=(m,rad,...points)=>part(m,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),Math.max(2,points.length*3),rad,7,false))
 const pole=(m,x,y,z,h,r)=>part(m,new T.CylinderGeometry(r,r,h,10),x,y+h/2,z)
 const stations=[[-3.12,.009,.18],[-2.82,.35,.124],[-2.44,.565,.077],[-1.83,.711,.019],[-1.33,.749,0],[1.39,.748,0],[2.17,.714,.008],[2.55,.623,.033],[2.73,.419,.052]]
 const perimeter=[...stations.map(([z,x,y])=>[x,y,z]),...stations.map(([z,x,y])=>[-x,y,z]).reverse()]
 function course(m,y0,y1,w0,w1,floor=false){
  const pos=[]
  function trim(i,y,width){
   const [x,r,z]=perimeter[i%perimeter.length]
   return [x*width,y+r,z*(.61+.39*width)]
  }
  for(let i=0;i<perimeter.length;i++){
   const a=trim(i,y0,w0),b=trim(i+1,y0,w0),c=trim(i+1,y1,w1),d=trim(i,y1,w1)
   pos.push(...a,...d,...b,...d,...c,...b)
   if(floor)pos.push(0,y1,0,...c,...d)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.computeVertexNormals()
  part(m,geo)
 }
 course(red,-.59,-.19,.58,.86)
 course(navy,-.19,.172,.86,1)
 course(cream,.172,.203,1,1.01)
 course(navy,.203,.282,1.01,1)
 course(rubber,.282,.338,1.025,1.025)
 course(teak,.336,.365,1.01,1,true)
 box(cream,0,.676,.13,1.126,.633,3.93,.076)
 box(navy,0,.71,.13,1.151,.432,3.942,.063)
 for(const s of [-1,1]){
  // Frames, transoms, brass sill and curtains of varying brightness.
  for(let i=0;i<10;i++){
    const z=-1.563+.377*i
    box(lamps[[2,1,0,0,2,1,1,0,2,0][i]],s*.579,.717,z,.013,.31,.305,.006)
    box(brass,s*.589,.816,z,.016,.012,.31)
    if(i%3)box(teak,s*.59,.704,z+.113,.017,.301,.043)
  }
  box(brass,s*.579,.521,.13,.021,.029,3.86)
  box(navy,s*.531,.419,.13,.07,.036,3.93)
  const rail=stations.map(([z,x,y])=>[s*x*.974,.602+y,z*.992])
  for(const [x,y,z] of rail)pole(cream,x,y-.248,z,.25,.012)
  for(const z of [-.92,-.38,.19,.76])pole(cream,s*.721,.36,z,.244,.011)
  for(const dh of [0,-.114])tube(dh?cream:brass,dh?.008:.014,...rail.map(([x,y,z])=>[x,y+dh,z]))
  for(const z of [-1.69,-.87,.89,1.78]){
   tube(rubber,.008,[s*.73,.592,z-.083],[s*.79,.315,z],[s*.767,.59,z+.083])
   part(rubber,new T.CylinderGeometry(.055,.062,.28,10),s*.773,.172,z)
   for(const y of [.061,.269])pole(cream,s*.773,y,z,.022,.062)
  }
  for(let j=-1;j<=1;j++){
   box(lamps[j===0?1:0],j*.323,.711,.13+s*1.977,.266,.302,.019,.008)
   box(brass,j*.323,.82,.13+s*1.992,.288,.012,.021)
  }
  if(s>0)for(const y of [.489,.613])tube(y>.5?brass:cream,.013,[-.406,y+.041,2.7],[0,y+.041,2.7],[.406,y+.041,2.7])
  const x=s*.334
  part(red,new T.TorusGeometry(.105,.025,9,32),x,.634,2.727)
  for(let j=0;j<4;j++)part(cream,new T.TorusGeometry(.105,.026,8,4,.35).rotateZ(j*pi/2+.26),x,.634,2.727)
  for(const z of [-2.37,2.42]){
   pole(navy,x,.371,z,.071,.037)
   box(brass,x,.439,z,.16,.022,.065)
  }
 }
 box(navy,0,1.008,.14,1.364,.079,4.29,.037)
 box(cream,0,1.059,.14,1.331,.042,4.25,.02)
 box(cream,0,1.257,-1.07,.976,.351,1.18,.051)
 box(navy,0,1.296,-1.07,1.004,.262,1.21,.043)
 for(const s of [-1,1]){
  for(let i=-1;i<=1;i++){
   box(lamps[i?3:2],i*.299,1.3,-1.07+s*.611,.247,.19,.019,.008)
   box(lamps[i===1?2:3],s*.507,1.3,-1.07+i*.36,.018,.19,.309,.008)
  }
  box(cream,s*.451,1.462,-1.07,.057,.054,1.16)
  for(let z of [.12,.71,1.3,1.89])pole(brass,s*.585,1.069,z,.21,.009)
  tube(cream,.013,[s*.585,1.283,-.24],[s*.585,1.283,1.86],[s*.424,1.283,2.11],[0,1.283,2.11])
  for(let z of [.54,1.34]){
   if(s>0)part(cream,new T.CylinderGeometry(.127,.127,.94,16).rotateZ(pi/2),0,1.231,z)
   part(navy,new T.CylinderGeometry(.137,.137,.046,16).rotateZ(pi/2),s*.28,1.231,z)
  }
  tube(brass,.006,[s*.46,1.49,-1.41],[0,1.979,-.96],[s*.51,1.28,.5])
 }
 box(navy,0,1.475,-1.075,1.153,.054,1.397,.026)
 box(cream,0,1.516,-1.075,1.13,.031,1.362,.015)
 pole(cream,0,1.53,-.96,.652,.023)
 box(cream,0,1.96,-.96,.54,.025,.031)
 pole(brass,.32,1.524,-.73,.389,.008)
 pole(navy,0,1.083,-.11,.462,.124)
 pole(red,0,1.367,-.11,.098,.13)
 pole(rubber,0,1.517,-.11,.041,.142)
 for(const [finish,parts] of paints)object(model,mergeGeometries(parts),finish)
 return model
}

export function waterBuses(g){
 const model=launch(),hulls=[]
 const foam=shader(`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
 varying vec2 st;
 void main(){
  float z=1.-st.y,x=abs(st.x-.5);
  vec3 chop=fb(vec2(st.x*2.,st.y*6.+t*.49));
  float wake=x-.086-.31*z+.04*(chop.r-.45);
  float surge=exp(-abs(wake)*53.)+.72*exp(-x*21.)*curve(.12,.25,z);
  float a=surge*curve(.0,.15,z)*sq(st.y)*(.16+chop.b*chop.r*2.3);
  gl_FragColor=vec4(vec3(.62,.76,.84)*a,1.);
 }`,{},{...add,side:T.DoubleSide})
 for(let i=0;i<6;i++){
   const side=i%2?1:-1
   const boat=model.clone();g.add(boat)
   boat.position.x=side*(4.41+i*.333)
   boat.rotation.y=side<0?pi:0
   for(const s of [-1,1]){
    const c=s<0?[1.27,.107,.034]:[.1,.87,.47]
    object(boat,new T.SphereGeometry(.032,9,7),lit(c),s*.559,1.536,-1.38)
    halo(boat,s*.562,1.552,-1.38,1.21,c,1)
    halo(boat,s*.54,.95,2.132,.86,[1,.43,.167],.85)
   }
   halo(boat,0,2.185,-.96,1.42,[1.1,.99,.86],1.39)
   object(boat,new T.PlaneGeometry(8,14),foam,0,-.206,5.43).rotation.x=-pi/2
   hulls.push(boat)
 }
 return (time,t)=>hulls.forEach((boat,i)=>{
   boat.position.z=((i%2?-1:1)*time*1.37+i*61.137+200000)%244-165
   boat.position.y=.252+.019*sin(t*1.7+i)
   boat.rotation.z=.026*sin(t*1.32+2*i)
   boat.rotation.x=.006*sin(t*1.57+i)
 })
}
