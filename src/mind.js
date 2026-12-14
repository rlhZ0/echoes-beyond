import {T,world,shader,U,V,group,object,mix,ramp,S,bell,TA,pi,rng,cos,sin,halo,specks,track,points,pointFrag,state,add,data,packing,lit,alloy,light} from './lens.js'
function glyphs(){
 const ca=document.createElement('canvas');ca.width=ca.height=1536
 const ctx=ca.getContext('2d')
 const words='人类从一粒沙里读出星空在每一道深海的回声中认识自己云河大地山川风霜春秋日月花草树木天地玄黄宇宙洪荒问长夜明朝去何方海鲸歌落心光智慧学习语言思考探索无限远航记忆我们你好人工智能上下左右伸手相拥呼吸潮汐万物永恒梦见最初的火种想象力山高水长'
 ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='500 76px "Noto Serif SC",serif'
 for(let i=0;i<256;i++)ctx.fillText(words[i%words.length],i%16*96+48,Math.floor(i/16)*96+45)
 const m=new T.CanvasTexture(ca);m.wrapS=m.wrapT=T.RepeatWrapping
 return m
}
function faceMesh(){
 let p=[],tri=[]
 for(let line of window.faceOBJ.split('\n')){
  const [kind,...w]=line.trim().split(/\s+/)
  if(kind==='v')p.push(V(+w[0],+w[1],+w[2]))
  if(kind==='f')tri.push(w.map(n=>parseInt(n)-1))
 }
 for(let i=0;i<3;i++){
   const edges=new Map(),out=[],links=p.map(()=>new Set())
   function bisect(a,b){
    let key=a<b?a+'-'+b:b+'-'+a
    if(edges.has(key))return edges.get(key)
    const k=p.push(p[a].clone().lerp(p[b],.5))-1;edges.set(key,k);return k
   }
   for(let [a,b,c] of tri){
     const d=bisect(a,b),e=bisect(b,c),f=bisect(c,a)
     out.push([a,d,f],[d,b,e],[e,c,f],[d,e,f])
   }
   const adj=p.map(()=>new Set())
   for(let [a,b,c] of out)for(let [x,y] of [[a,b],[a,c],[b,c]]){adj[x].add(y);adj[y].add(x)}
   p=p.map((v,i)=>{
    const avg=V();adj[i].forEach(k=>avg.add(p[k]))
    return v.clone().lerp(avg.multiplyScalar(1/adj[i].size),.51)
   })
   tri=out
 }
 // Soften the brow and draw lids over the canonical eye surfaces.
 for(const v of p){
   let x=Math.abs(v.x),y=v.y,dx=x-3.14,dy=y-2.62
   let lid=S(2.05,.76,Math.hypot(dx,dy*1.41))
   v.z=mix(v.z,3.98-.24*dx-.159*dx*dx-.29*dy*dy,lid*.91)
   v.y+=.47*Math.exp(-((x-2.33)**2+(y+4.19)**2)*.56)
   v.z-=.58*S(4.5,7.3,v.z)
   v.x*=.96
 }
 let g=new T.BufferGeometry().setFromPoints(p);g.setIndex(tri.flat());g.computeVertexNormals()
 return g
}
export function mind(){
 const atlas=glyphs(),w=world(`
 void main(){
   vec3 d=ray();
   vec2 p=d.xy+d.z*vec2(.23,.02);
   float c=fbm(p*.264+t*.002);
   float stream=fbm(p*vec2(.094,.33)+c*.176-t*.003);
   vec3 fog=mix(vec3(.017,.043,.094),vec3(.031,.37,.49),stream);
   fog+=mix(vec3(.061,.26,.29),vec3(.73,.33,.119),curve(.19,-.56,p.x))*pow(c,.82)*curve(.72,-.48,d.y);
   fog+=vec3(.38,.82,.86)*exp(-abs(.42*d.x+.33*d.z+d.y+.29+.37*stream)*8.)*pow(c,1.6);
   gl_FragColor=vec4(fog*.68+stars(d)*.64,1.);
 }`)
 const g=w.scene,head=group(g),r=rng(5521)
 const mesh=faceMesh(),G=U(atlas)
 const face=object(head,mesh,shader(`
 varying vec3 N,P,D;
 void main(){
   N=normalMatrix*normal;P=position;
   vec4 p=modelViewMatrix*vec4(position,1.);D=-p.xyz;
   gl_Position=projectionMatrix*p;
 }`,`
 varying vec3 N,P,D;
 uniform sampler2D atlas;
 void main(){
   vec3 n=normalize(N);
   float f=sat(abs(dot(n,normalize(D))));
   float h=dot(n,normalize(vec3(-.84,.56,.39)));
   float rim=pow(1.-f,2.1);
   float x=abs(P.x);
   vec2 q=vec2(x-3.01,P.y-2.58);
   vec3 corr=fb(vec2(.031,.102)*P.xy+t*.004);
   float shell=curve(-1.18,4.42,P.z+1.91*corr.r-1.);
   float dust=curve(.24,.77,corr.r)*curve(.34,.76,corr.g);
   float awake=curve(1.,9.,age+.27*P.y+1.18*corr.r)*curve(26.,22.,age-.19*P.y);
   float mixin=curve(.0,.84,shell*awake);
   vec3 dark=vec3(.079,.234,.299),pearl=vec3(1.1,.91,.62);
   vec3 c=mix(dark,pearl,curve(-.42,.94,h)*.88+.05);
   c+=vec3(.27,.162,.07)*exp(-.48*x*x-.14*sq(P.y+.81))*(1.-sat(h));
   c+=vec3(.38,.5,.51)*rim+.045*corr.rgb;
   c+=vec3(.22,.126,.06)*dust;
   float blush=exp(-.4*sq(x-3.)-.71*sq(P.y-.75));
   c+=vec3(.18,.034,.011)*blush;
   float lip=exp(-sq((P.y+4.23-.46*sq(x/2.23))/.31))*curve(2.46,1.25,x);
   c=mix(c,vec3(.72,.288,.166),.68*lip);
   float y=q.y-.204*sq(q.x)-.085*q.x+.176;
   float lid=curve(1.53,.88,abs(q.x));
   c=mix(c,vec3(.083,.17,.199),.95*lid*exp(-sq(y/.058)));
   c+=vec3(1.27,.63,.12)*lid*(.84*exp(-sq((y-.062)/.03))+.12*exp(-sq(y/.26)));
   float arch=exp(-sq((q.y-1.38+.26*sq(q.x-.13))/.13));
   c=mix(c,vec3(.186,.303,.294),.52*arch*curve(1.78,.61,abs(q.x)));
   vec2 uv=vec2(P.x+.16*P.z,P.y)*3.4;
   float rune=texture2D(atlas,(fract(uv)+floor(16.*vec2(hash(floor(uv)),hash(floor(uv)+35.))))/16.).a;
   c+=rune*vec3(.63,.85,.95)*(.06+.36*curve(2.5,6.,x));
   float grain=hash(floor(P.xy*57.));
   float d=curve(.07,.99,mixin+.32*grain);
   if(awake*shell<grain*.31)discard;
   gl_FragColor=vec4(c,mixin*(.69+.31*d));
 }`,{atlas:G},{transparent:true,depthWrite:false}))
 // Resolve the closest surface before blending the pearl layer, including
 // the same procedural discard during formation, even at grazing angles.
 const depth=new T.ShaderMaterial({
   vertexShader:face.material.vertexShader,fragmentShader:face.material.fragmentShader,
   uniforms:face.material.uniforms,transparent:true,colorWrite:false,depthWrite:true
 })
 object(head,mesh,depth).renderOrder=1
 face.renderOrder=2
 // A star at each vertex follows the underlying expression as it assembles.
 const attr=mesh.attributes.position,coords=[],noise=[]
 for(let i=0;i<attr.count;i++){
   coords.push(attr.getX(i),attr.getY(i),attr.getZ(i));noise.push(r(),r(),r())
 }
 points(head,{position:[coords,3],seed:[noise,3]},`
 attribute vec3 seed;varying vec3 hue;
 void main(){
   vec3 p=position;
   float h=curve(1.,8.8,age+p.y*.25-seed.z)*curve(26.,22.,age-p.y*.19);
   float dissolve=1.-h*curve(-2.3,2.4,p.z+seed.y);
   vec3 d=seed-.5;
   d.xy=spin(t*.16+d.z*.3)*d.xy;
   p+=dissolve*(vec3(14.,14.,17.)*d+vec3(1.,1.,-3.));
   vec4 v=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*v;
   hue=mix(vec3(.48,1.,1.16),vec3(1.52,.81,.19),seed.y)*(.08+pow(seed.z,2.)*.9)*(.55+.45*sin(t*1.61+seed.y*19.))*(.084+.88*dissolve);
   gl_PointSize=clamp(pixel*(1.9+3.8*seed.z)*24./max(1.,-v.z),1.,9.);
 }`,pointFrag).renderOrder=3
 // Filaments stream from the open contour into the wake of the mind.
 const lines=[],inks=[]
 for(let i=0;i<492;i++){
   let a=r()*TA,phi=r()*TA,z=r(),h=sin(a),side=cos(a),bright=.07+.88*r()**5
   for(let j=0;j<=96;j++){
     let u=j/96
     let x=7.4*side*(1+u*3.4)+u*3.7*sin(phi+u*7),y=10.08*h*(1+.29*u)+u*5.2*sin(u*6+phi*.29)
     let args=[x,y-.33-.68*u,-.41+z*2.21-u*43.]
     for(let k=0;k<(j===0||j===96?1:2);k++){lines.push(...args);inks.push(bright,phi,u)}
   }
 }
 const threads=new T.LineSegments(data({position:[lines,3],tint:[inks,3]}),shader(`
 attribute vec3 tint; varying vec3 hue;
 void main(){
   vec3 p=position;
   float u=tint.z;
   p.y+=sin(t*.54+.13*p.x-11.*u)*(.63+u);
   p.xy=spin(.49*u+.11*sin(.33*t+5.*u)+tint.y*.023)*p.xy;
   float flow=pow(sat(cos(t*1.7+u*25.+tint.y*.43)),14.);
   hue=mix(vec3(.13,.75,.89),vec3(1.6,.84,.27),curve(.24,.71,tint.x))*tint.x*(.63+1.81*flow)*curve(.0,.134,u)*curve(1.,.47,u);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,`varying vec3 hue;void main(){gl_FragColor=vec4(hue,1.);}`,{},add))
 head.add(threads)
 const p=[],info=[]
 for(let i=0;i<4500;i++){
   let a=r()*TA,b=8.97+21*r()**2
   p.push(b*cos(a),b*sin(a),r()*39-24)
   info.push(Math.floor(r()*256),r(),r())
 }
 points(head,{position:[p,3],info:[info,3]},`
 attribute vec3 info;varying vec2 uv0;varying vec3 tint;
 void main(){
   vec3 p=position;
   p.xy=spin(.057*t+info.z*.15*sin(t*.67+.36*p.z))*p.xy;
   vec4 c=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*c;
   float d=-c.z;
   gl_PointSize=clamp(pixel*(95.+info.y*386.)/max(.31,d),1.,109.);
   tint=mix(vec3(.31,.78,.89),vec3(1.,.77,.48),info.y)*curve(4.,12.,d)*(.13+.68*pow(info.z,2.));
   uv0=vec2(mod(info.x,16.),floor(info.x/16.));
 }`,`varying vec2 uv0;varying vec3 tint;uniform sampler2D atlas;
 void main(){float k=texture2D(atlas,(uv0+vec2(gl_PointCoord.x,1.-gl_PointCoord.y))/16.).a;gl_FragColor=vec4(tint*k,1.);}
 `,{atlas:G})
 const motes=specks(g,2200,46,[1,.82,.54],1.18)
 w.frame=(a,t)=>{
   const path=track(a,[[0,34,4,43,0,.4,1,50,-.21],[5,29,2,23,0,.3,2,50,.17],[10,24,1.48,13,1,.4,2,50,.046],[15,17,4.4,20,1,.47,2,51,-.055],[20,7.62,2,27.34,0,.14,2,49,-.02],[23,5.2,2,24.1,0,1,2,50,.06],[26,6.1,2,7,3,2.4,4,51,.24]])
   head.rotation.x=-.09-.106*S(6,17,a)+.04*sin(t*.44)
   head.rotation.z=.052*sin(.28*t)
   w.aim(...path,.41)
   motes.position.copy(w.cam.position)
 }
 w.dispose=()=>atlas.dispose()
 return w
}

