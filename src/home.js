import {deepSky} from './gravity.js'
import {T,world,U,V,state,pi,mix,clamp,S,bell,track} from './lens.js'
// A spherical locator. The picking ray and the rendering ray use the same
// inverse camera transform, even after zooming in portrait mode.
let scene,rot=new T.Matrix3()
export function plant(x,y,middle){
 if(!scene)return
 const at=new T.Vector2(middle?0:x/innerWidth*2-1,middle?0:1-y/innerHeight*2)
 const cast=new T.Raycaster()
 cast.setFromCamera(at,scene.cam)
 let n=cast.ray.intersectSphere(new T.Sphere(V(),1),V())
 if(!n)return
 n.applyMatrix3(rot).normalize()
 const lon=Math.atan2(n.x,n.z)*180/pi,lat=Math.asin(n.y)*180/pi
 const angle=(v,a,b)=>Math.abs(v).toFixed(1)+'°'+(v<0?b:a)
 return state.home={n,lat,lon,when:state.t,text:angle(lat,'N','S')+'   '+angle(lon,'E','W')}
}
export function memory(){
 const turn=U(rot),beacon=U(V()),flash=U(-1),sun=U(V()),dist=U(1),lunar=U(V())
 const w=scene=world(deepSky+`
 uniform mat3 turn;
 uniform vec3 beacon,sun,lunar;
 uniform float dist,flash;
 vec2 coords(vec3 n){return vec2(.5+atan(n.x,n.z)*.15915494,.5+asin(clamp(n.y,-1.,1.))*.3183099);}
 float clouds(vec2 p){
   vec2 q=p+vec2(.000065*t,0.);
   float c=texture2D(cloud,q).r;
   vec3 pattern=fb(q*vec2(83.,41.));
   return curve(.114,.925,c*(.76+.34*pattern.g+.14*pattern.b));
 }
 // Distances across the planetary system use a compressed scale.
 // The fixed centres and receding eye preserve occlusion and parallax.
 vec3 planet(vec3 skyCol,vec3 ro,vec3 d,vec3 center,float radius,float type){
   vec3 m=(ro-center)/radius;
   float along=-dot(d,m);
   if(along<=0.)return skyCol;
   vec3 hit=m+along*d;
   float r=length(hit);
   if(r>2.39)return skyCol;
   vec3 c=skyCol;
   vec3 L=normalize(vec3(.69,.25,.43)-.046*center);
   float front=along-sqrt(max(.0,1.-r*r));
   if(r<1.){
     vec3 n=normalize(m+front*d);
     vec3 spinN=n;spinN.xy=spin(type>1.5?-.36:.18)*n.xy;
     vec2 uv=coords(spinN);uv.x+=t*.004;
     vec3 rock=fb(uv*1.17);
     vec3 fine=fb(uv*7.3+rock.rg*.067);
     float diffuse=sat(dot(n,L));
     float limb=1.-sat(dot(n,-d));
     vec3 albedo=vec3(.8,.76,.69)*(.42+.68*rock.g+.27*fine.r);
     if(type==.5){
       albedo=mix(vec3(.29,.086,.04),vec3(.96,.44,.194),sat(rock.r*1.27+fine.r*.46));
       albedo=mix(albedo,vec3(.94,.77,.6),curve(.91,.99,abs(spinN.y)+.081*fine.g));
     }else if(type>=1.){
       float y=spinN.y+.062*(rock.r-.4)+.044*(fine.g-.52);
       vec2 oval=(spinN.xy-vec2(.51,-.29))*vec2(5.,10.);
       float swirl=dot(oval,oval);
       float storm=exp(-swirl);
       vec3 sw=fb(uv*vec2(6.,2.)+fine.gr*.035);
       y+=.215*storm*(.35+oval.y)+.017*sw.g;
       float bands=fb(vec2(.27+.014*uv.x,y*.23)).r;
       float filaments=fb(vec2(uv.x*.031,y*.78)).g;
       float belt=.57+.094*cos(20.*y)+.062*sin(33.*y)+.29*(bands-.5)+.29*(filaments-.5)+.22*(fine.b-.5)+.13*(sw.b-.5)-.11*sq(y);
       albedo=mix(vec3(.36,.159,.079),vec3(1.16,1.03,.84),curve(.16,.83,belt));
       albedo+=vec3(.19,.17,.14)*exp(-sq((swirl-1.)*1.94));
       albedo=mix(albedo,vec3(.84,.295,.117)*(.87+.61*fine.g),sat(storm*1.39));
       if(type>1.5)albedo=mix(vec3(.78,.58,.31),vec3(1.07,.96,.83),belt);
     }
     c=albedo*(.026+pow(diffuse,.76)*.86);
     c+=vec3(.87,.66,.42)*(.11+.24*diffuse)*pow(limb,3.);
   }
   if(type>1.5){
     vec3 up=normalize(vec3(-.33,.89,-.32));
     float at=-dot(m,up)/dot(d,up);
     vec3 x=m+at*d;
     float R=length(x);
     if(at>0.&&(r>1.||at<front)&&R>1.18&&R<2.36){
       float shadow=dot(x,L)<0.?curve(.92,1.02,length(cross(x,L))):1.;
       float lane=fb(vec2(R*.91,.62)).b;
       float opacity=curve(1.18,1.56,R)*curve(2.36,2.28,R)*curve(.019,.045,abs(R-2.01));
       c=mix(c,vec3(.86,.76,.59)*(.48+.38*lane)*(.14+.86*shadow),opacity*(.64+.34*lane));
     }
   }
   return c;
 }
 void main(){
   vec3 d=ray(),ro=cameraPosition;
   float crossing=curve(200.,210.8,moment);
   ro.xy+=dist*vec2(-.36,.178)*crossing;
   float u=-dot(d,ro),gap=length(ro+u*d);
   vec3 axis=normalize(-ro);
   vec3 c=passage(d);
   float sd=length(d-sun);
   float blocked=curve(14.,8.,age)*curve(.95,1.05,length(ro-sun*dot(ro,sun)));
   c+=vec3(1.28,.76,.49)*blocked*(.19*exp(-sd*3.)+exp(-sd*14.)+3.1*exp(-sd*196.)+.037*exp(-abs(d.y-sun.y)*290.));
   // A companion moon crosses the foreground as the field widens.
   vec3 m=ro-lunar;
   float a=-dot(d,m),r=length(m+a*d);
   bool front=lunar.z>0.;
   if(a>0.&&r<.271){
     vec3 normal=normalize(m+(a-sqrt(.271*.271-r*r))*d);
     vec2 st=coords(normal);
     vec3 cr=fb(st*2.);
     vec3 p=fb(st*4.46+cr.gr*.09);
     float g=.33+.51*cr.r+.17*p.g+.2*p.b;
     c=vec3(.96,.92,.84)*g*(.07+.76*sat(dot(normal+.127*(p-.5),sun)));
   }
   vec3 viewN=normalize(ro+d*u+vec3(0.,.0,.00001));
   float lit=sat(dot(viewN,sun)*.6+.58);
   vec3 blue=mix(vec3(.043,.164,.56),vec3(.18,.62,1.4),lit);
   float twilight=pow(sat(dot(viewN,sun)),9.);
   vec3 air=blue+vec3(1.43,.36,.09)*twilight;
   if(gap<1.&&u>0.&&!(front&&a>0.&&r<.271)){
     vec3 n=ro+(u-sqrt(max(.0,1.-gap*gap)))*d;
     vec3 globe=turn*n;vec2 uv=coords(globe);
     float ca=clouds(uv);
     float shade=clouds(coords(turn*normalize(n+.006*sun)));
     float slope=clamp(.93+.47*(ca-shade),.45,1.2);
     float light=dot(n,sun);
     float rim=1.-sat(dot(n,-d));
     vec3 surface=texture2D(day,uv).rgb;
     float sea=curve(.013,.11,surface.b-surface.r);
     surface*=mix(vec3(.83,.82,.77),vec3(.52,.84,1.04),sea);
     float shine=pow(sat(dot(reflect(-sun,n),-d)),41.)*sea;
     vec3 base=surface*(1.-.53*shade)+vec3(1.24,.83,.51)*shine*.8;
     vec3 daySide=mix(base,vec3(1.,1.02,1.06)*slope,ca);
     daySide*=mix(vec3(.99,.59,.37),vec3(1.),curve(-.07,.28,light))*(.46+.53*sqrt(sat(light)));
     vec3 city=texture2D(night,uv).rgb;
     vec3 darkSide=vec3(.003,.011,.033)+vec3(.023,.044,.079)*(ca+surface.g)+vec3(1.79,1.29,.71)*city*(1.-.56*ca);
     c=mix(darkSide,daySide,curve(-.17,.116,light));
     c+=blue*(.011+.19*rim*rim+.52*pow(rim,8.))*(.44+.57*lit);
     float radius=distance(globe,beacon);
     float pulse=fract(flash*.49);
     float ring=exp(-abs(radius-.26*pulse)*162.)*(1.-pulse);
     if(dot(beacon,beacon)>.5)c+=vec3(2.29,1.21,.34)*(.41*ring+1.32*exp(-radius*37.)+3.*exp(-radius*132.));
   }
   float edge=abs(gap-1.);
   c+=air*(.52*exp(-edge*139.)+.113*exp(-edge*20.))*(.29+.83*lit);
   float g=length(d-axis);
   c+=vec3(.29,.58,.89)*curve(8.,18.,age)*curve(23.,20.,age)*(.14*exp(-g*33.)+2.18*exp(-g*419.)+.31*exp(-abs(d.y-axis.y)*1201.-g*28.));
   if(moment>196.){
     c=planet(c,ro,d,vec3(5.19,1.17,1.49),.54,.5);
     c=planet(c,ro,d,vec3(-26.,6.8,14.),6.12,1.);
     c=planet(c,ro,d,vec3(-36.,8.4,16.),.51,0.);
     c=planet(c,ro,d,vec3(-18.2,5.57,16.),.37,0.);
     c=planet(c,ro,d,vec3(-14.9,5.32,17.),.51,0.);
     c=planet(c,ro,d,vec3(67.,21.,42.),13.7,2.);
   }
   gl_FragColor=vec4(c,1.);
 }`,{turn,beacon,flash,sun,dist,lunar})
 const mx=new T.Matrix4(),my=new T.Matrix4()
 w.frame=(a,t)=>{
   const [pitch,along,z,target,roll]=track(a,[
    [0,.51,-.81,1.28,1.02,-.36],[2.9,.21,-.42,1.65,.65,-.186],[5.6,.043,-.063,2.73,.056,-.021],
    [7,0,0,3.13,0,0],[8,0,.021,3.24,.01,.009],[11,-.016,.31,6.15,-.14,.058],[15,-.09,.64,19,.39,.09],[19,-.28,.92,215,0,.021],[23,-.35,1.1,722,0,0]])
   // Exponential recession keeps the blue disc visible as long as possible.
   dist.value=a>7?3.13*Math.exp(.036*(a-7)**1.91):z
   mx.makeRotationX(-state.latitude-pitch);my.makeRotationY(state.globe+along)
   rot.setFromMatrix4(my.multiply(mx))
   if(state.home){beacon.value.copy(state.home.n);flash.value=Math.max(0,t-state.home.when)}
   else beacon.value.set(0,0,0)
   sun.value.set(.87,.38,mix(-.54,.29,S(0,7,a))).normalize()
   lunar.value.set(-2.62,-.91,3.34)
   w.aim(0,0,dist.value,-.036*target,target,0,51,roll,.19)
 }
 return w
}
