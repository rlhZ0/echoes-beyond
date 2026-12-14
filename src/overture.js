import {T,world,shader,U,V,object,TA,pi,rng,cos,sin,halo,specks,points,pointFrag,state,add,data} from './lens.js'
export function overture(){
 const w=world(`
  void main(){
    vec3 d=ray();
    vec2 p=d.xy;
    vec2 uv=vec2(p.x+.7*p.y,p.y-.6*p.x);
    vec3 a=fb(uv*.23+vec2(.053,.002*t));
    vec3 b=fb(uv*.37+a.rg*.24);
    float light=pow(sat(.49*a.g+.57*b.g),3.);
    vec3 c=mix(vec3(.007,.013,.022),vec3(.067,.146,.19),light);
    c+=stars(d)*.38;
    vec2 q=(v-.5)*vec2(aspect,1.);
    c+=vec3(.447,.175,.058)*light*(curve(.1,.83,length(q))+.12);
    c+=vec3(.114,.046,.012)*exp(-abs(q.y-.39*q.x+.17)*13.);
    float sharp=exp(-5.*length(q-vec2(.61,.17)));
    float beams=fb(vec2(atan(p.x-.51,p.y-.16)*.09,.47+.003*t)).g;
    c+=vec3(.92,.46,.13)*sharp*beams*beams;
    c*=.39+.67*curve(.06,.52,length(q));
    gl_FragColor=vec4(c,1.);
  }`)
 const g=w.scene
 function band(nodes,width,cycles,strength){
   const path=new T.CatmullRomCurve3(nodes.map(v=>V(...v)))
   const geo=new T.PlaneGeometry(1,1,442,12),p=geo.attributes.position,uv=geo.attributes.uv
   const top=new T.Vector3(0,0,1)
   for(let i=0;i<p.count;i++){
    let u=uv.getX(i),v=uv.getY(i)-.5,q=path.getPoint(u),tan=path.getTangent(u)
    let n=V().crossVectors(top,tan).normalize().applyAxisAngle(tan,.76*sin(u*8.4+strength*13.3)+u*cycles*TA)
    q.addScaledVector(n,width*v)
    p.setXYZ(i,q.x,q.y,q.z)
   }
   geo.computeVertexNormals()
   const obj=object(g,geo,shader(`
    varying vec2 coord;varying vec3 Q,N;uniform float power;
    void main(){
     coord=uv;N=normal;
     Q=position;
     Q.y+=.14*sin(.32*t+Q.x*.45+4.*power);
     Q.z+=.38*sin(.3*t+Q.x*.67-power);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(Q,1.);
    }`,`
    varying vec2 coord;varying vec3 Q,N;uniform float power,count;
    void main(){
      vec2 s=coord*vec2(count,8.);
      s.x-=.74*t;
      vec2 cell=fract(s)-.5;float r=length(cell);
      vec2 index=floor(s);
      float j=hash(index);
      float guide=step(.32,abs(coord.y-.5));
      float punch=mix(step(.51,j)*.308,.119,guide);
      float d=r-punch;
      float rim=abs(coord.y-.5);
      if(d<.0&&rim<.428)discard;
      vec3 v=normalize(cameraPosition-Q),L=normalize(vec3(6.,2.,3.)-Q);
      vec3 n=normalize(N);
      float hard=pow(abs(dot(n,normalize(L+v))),31.);
      float face=pow(1.-abs(dot(n,v)),2.);
      float b=.043+.219*abs(dot(n,L))+.76*hard+.7*face;
      float fiber=fb(vec2(s.x*.081,s.y*.046)).b;
      float grain=hash(gl_FragCoord.xy);
      float line=curve(.487,.496,rim)+curve(.004,.0,abs(.435-rim));
      line+=step(.53,j)*exp(-abs(d)*37.);
      line+=step(.449,rim)*step(.967,fract(s.x*2.));
      float glint=exp(-abs(abs(Q.x)-5.61+sin(Q.y*.79+t*.41))*2.);
      vec3 c=vec3(1.26,.663,.24)*b*(.31+.48*fiber+.21*grain);
      c+=vec3(.84,.51,.25)*(.21+.61*b)*line;
      c+=vec3(1.09,.66,.33)*glint*(line+b);
      c+=vec3(.116,.194,.226)*face;
      c*=power*(.23+.74*curve(.9,4.3,length(Q.xy)));
      gl_FragColor=vec4(c,1.);
    }`,{power:U(strength),count:U(Math.floor(path.getLength()/width*8))},{side:T.DoubleSide}))
   obj.frustumCulled=false
 }
 band([[-11,-5,1.8],[-7,-2.23,3],[-3,-3.32,1.4],[2,-3.47,.34],[5,-1.13,.3],[5.84,1.21,.4],[8.2,4.6,1.3],[14,7,.44]],1.29,.69,1.)
 band([[-11,2,1.95],[-7,1.08,1],[-5.69,1.64,1.63],[-4.86,3.34,1.87],[-2.19,5.24,1.39],[3,8,-3]],1.44,1.36,.68)
 band([[-18,-5,-5],[-9,-.68,-6],[-6.4,4.81,-7],[.91,5.89,-4],[7.1,4.3,-6],[11.1,.48,-7],[12,-7,-4]],.72,.46,.44)
 band([[-11,-4,-7],[-6,-3.14,-6],[-3,-3.92,-2],[3.1,-4.23,5],[9,-1.14,4],[13,1.81,2]],.46,1.39,.56)
 specks(g,11300,28,[1.57,.832,.313],1.21,.28)
 halo(g,5.55,1.58,.36,12,[1.,.59,.24],2.71,true)
 halo(g,-5.79,1.77,1.79,7,[1.,.57,.28],1.86,true)
 w.frame=(a,t)=>{
   const k=state.portrait?.67:1
   w.aim(.19*sin(t*.137),.17*cos(t*.181),10,.1,.06,0,state.portrait?36:49,.024*sin(t*.144),0)
 }
 return w
}
