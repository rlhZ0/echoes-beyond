import {T,textures,U,V} from './lens.js'

// Derive texture coordinates in object space so that panels retain their scale while folding.
export function patina(m,scale=1,space=false){
 const surface=m.name||''
 m.side=T.DoubleSide
 m.envMapIntensity=space?.056:.195
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{plateColor:U(textures.steelColor),plateN:U(textures.steelNormal),surfaceARM:U(textures.steelARM),plateScale:U(scale),orbitLight:U(space?1:0)})
  s.vertexShader='varying vec3 platePos,plateNormal;\n'+s.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  platePos=position;
  plateNormal=normal;
  `)
  s.fragmentShader=`
  varying vec3 platePos,plateNormal;
  uniform sampler2D plateColor,plateN,surfaceARM;
  uniform float plateScale,orbitLight;
  `+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 an=abs(normalize(plateNormal));
   vec2 coords=an.x>an.z&&an.x>an.y?platePos.zy:an.z>an.y?platePos.xy:platePos.xz;
   coords=coords*plateScale;
   vec3 metal=texture2D(plateColor,coords).rgb;
   vec3 scratch=texture2D(plateN,coords).rgb*2.-1.;
   vec3 arm=texture2D(surfaceARM,coords).rgb;
   vec3 pix=texture2D(plateColor,coords*3.8+.22).rgb;
   float grout=arm.r;
   vec2 seam=abs(fract(coords*vec2(4.,2.))-.5);
   vec2 grad=max(vec2(.0005),fwidth(coords));
   float width=max(grad.x,grad.y);
   float edge=max(seam.x,seam.y);
   float panel=smoothstep(.488-width,.49+width,edge);
   float mark=(1.-smoothstep(.005,.008+width,abs(edge-.463)))*.12;
   float rivet=1.-smoothstep(.016,.018+width,length(seam-.413));
   float mask=1.-smoothstep(.006,.052,width);
   float gain=clamp(.33+metal.r*1.24+.61*pix.r,.31,1.37);
   diffuseColor.rgb*=gain*grout*(1.-mask*(panel*.6-mark+.47*rivet));
   diffuseColor.rgb+=mask*mark*.042;
  `).replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor*.73+.19*arm.g+.12*(pix.r-.3),.17,.94);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec3 base=normal;
   vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
   vec2 sx=dFdx(coords),sy=dFdy(coords);
   vec3 one=cross(dy,base),two=cross(base,dx);
   vec3 sideways=one*sx.x+two*sy.x,upwards=one*sx.y+two*sy.y;
   float factor=inversesqrt(max(max(dot(sideways,sideways),dot(upwards,upwards)),1e-17));
   normal=normalize(normal+factor*(sideways*scratch.x+upwards*scratch.y)*.42);
  `).replace('#include <opaque_fragment>',`
   vec3 Vworld=inverseTransformDirection(normal,viewMatrix);
   vec3 rd=reflect(-normalize(vViewPosition),normal);
   vec3 wr=inverseTransformDirection(rd,viewMatrix);
   float earth=smoothstep(.09,.94,-wr.y);
   float fres=pow(1.-max(.0,dot(normal,normalize(vViewPosition))),3.);
   vec3 band=vec3(.037,.147,.32)*(earth*.48+.58*exp(-abs(wr.y+.31)*12.));
   outgoingLight+=orbitLight*(band*(.056+.61*metalnessFactor)*(.19+.77*fres)+vec3(.046,.083,.137)*max(0.,-Vworld.y)*(.16+.54*diffuseColor.r))*grout;
   #include <opaque_fragment>
  `).replace('#include <colorspace_fragment>',`
   gl_FragColor.rgb=pow(max(vec3(.0),gl_FragColor.rgb),vec3(.487));
  `)
 }
 m.customProgramCacheKey=()=> 'metals-3'
 return m
}
export function shade(l,g,r=18,resolution=3072){
 l.castShadow=true;l.shadow.mapSize.set(resolution,resolution)
 Object.assign(l.shadow.camera,{near:.16,far:r*5,left:-r,right:r,bottom:-r,top:r})
 l.shadow.bias=-.00016;l.shadow.normalBias=r*.00086;l.shadow.radius=1.7
 l.shadow.camera.updateProjectionMatrix()
 g.add(l.target)
 return l
}
