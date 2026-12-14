(()=>{var Pv=Object.defineProperty;var Lv=(s,e)=>{for(var t in e)Pv(s,t,{get:e[t],enumerable:!0})};function tn(s,e=1,t=!1){let n=s.name||"";return s.side=H.DoubleSide,s.envMapIntensity=t?.056:.195,s.onBeforeCompile=i=>{Object.assign(i.uniforms,{plateColor:ae(Xs.steelColor),plateN:ae(Xs.steelNormal),surfaceARM:ae(Xs.steelARM),plateScale:ae(e),orbitLight:ae(t?1:0)}),i.vertexShader=`varying vec3 platePos,plateNormal;
`+i.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  platePos=position;
  plateNormal=normal;
  `),i.fragmentShader=`
  varying vec3 platePos,plateNormal;
  uniform sampler2D plateColor,plateN,surfaceARM;
  uniform float plateScale,orbitLight;
  `+i.fragmentShader.replace("#include <color_fragment>",`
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
  `).replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor*.73+.19*arm.g+.12*(pix.r-.3),.17,.94);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec3 base=normal;
   vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
   vec2 sx=dFdx(coords),sy=dFdy(coords);
   vec3 one=cross(dy,base),two=cross(base,dx);
   vec3 sideways=one*sx.x+two*sy.x,upwards=one*sx.y+two*sy.y;
   float factor=inversesqrt(max(max(dot(sideways,sideways),dot(upwards,upwards)),1e-17));
   normal=normalize(normal+factor*(sideways*scratch.x+upwards*scratch.y)*.42);
  `).replace("#include <opaque_fragment>",`
   vec3 Vworld=inverseTransformDirection(normal,viewMatrix);
   vec3 rd=reflect(-normalize(vViewPosition),normal);
   vec3 wr=inverseTransformDirection(rd,viewMatrix);
   float earth=smoothstep(.09,.94,-wr.y);
   float fres=pow(1.-max(.0,dot(normal,normalize(vViewPosition))),3.);
   vec3 band=vec3(.037,.147,.32)*(earth*.48+.58*exp(-abs(wr.y+.31)*12.));
   outgoingLight+=orbitLight*(band*(.056+.61*metalnessFactor)*(.19+.77*fres)+vec3(.046,.083,.137)*max(0.,-Vworld.y)*(.16+.54*diffuseColor.r))*grout;
   #include <opaque_fragment>
  `).replace("#include <colorspace_fragment>",`
   gl_FragColor.rgb=pow(max(vec3(.0),gl_FragColor.rgb),vec3(.487));
  `)},s.customProgramCacheKey=()=>"metals-3",s}function Bm(s,e,t=18,n=3072){return s.castShadow=!0,s.shadow.mapSize.set(n,n),Object.assign(s.shadow.camera,{near:.16,far:t*5,left:-t,right:t,bottom:-t,top:t}),s.shadow.bias=-16e-5,s.shadow.normalBias=t*86e-5,s.shadow.radius=1.7,s.shadow.camera.updateProjectionMatrix(),e.add(s.target),s}var H={};Lv(H,{ACESFilmicToneMapping:()=>Yd,AddEquation:()=>is,AddOperation:()=>Gd,AdditiveAnimationBlendMode:()=>Xh,AdditiveBlending:()=>Oo,AgXToneMapping:()=>Kd,AlphaFormat:()=>Gh,AlwaysCompare:()=>up,AlwaysDepth:()=>Fc,AlwaysStencilFunc:()=>Pu,AmbientLight:()=>Sc,AnimationAction:()=>Nc,AnimationClip:()=>Bi,AnimationLoader:()=>Ju,AnimationMixer:()=>ah,AnimationObjectGroup:()=>oh,AnimationUtils:()=>Ku,ArcCurve:()=>Ya,ArrayCamera:()=>Ic,ArrowHelper:()=>Ph,AttachedBindMode:()=>Iu,Audio:()=>Lc,AudioAnalyser:()=>rh,AudioContext:()=>Uo,AudioListener:()=>ih,AudioLoader:()=>th,AxesHelper:()=>Lh,BackSide:()=>fn,BasicDepthPacking:()=>tp,BasicShadowMap:()=>Jg,BatchedMesh:()=>Va,Bone:()=>Us,BooleanKeyframeTrack:()=>Oi,Box2:()=>xh,Box3:()=>Jt,Box3Helper:()=>Ch,BoxGeometry:()=>oi,BoxHelper:()=>Rh,BufferAttribute:()=>ft,BufferGeometry:()=>Ke,BufferGeometryLoader:()=>Cc,ByteType:()=>Bh,Cache:()=>_i,Camera:()=>dr,CameraHelper:()=>Eh,CanvasTexture:()=>Yu,CapsuleGeometry:()=>Ga,CatmullRomCurve3:()=>Za,CineonToneMapping:()=>Xd,CircleGeometry:()=>Wa,ClampToEdgeWrapping:()=>En,Clock:()=>Pc,Color:()=>me,ColorKeyframeTrack:()=>Lo,ColorManagement:()=>lt,CompressedArrayTexture:()=>qu,CompressedCubeTexture:()=>Xu,CompressedTexture:()=>xr,CompressedTextureLoader:()=>ju,ConeGeometry:()=>_o,ConstantAlphaFactor:()=>kd,ConstantColorFactor:()=>zd,Controls:()=>Nh,CubeCamera:()=>Na,CubeReflectionMapping:()=>Hi,CubeRefractionMapping:()=>hs,CubeTexture:()=>Ns,CubeTextureLoader:()=>$u,CubeUVReflectionMapping:()=>wr,CubicBezierCurve:()=>bo,CubicBezierCurve3:()=>Ka,CubicInterpolant:()=>xc,CullFaceBack:()=>Fh,CullFaceFront:()=>Md,CullFaceFrontBack:()=>Kg,CullFaceNone:()=>bd,Curve:()=>Bn,CurvePath:()=>ja,CustomBlending:()=>wd,CustomToneMapping:()=>Zd,CylinderGeometry:()=>yo,Cylindrical:()=>gh,Data3DTexture:()=>hr,DataArrayTexture:()=>ur,DataTexture:()=>Zn,DataTextureLoader:()=>Qu,DataUtils:()=>Nu,DecrementStencilOp:()=>a0,DecrementWrapStencilOp:()=>l0,DefaultLoadingManager:()=>xp,DepthFormat:()=>ar,DepthStencilFormat:()=>Rr,DepthTexture:()=>vo,DetachedBindMode:()=>jd,DirectionalLight:()=>us,DirectionalLightHelper:()=>Ah,DiscreteInterpolant:()=>yc,DodecahedronGeometry:()=>qa,DoubleSide:()=>Mn,DstAlphaFactor:()=>Dd,DstColorFactor:()=>Ud,DynamicCopyUsage:()=>w0,DynamicDrawUsage:()=>x0,DynamicReadUsage:()=>b0,EdgesGeometry:()=>Xa,EllipseCurve:()=>yr,EqualCompare:()=>op,EqualDepth:()=>zc,EqualStencilFunc:()=>d0,EquirectangularReflectionMapping:()=>Bo,EquirectangularRefractionMapping:()=>ko,Euler:()=>zn,EventDispatcher:()=>Kn,ExternalTexture:()=>xo,ExtrudeGeometry:()=>tc,FileLoader:()=>Ln,Float16BufferAttribute:()=>ku,Float32BufferAttribute:()=>Te,FloatType:()=>Cn,Fog:()=>Oa,FogExp2:()=>Fa,FramebufferTexture:()=>Wu,FrontSide:()=>si,Frustum:()=>os,FrustumArray:()=>ka,GLBufferAttribute:()=>fh,GLSL1:()=>A0,GLSL3:()=>Kh,GreaterCompare:()=>ap,GreaterDepth:()=>kc,GreaterEqualCompare:()=>lp,GreaterEqualDepth:()=>Bc,GreaterEqualStencilFunc:()=>v0,GreaterStencilFunc:()=>m0,GridHelper:()=>wh,Group:()=>Rn,HalfFloatType:()=>Ar,HemisphereLight:()=>bc,HemisphereLightHelper:()=>Sh,IcosahedronGeometry:()=>nc,ImageBitmapLoader:()=>No,ImageLoader:()=>Os,ImageUtils:()=>Da,IncrementStencilOp:()=>o0,IncrementWrapStencilOp:()=>c0,InstancedBufferAttribute:()=>ai,InstancedBufferGeometry:()=>Rc,InstancedInterleavedBuffer:()=>hh,InstancedMesh:()=>Mi,Int16BufferAttribute:()=>zu,Int32BufferAttribute:()=>Bu,Int8BufferAttribute:()=>Uu,IntType:()=>Gc,InterleavedBuffer:()=>Ui,InterleavedBufferAttribute:()=>bi,Interpolant:()=>Fi,InterpolateDiscrete:()=>Ls,InterpolateLinear:()=>Ds,InterpolateSmooth:()=>Ea,InterpolationSamplingMode:()=>C0,InterpolationSamplingType:()=>R0,InvertStencilOp:()=>u0,KeepStencilOp:()=>As,KeyframeTrack:()=>Pn,LOD:()=>Ba,LatheGeometry:()=>ic,Layers:()=>fr,LessCompare:()=>rp,LessDepth:()=>Oc,LessEqualCompare:()=>Zh,LessEqualDepth:()=>Is,LessEqualStencilFunc:()=>p0,LessStencilFunc:()=>f0,Light:()=>Ei,LightProbe:()=>Ac,Line:()=>jn,Line3:()=>yh,LineBasicMaterial:()=>rn,LineCurve:()=>Mo,LineCurve3:()=>Ja,LineDashedMaterial:()=>vc,LineLoop:()=>vr,LineSegments:()=>In,LinearFilter:()=>Bt,LinearInterpolant:()=>Po,LinearMipMapLinearFilter:()=>e0,LinearMipMapNearestFilter:()=>Qg,LinearMipmapLinearFilter:()=>Vn,LinearMipmapNearestFilter:()=>Bs,LinearSRGBColorSpace:()=>hn,LinearToneMapping:()=>Wd,LinearTransfer:()=>co,Loader:()=>an,LoaderUtils:()=>ci,LoadingManager:()=>Do,LoopOnce:()=>$d,LoopPingPong:()=>ep,LoopRepeat:()=>Qd,MOUSE:()=>Yg,Material:()=>Wt,MaterialLoader:()=>Ec,MathUtils:()=>Jh,Matrix2:()=>vh,Matrix3:()=>Qe,Matrix4:()=>Ve,MaxEquation:()=>Rd,Mesh:()=>vt,MeshBasicMaterial:()=>on,MeshDepthMaterial:()=>Co,MeshDistanceMaterial:()=>Io,MeshLambertMaterial:()=>Mr,MeshMatcapMaterial:()=>gc,MeshNormalMaterial:()=>mc,MeshPhongMaterial:()=>dc,MeshPhysicalMaterial:()=>bn,MeshStandardMaterial:()=>kn,MeshToonMaterial:()=>pc,MinEquation:()=>Ed,MirroredRepeatWrapping:()=>Ps,MixOperation:()=>Hd,MultiplyBlending:()=>zh,MultiplyOperation:()=>zo,NearestFilter:()=>jt,NearestMipMapLinearFilter:()=>$g,NearestMipMapNearestFilter:()=>jg,NearestMipmapLinearFilter:()=>fs,NearestMipmapNearestFilter:()=>Vo,NeutralToneMapping:()=>Jd,NeverCompare:()=>sp,NeverDepth:()=>Uc,NeverStencilFunc:()=>h0,NoBlending:()=>ki,NoColorSpace:()=>Wi,NoToneMapping:()=>Vi,NormalAnimationBlendMode:()=>Sl,NormalBlending:()=>Cs,NotEqualCompare:()=>cp,NotEqualDepth:()=>Vc,NotEqualStencilFunc:()=>g0,NumberKeyframeTrack:()=>wi,Object3D:()=>ct,ObjectLoader:()=>eh,ObjectSpaceNormalMap:()=>ip,OctahedronGeometry:()=>Eo,OneFactor:()=>Id,OneMinusConstantAlphaFactor:()=>Vd,OneMinusConstantColorFactor:()=>Bd,OneMinusDstAlphaFactor:()=>Nd,OneMinusDstColorFactor:()=>Fd,OneMinusSrcAlphaFactor:()=>La,OneMinusSrcColorFactor:()=>Ld,OrthographicCamera:()=>ls,PCFShadowMap:()=>Fo,PCFSoftShadowMap:()=>Sd,PMREMGenerator:()=>Ur,Path:()=>_r,PerspectiveCamera:()=>zt,Plane:()=>vi,PlaneGeometry:()=>Si,PlaneHelper:()=>Ih,PointLight:()=>Ri,PointLightHelper:()=>Mh,Points:()=>as,PointsMaterial:()=>Fs,PolarGridHelper:()=>Th,PolyhedronGeometry:()=>cs,PositionalAudio:()=>sh,PropertyBinding:()=>Mt,PropertyMixer:()=>Dc,QuadraticBezierCurve:()=>So,QuadraticBezierCurve3:()=>wo,Quaternion:()=>sn,QuaternionKeyframeTrack:()=>Ti,QuaternionLinearInterpolant:()=>_c,RED_GREEN_RGTC2_Format:()=>bl,RED_RGTC1_Format:()=>yl,REVISION:()=>_d,RGBADepthPacking:()=>np,RGBAFormat:()=>yn,RGBAIntegerFormat:()=>Zc,RGBA_ASTC_10x10_Format:()=>dl,RGBA_ASTC_10x5_Format:()=>ul,RGBA_ASTC_10x6_Format:()=>hl,RGBA_ASTC_10x8_Format:()=>fl,RGBA_ASTC_12x10_Format:()=>pl,RGBA_ASTC_12x12_Format:()=>ml,RGBA_ASTC_4x4_Format:()=>nl,RGBA_ASTC_5x4_Format:()=>il,RGBA_ASTC_5x5_Format:()=>sl,RGBA_ASTC_6x5_Format:()=>rl,RGBA_ASTC_6x6_Format:()=>ol,RGBA_ASTC_8x5_Format:()=>al,RGBA_ASTC_8x6_Format:()=>cl,RGBA_ASTC_8x8_Format:()=>ll,RGBA_BPTC_Format:()=>gl,RGBA_ETC2_EAC_Format:()=>tl,RGBA_PVRTC_2BPPV1_Format:()=>$c,RGBA_PVRTC_4BPPV1_Format:()=>jc,RGBA_S3TC_DXT1_Format:()=>Wo,RGBA_S3TC_DXT3_Format:()=>qo,RGBA_S3TC_DXT5_Format:()=>Xo,RGBDepthPacking:()=>n0,RGBFormat:()=>Wh,RGBIntegerFormat:()=>t0,RGB_BPTC_SIGNED_Format:()=>vl,RGB_BPTC_UNSIGNED_Format:()=>xl,RGB_ETC1_Format:()=>Qc,RGB_ETC2_Format:()=>el,RGB_PVRTC_2BPPV1_Format:()=>Jc,RGB_PVRTC_4BPPV1_Format:()=>Kc,RGB_S3TC_DXT1_Format:()=>Go,RGDepthPacking:()=>i0,RGFormat:()=>qh,RGIntegerFormat:()=>Yc,RawShaderMaterial:()=>fc,Ray:()=>ss,Raycaster:()=>dh,RectAreaLight:()=>wc,RedFormat:()=>Xc,RedIntegerFormat:()=>Ho,ReinhardToneMapping:()=>qd,RenderTarget:()=>fo,RenderTarget3D:()=>ch,RepeatWrapping:()=>ri,ReplaceStencilOp:()=>r0,ReverseSubtractEquation:()=>Ad,RingGeometry:()=>sc,SIGNED_RED_GREEN_RGTC2_Format:()=>Ml,SIGNED_RED_RGTC1_Format:()=>_l,SRGBColorSpace:()=>Kt,SRGBTransfer:()=>Tt,Scene:()=>rs,ShaderChunk:()=>ot,ShaderLib:()=>Ii,ShaderMaterial:()=>_n,ShadowMaterial:()=>hc,Shape:()=>Ni,ShapeGeometry:()=>rc,ShapePath:()=>Dh,ShapeUtils:()=>ii,ShortType:()=>kh,Skeleton:()=>gr,SkeletonHelper:()=>bh,SkinnedMesh:()=>mr,Source:()=>yi,Sphere:()=>Yt,SphereGeometry:()=>Ro,Spherical:()=>mh,SphericalHarmonics3:()=>Tc,SplineCurve:()=>To,SpotLight:()=>Sr,SpotLightHelper:()=>_h,Sprite:()=>za,SpriteMaterial:()=>go,SrcAlphaFactor:()=>Pa,SrcAlphaSaturateFactor:()=>Od,SrcColorFactor:()=>Pd,StaticCopyUsage:()=>S0,StaticDrawUsage:()=>lo,StaticReadUsage:()=>_0,StereoCamera:()=>nh,StreamCopyUsage:()=>T0,StreamDrawUsage:()=>y0,StreamReadUsage:()=>M0,StringKeyframeTrack:()=>zi,SubtractEquation:()=>Td,SubtractiveBlending:()=>Oh,TOUCH:()=>Zg,TangentSpaceNormalMap:()=>ds,TetrahedronGeometry:()=>oc,Texture:()=>kt,TextureLoader:()=>zs,TextureUtils:()=>Uh,Timer:()=>ph,TimestampQuery:()=>E0,TorusGeometry:()=>ac,TorusKnotGeometry:()=>cc,Triangle:()=>xi,TriangleFanDrawMode:()=>Cr,TriangleStripDrawMode:()=>Yo,TrianglesDrawMode:()=>Yh,TubeGeometry:()=>lc,UVMapping:()=>Hc,Uint16BufferAttribute:()=>po,Uint32BufferAttribute:()=>mo,Uint8BufferAttribute:()=>Fu,Uint8ClampedBufferAttribute:()=>Ou,Uniform:()=>lh,UniformsGroup:()=>uh,UniformsLib:()=>_e,UniformsUtils:()=>mp,UnsignedByteType:()=>li,UnsignedInt101111Type:()=>Hh,UnsignedInt248Type:()=>Er,UnsignedInt5999Type:()=>Vh,UnsignedIntType:()=>Gi,UnsignedShort4444Type:()=>Wc,UnsignedShort5551Type:()=>qc,UnsignedShortType:()=>Tr,VSMShadowMap:()=>Ci,Vector2:()=>Q,Vector3:()=>I,Vector4:()=>yt,VectorKeyframeTrack:()=>Ai,VideoFrameTexture:()=>Gu,VideoTexture:()=>Ha,WebGL3DRenderTarget:()=>Du,WebGLArrayRenderTarget:()=>Lu,WebGLCoordinateSystem:()=>On,WebGLCubeRenderTarget:()=>Ua,WebGLRenderTarget:()=>Jn,WebGLRenderer:()=>Tl,WebGLUtils:()=>p1,WebGPUCoordinateSystem:()=>cr,WebXRController:()=>pr,WireframeGeometry:()=>uc,WrapAroundEnding:()=>ao,ZeroCurvatureEnding:()=>Es,ZeroFactor:()=>Cd,ZeroSlopeEnding:()=>Rs,ZeroStencilOp:()=>s0,createCanvasElement:()=>dp});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _d="180",Yg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bd=0,Fh=1,Md=2,Kg=3,Jg=0,Fo=1,Sd=2,Ci=3,si=0,fn=1,Mn=2,ki=0,Cs=1,Oo=2,Oh=3,zh=4,wd=5,is=100,Td=101,Ad=102,Ed=103,Rd=104,Cd=200,Id=201,Pd=202,Ld=203,Pa=204,La=205,Dd=206,Nd=207,Ud=208,Fd=209,Od=210,zd=211,Bd=212,kd=213,Vd=214,Uc=0,Fc=1,Oc=2,Is=3,zc=4,Bc=5,kc=6,Vc=7,zo=0,Hd=1,Gd=2,Vi=0,Wd=1,qd=2,Xd=3,Yd=4,Zd=5,Kd=6,Jd=7,Iu="attached",jd="detached",Hc=300,Hi=301,hs=302,Bo=303,ko=304,wr=306,ri=1e3,En=1001,Ps=1002,jt=1003,Vo=1004,jg=1004,fs=1005,$g=1005,Bt=1006,Bs=1007,Qg=1007,Vn=1008,e0=1008,li=1009,Bh=1010,kh=1011,Tr=1012,Gc=1013,Gi=1014,Cn=1015,Ar=1016,Wc=1017,qc=1018,Er=1020,Vh=35902,Hh=35899,Gh=1021,Wh=1022,yn=1023,ar=1026,Rr=1027,Xc=1028,Ho=1029,qh=1030,Yc=1031,t0=1032,Zc=1033,Go=33776,Wo=33777,qo=33778,Xo=33779,Kc=35840,Jc=35841,jc=35842,$c=35843,Qc=36196,el=37492,tl=37496,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,cl=37814,ll=37815,ul=37816,hl=37817,fl=37818,dl=37819,pl=37820,ml=37821,gl=36492,vl=36494,xl=36495,yl=36283,_l=36284,bl=36285,Ml=36286,$d=2200,Qd=2201,ep=2202,Ls=2300,Ds=2301,Ea=2302,Es=2400,Rs=2401,ao=2402,Sl=2500,Xh=2501,Yh=0,Yo=1,Cr=2,tp=3200,np=3201,n0=3202,i0=3203,ds=0,ip=1,Wi="",Kt="srgb",hn="srgb-linear",co="linear",Tt="srgb",s0=0,As=7680,r0=7681,o0=7682,a0=7683,c0=34055,l0=34056,u0=5386,h0=512,f0=513,d0=514,p0=515,m0=516,g0=517,v0=518,Pu=519,sp=512,rp=513,op=514,Zh=515,ap=516,cp=517,lp=518,up=519,lo=35044,x0=35048,y0=35040,_0=35045,b0=35049,M0=35041,S0=35046,w0=35050,T0=35042,A0="100",Kh="300 es",On=2e3,cr=2001,E0={COMPUTE:"compute",RENDER:"render"},R0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},C0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],km=1234567,or=Math.PI/180,lr=180/Math.PI;function Yn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function hp(s,e){return(s%e+e)%e}function Dv(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Nv(s,e,t){return s!==e?(t-s)/(e-s):0}function Ra(s,e,t){return(1-t)*s+t*e}function Uv(s,e,t,n){return Ra(s,e,1-Math.exp(-t*n))}function Fv(s,e=1){return e-Math.abs(hp(s,e*2)-e)}function Ov(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function zv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Bv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function kv(s,e){return s+Math.random()*(e-s)}function Vv(s){return s*(.5-Math.random())}function Hv(s){s!==void 0&&(km=s);let e=km+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gv(s){return s*or}function Wv(s){return s*lr}function qv(s){return(s&s-1)===0&&s!==0}function Xv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yv(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Zv(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Jh={DEG2RAD:or,RAD2DEG:lr,generateUUID:Yn,clamp:Ze,euclideanModulo:hp,mapLinear:Dv,inverseLerp:Nv,lerp:Ra,damp:Uv,pingpong:Fv,smoothstep:Ov,smootherstep:zv,randInt:Bv,randFloat:kv,randFloatSpread:Vv,seededRandom:Hv,degToRad:Gv,radToDeg:Wv,isPowerOfTwo:qv,ceilPowerOfTwo:Xv,floorPowerOfTwo:Yv,setQuaternionFromProperEuler:Zv,normalize:it,denormalize:An},Q=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),S=Math.atan2(M,p*_);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let x=a*_;if(c=c*g+f*x,l=l*g+d*x,u=u*g+m*x,h=h*g+v*x,g===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wf.copy(this).projectOnVector(e),this.sub(wf)}reflect(e){return this.sub(wf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wf=new I,Vm=new sn,Qe=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],_=i[1],y=i[4],x=i[7],M=i[2],S=i[5],T=i[8];return r[0]=o*v+a*_+c*M,r[3]=o*g+a*y+c*S,r[6]=o*p+a*x+c*T,r[1]=l*v+u*_+h*M,r[4]=l*g+u*y+h*S,r[7]=l*p+u*x+h*T,r[2]=f*v+d*_+m*M,r[5]=f*g+d*y+m*S,r[8]=f*p+d*x+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(i*l-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tf.makeScale(e,t)),this}rotate(e){return this.premultiply(Tf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tf=new Qe;function fp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Kv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ro(s,e){return new Kv[s](e)}function uo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dp(){let s=uo("canvas");return s.style.display="block",s}var Hm={};function ho(s){s in Hm||(Hm[s]=!0,console.warn(s))}function I0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gm=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wm=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jv(){let s={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(i.r=oo(i.r),i.g=oo(i.g),i.b=oo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wi?co:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hn]:{primaries:e,whitePoint:n,transfer:co,toXYZ:Gm,fromXYZ:Wm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Gm,fromXYZ:Wm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),s}var lt=Jv();function ns(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function oo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Br,Da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Br===void 0&&(Br=uo("canvas")),Br.width=e.width,Br.height=e.height;let i=Br.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jv=0,yi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Af(i[o].image)):r.push(Af(i[o]))}else r=Af(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Af(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Da.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $v=0,Ef=new I,kt=class s extends Kn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=En,i=En,r=Bt,o=Vn,a=yn,c=li,l=s.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=Yn(),this.name="",this.source=new yi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ef).x}get height(){return this.source.getSize(Ef).y}get depth(){return this.source.getSize(Ef).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Ps:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Ps:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Hc;kt.DEFAULT_ANISOTROPY=1;var yt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(d+1)/2,M=(p+1)/2,S=(u+f)/4,T=(h+v)/4,R=(m+g)/4;return y>x&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=T/n):x>M?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=R/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=T/r,i=R/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new kt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new yi(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends fo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Lu=class extends Jn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ur(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},hr=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Du=class extends Jn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new hr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Jt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hl.copy(n.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),Gl.subVectors(this.max,da),kr.subVectors(e.a,da),Vr.subVectors(e.b,da),Hr.subVectors(e.c,da),ys.subVectors(Vr,kr),_s.subVectors(Hr,Vr),Ys.subVectors(kr,Hr);let t=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-Ys.z,Ys.y,ys.z,0,-ys.x,_s.z,0,-_s.x,Ys.z,0,-Ys.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-Ys.y,Ys.x,0];return!Rf(t,kr,Vr,Hr,Gl)||(t=[1,0,0,0,1,0,0,0,1],!Rf(t,kr,Vr,Hr,Gl))?!1:(Wl.crossVectors(ys,_s),t=[Wl.x,Wl.y,Wl.z],Rf(t,kr,Vr,Hr,Gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new I,new I,new I,new I,new I,new I,new I,new I],pi=new I,Hl=new Jt,kr=new I,Vr=new I,Hr=new I,ys=new I,_s=new I,Ys=new I,da=new I,Gl=new I,Wl=new I,Zs=new I;function Rf(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Zs.fromArray(s,r);let a=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),c=e.dot(Zs),l=t.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Qv=new Jt,pa=new I,Cf=new I,Yt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(pa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Cf)),this.expandByPoint(pa.copy(e.center).sub(Cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ji=new I,If=new I,ql=new I,bs=new I,Pf=new I,Xl=new I,Lf=new I,ss=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){If.copy(e).add(t).multiplyScalar(.5),ql.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(If);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ql),a=bs.dot(this.direction),c=-bs.dot(ql),l=bs.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(If).addScaledVector(ql,f),d}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),i=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,i,r){Pf.subVectors(t,e),Xl.subVectors(n,e),Lf.crossVectors(Pf,Xl);let o=this.direction.dot(Lf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,e);let c=a*this.direction.dot(Xl.crossVectors(bs,Xl));if(c<0)return null;let l=a*this.direction.dot(Pf.cross(bs));if(l<0||c+l>o)return null;let u=-a*bs.dot(Lf);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,m,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,m,v,g)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ex,e,tx)}lookAt(e,t,n){let i=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ms.crossVectors(n,qn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ms.crossVectors(n,qn)),Ms.normalize(),Yl.crossVectors(qn,Ms),i[0]=Ms.x,i[4]=Yl.x,i[8]=qn.x,i[1]=Ms.y,i[5]=Yl.y,i[9]=qn.y,i[2]=Ms.z,i[6]=Yl.z,i[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],x=n[11],M=n[15],S=i[0],T=i[4],R=i[8],w=i[12],b=i[1],E=i[5],D=i[9],N=i[13],O=i[2],z=i[6],W=i[10],Y=i[14],F=i[3],Z=i[7],ce=i[11],ge=i[15];return r[0]=o*S+a*b+c*O+l*F,r[4]=o*T+a*E+c*z+l*Z,r[8]=o*R+a*D+c*W+l*ce,r[12]=o*w+a*N+c*Y+l*ge,r[1]=u*S+h*b+f*O+d*F,r[5]=u*T+h*E+f*z+d*Z,r[9]=u*R+h*D+f*W+d*ce,r[13]=u*w+h*N+f*Y+d*ge,r[2]=m*S+v*b+g*O+p*F,r[6]=m*T+v*E+g*z+p*Z,r[10]=m*R+v*D+g*W+p*ce,r[14]=m*w+v*N+g*Y+p*ge,r[3]=_*S+y*b+x*O+M*F,r[7]=_*T+y*E+x*z+M*Z,r[11]=_*R+y*D+x*W+M*ce,r[15]=_*w+y*N+x*Y+M*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=h*g*l-v*f*l+v*c*d-a*g*d-h*c*p+a*f*p,y=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,x=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,M=m*h*c-u*v*c-m*a*f+o*v*f+u*a*g-o*h*g,S=t*_+n*y+i*x+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=_*T,e[1]=(v*f*r-h*g*r-v*i*d+n*g*d+h*i*p-n*f*p)*T,e[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*p+n*c*p)*T,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=y*T,e[5]=(u*g*r-m*f*r+m*i*d-t*g*d-u*i*p+t*f*p)*T,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*T,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=x*T,e[9]=(m*h*r-u*v*r-m*n*d+t*v*d+u*n*p-t*h*p)*T,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*T,e[12]=M*T,e[13]=(u*v*i-m*h*i+m*n*f-t*v*f-u*n*g+t*h*g)*T,e[14]=(m*a*i-o*v*i-m*n*c+t*v*c+o*n*g-t*a*g)*T,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,v=o*u,g=o*h,p=a*h,_=c*l,y=c*u,x=c*h,M=n.x,S=n.y,T=n.z;return i[0]=(1-(v+p))*M,i[1]=(d+x)*M,i[2]=(m-y)*M,i[3]=0,i[4]=(d-x)*S,i[5]=(1-(f+p))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(m+y)*T,i[9]=(g-_)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Gr.set(i[0],i[1],i[2]).length(),o=Gr.set(i[4],i[5],i[6]).length(),a=Gr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],mi.copy(this);let l=1/r,u=1/o,h=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=On,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===On)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===cr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=On,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===On)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===cr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gr=new I,mi=new Ve,ex=new I(0,0,0),tx=new I(1,1,1),Ms=new I,Yl=new I,qn=new I,qm=new Ve,Xm=new sn,zn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xm.setFromEuler(this),this.setFromQuaternion(Xm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nx=0,Ym=new I,Wr=new sn,ji=new Ve,Zl=new I,ma=new I,ix=new I,sx=new sn,Zm=new I(1,0,0),Km=new I(0,1,0),Jm=new I(0,0,1),jm={type:"added"},rx={type:"removed"},qr={type:"childadded",child:null},Df={type:"childremoved",child:null},ct=class s extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new zn,n=new sn,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Qe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Zm,e)}rotateY(e){return this.rotateOnAxis(Km,e)}rotateZ(e){return this.rotateOnAxis(Jm,e)}translateOnAxis(e,t){return Ym.copy(e).applyQuaternion(this.quaternion),this.position.add(Ym.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zm,e)}translateY(e){return this.translateOnAxis(Km,e)}translateZ(e){return this.translateOnAxis(Jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zl.copy(e):Zl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ma,Zl,this.up):ji.lookAt(Zl,ma,this.up),this.quaternion.setFromRotationMatrix(ji),i&&(ji.extractRotation(i.matrixWorld),Wr.setFromRotationMatrix(ji),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jm),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rx),Df.child=e,this.dispatchEvent(Df),Df.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jm),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,sx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ct.DEFAULT_UP=new I(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new I,$i=new I,Nf=new I,Qi=new I,Xr=new I,Yr=new I,$m=new I,Uf=new I,Ff=new I,Of=new I,zf=new yt,Bf=new yt,kf=new yt,xi=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gi.subVectors(e,t),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gi.subVectors(i,t),$i.subVectors(n,t),Nf.subVectors(e,t);let o=gi.dot(gi),a=gi.dot($i),c=gi.dot(Nf),l=$i.dot($i),u=$i.dot(Nf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return zf.setScalar(0),Bf.setScalar(0),kf.setScalar(0),zf.fromBufferAttribute(e,t),Bf.fromBufferAttribute(e,n),kf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(zf,r.x),o.addScaledVector(Bf,r.y),o.addScaledVector(kf,r.z),o}static isFrontFacing(e,t,n,i){return gi.subVectors(n,t),$i.subVectors(e,t),gi.cross($i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),gi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Xr.subVectors(i,n),Yr.subVectors(r,n),Uf.subVectors(e,n);let c=Xr.dot(Uf),l=Yr.dot(Uf);if(c<=0&&l<=0)return t.copy(n);Ff.subVectors(e,i);let u=Xr.dot(Ff),h=Yr.dot(Ff);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Xr,o);Of.subVectors(e,r);let d=Xr.dot(Of),m=Yr.dot(Of);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Yr,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return $m.subVectors(r,i),a=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector($m,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Xr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function Vf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=hp(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vf(o,r,e+1/3),this.g=Vf(o,r,e),this.b=Vf(o,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=P0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return lt.workingToColorSpace(vn.copy(this),e),Math.round(Ze(vn.r*255,0,255))*65536+Math.round(Ze(vn.g*255,0,255))*256+Math.round(Ze(vn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(vn.copy(this),t);let n=vn.r,i=vn.g,r=vn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Kt){lt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,i=vn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(Kl);let n=Ra(Ss.h,Kl.h,t),i=Ra(Ss.s,Kl.s,t),r=Ra(Ss.l,Kl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new me;me.NAMES=P0;var ox=0,Wt=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=Cs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=La,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},on=class extends Wt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ts=ax();function ax(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Fn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ze(s,-65504,65504),ts.floatView[0]=s;let e=ts.uint32View[0],t=e>>23&511;return ts.baseTable[t]+((e&8388607)>>ts.shiftTable[t])}function Ta(s){let e=s>>10;return ts.uint32View[0]=ts.mantissaTable[ts.offsetTable[e]+(s&1023)]+ts.exponentTable[e],ts.floatView[0]}var Nu=class{static toHalfFloat(e){return Fn(e)}static fromHalfFloat(e){return Ta(e)}},nn=new I,Jl=new Q,cx=0,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lo,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jl.fromBufferAttribute(this,t),Jl.applyMatrix3(e),this.setXY(t,Jl.x,Jl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lo&&(e.usage=this.usage),e}},Uu=class extends ft{constructor(e,t,n){super(new Int8Array(e),t,n)}},Fu=class extends ft{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Ou=class extends ft{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},zu=class extends ft{constructor(e,t,n){super(new Int16Array(e),t,n)}},po=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Bu=class extends ft{constructor(e,t,n){super(new Int32Array(e),t,n)}},mo=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ku=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Ta(this.array[e*this.itemSize]);return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=Fn(t),this}getY(e){let t=Ta(this.array[e*this.itemSize+1]);return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=Fn(t),this}getZ(e){let t=Ta(this.array[e*this.itemSize+2]);return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=Fn(t),this}getW(e){let t=Ta(this.array[e*this.itemSize+3]);return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=Fn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=Fn(t),this.array[e+1]=Fn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=Fn(t),this.array[e+1]=Fn(n),this.array[e+2]=Fn(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=Fn(t),this.array[e+1]=Fn(n),this.array[e+2]=Fn(i),this.array[e+3]=Fn(r),this}},Te=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},lx=0,ni=new Ve,Hf=new ct,Zr=new I,Xn=new Jt,ga=new Jt,un=new I,Ke=class s extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?mo:po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Hf.lookAt(e),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Xn.min,ga.min),Xn.expandByPoint(un),un.addVectors(Xn.max,ga.max),Xn.expandByPoint(un)):(Xn.expandByPoint(ga.min),Xn.expandByPoint(ga.max))}Xn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)un.fromBufferAttribute(a,l),c&&(Zr.fromBufferAttribute(e,l),un.add(Zr)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;let l=new I,u=new I,h=new I,f=new Q,d=new Q,m=new Q,v=new I,g=new I;function p(R,w,b){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(E),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(E),a[R].add(v),a[w].add(v),a[b].add(v),c[R].add(g),c[w].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,w=_.length;R<w;++R){let b=_[R],E=b.start,D=b.count;for(let N=E,O=E+D;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new I,x=new I,M=new I,S=new I;function T(R){M.fromBufferAttribute(i,R),S.copy(M);let w=a[R];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),x.crossVectors(S,w);let E=x.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,E)}for(let R=0,w=_.length;R<w;++R){let b=_[R],E=b.start,D=b.count;for(let N=E,O=E+D;N<O;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new ft(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qm=new Ve,Ks=new ss,jl=new Yt,eg=new I,$l=new I,Ql=new I,eu=new I,Gf=new I,tu=new I,tg=new I,nu=new I,vt=class extends ct{constructor(e=new Ke,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){tu.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Gf.fromBufferAttribute(h,e),o?tu.addScaledVector(Gf,u):tu.addScaledVector(Gf.sub(t),u))}t.add(tu)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(jl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(jl,eg)===null||Ks.origin.distanceToSquared(eg)>(e.far-e.near)**2))&&(Qm.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(Qm),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,M=y;x<M;x+=3){let S=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);i=iu(this,p,e,n,l,u,h,S,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);i=iu(this,o,e,n,l,u,h,_,y,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,M=y;x<M;x+=3){let S=x,T=x+1,R=x+2;i=iu(this,p,e,n,l,u,h,S,T,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,y=g+1,x=g+2;i=iu(this,o,e,n,l,u,h,_,y,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function ux(s,e,t,n,i,r,o,a){let c;if(e.side===fn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===si,a),c===null)return null;nu.copy(a),nu.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(nu);return l<t.near||l>t.far?null:{distance:l,point:nu.clone(),object:s}}function iu(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,$l),s.getVertexPosition(c,Ql),s.getVertexPosition(l,eu);let u=ux(s,e,t,n,$l,Ql,eu,tg);if(u){let h=new I;xi.getBarycoord(tg,$l,Ql,eu,h),i&&(u.uv=xi.getInterpolatedAttribute(i,a,c,l,h,new Q)),r&&(u.uv1=xi.getInterpolatedAttribute(r,a,c,l,h,new Q)),o&&(u.normal=xi.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};xi.getNormal($l,Ql,eu,f.normal),u.face=f,u.barycoord=h}return u}var oi=class s extends Ke{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function m(v,g,p,_,y,x,M,S,T,R,w){let b=x/T,E=M/R,D=x/2,N=M/2,O=S/2,z=T+1,W=R+1,Y=0,F=0,Z=new I;for(let ce=0;ce<W;ce++){let ge=ce*E-N;for(let Xe=0;Xe<z;Xe++){let st=Xe*b-D;Z[v]=st*_,Z[g]=ge*y,Z[p]=O,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[p]=S>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(Xe/T),h.push(1-ce/R),Y+=1}}for(let ce=0;ce<R;ce++)for(let ge=0;ge<T;ge++){let Xe=f+ge+z*ce,st=f+ge+z*(ce+1),xt=f+(ge+1)+z*(ce+1),ht=f+(ge+1)+z*ce;c.push(Xe,st,ht),c.push(st,xt,ht),F+=6}a.addGroup(d,F,w),d+=F,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ir(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Sn(s){let e={};for(let t=0;t<s.length;t++){let n=Ir(s[t]);for(let i in n)e[i]=n[i]}return e}function hx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var mp={clone:Ir,merge:Sn},fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Wt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fx,this.fragmentShader=dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dr=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new I,ng=new Q,ig=new Q,zt=class extends dr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,ng,ig),t.subVectors(ig,ng)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kr=-90,Jr=1,Na=class extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(Kr,Jr,e,t);i.layers=this.layers,this.add(i);let r=new zt(Kr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new zt(Kr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new zt(Kr,Jr,e,t);a.layers=this.layers,this.add(a);let c=new zt(Kr,Jr,e,t);c.layers=this.layers,this.add(c);let l=new zt(Kr,Jr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ns=class extends kt{constructor(e=[],t=Hi,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ns(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new oi(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ki});r.uniforms.tEquirect.value=t;let o=new vt(i,r),a=t.minFilter;return t.minFilter===Vn&&(t.minFilter=Bt),new Na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Rn=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(px)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Oa=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rs=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lo,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new I,bi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},go=class extends Wt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jr,va=new I,$r=new I,Qr=new I,eo=new Q,xa=new Q,L0=new Ve,su=new I,ya=new I,ru=new I,sg=new Q,Wf=new Q,rg=new Q,za=class extends ct{constructor(e=new go){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new Ke;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ui(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new bi(n,3,0,!1)),jr.setAttribute("uv",new bi(n,2,3,!1))}this.geometry=jr,this.material=e,this.center=new Q(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),L0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-Qr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ou(su.set(-.5,-.5,0),Qr,o,$r,i,r),ou(ya.set(.5,-.5,0),Qr,o,$r,i,r),ou(ru.set(.5,.5,0),Qr,o,$r,i,r),sg.set(0,0),Wf.set(1,0),rg.set(1,1);let a=e.ray.intersectTriangle(su,ya,ru,!1,va);if(a===null&&(ou(ya.set(-.5,.5,0),Qr,o,$r,i,r),Wf.set(0,1),a=e.ray.intersectTriangle(su,ru,ya,!1,va),a===null))return;let c=e.ray.origin.distanceTo(va);c<e.near||c>e.far||t.push({distance:c,point:va.clone(),uv:xi.getInterpolation(va,su,ya,ru,sg,Wf,rg,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ou(s,e,t,n,i,r){eo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(xa.x=r*eo.x-i*eo.y,xa.y=i*eo.x+r*eo.y):xa.copy(eo),s.copy(e),s.x+=xa.x,s.y+=xa.y,s.applyMatrix4(L0)}var au=new I,og=new I,Ba=class extends ct{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){au.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(au);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){au.setFromMatrixPosition(e.matrixWorld),og.setFromMatrixPosition(this.matrixWorld);let n=au.distanceTo(og)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},ag=new I,cg=new yt,lg=new yt,mx=new I,ug=new Ve,cu=new I,qf=new Yt,hg=new Ve,Xf=new ss,mr=class extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cu),this.boundingBox.expandByPoint(cu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cu),this.boundingSphere.expandByPoint(cu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qf.copy(this.boundingSphere),qf.applyMatrix4(i),e.ray.intersectsSphere(qf)!==!1&&(hg.copy(i).invert(),Xf.copy(e.ray).applyMatrix4(hg),!(this.boundingBox!==null&&Xf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;cg.fromBufferAttribute(i.attributes.skinIndex,e),lg.fromBufferAttribute(i.attributes.skinWeight,e),ag.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=lg.getComponent(r);if(o!==0){let a=cg.getComponent(r);ug.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(mx.copy(ag).applyMatrix4(ug),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Us=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zn=class extends kt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=jt,u=jt,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fg=new Ve,gx=new Ve,gr=class s{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:gx;fg.multiplyMatrices(a,t[r]),fg.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zn(t,e,e,yn,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Us),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ai=class extends ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},to=new Ve,dg=new Ve,lu=[],pg=new Jt,vx=new Ve,_a=new vt,ba=new Yt,Mi=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),pg.copy(e.boundingBox).applyMatrix4(to),this.boundingBox.union(pg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,to),ba.copy(e.boundingSphere).applyMatrix4(to),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,to),dg.multiplyMatrices(n,to),_a.matrixWorld=dg,_a.raycast(e,lu);for(let o=0,a=lu.length;o<a;o++){let c=lu[o];c.instanceId=r,c.object=this,t.push(c)}lu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zn(new Float32Array(i*this.count),i,this.count,Xc,Cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yf=new I,xx=new I,yx=new Qe,vi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yf.subVectors(n,t).cross(xx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yx.getNormalMatrix(e),i=this.coplanarPoint(Yf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Js=new Yt,_x=new Q(.5,.5),uu=new I,os=class{constructor(e=new vi,t=new vi,n=new vi,i=new vi,r=new vi,o=new vi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],y=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-o,d-u,p-m,M-_).normalize(),i[1].setComponents(l+o,d+u,p+m,M+_).normalize(),i[2].setComponents(l+a,d+h,p+v,M+y).normalize(),i[3].setComponents(l-a,d-h,p-v,M-y).normalize(),n)i[4].setComponents(c,f,g,x).normalize(),i[5].setComponents(l-c,d-f,p-g,M-x).normalize();else if(i[4].setComponents(l-c,d-f,p-g,M-x).normalize(),t===On)i[5].setComponents(l+c,d+f,p+g,M+x).normalize();else if(t===cr)i[5].setComponents(c,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=_x.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(uu.x=i.normal.x>0?e.max.x:e.min.x,uu.y=i.normal.y>0?e.max.y:e.min.y,uu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(uu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Li=new Ve,Di=new os,ka=class s{constructor(){this.coordinateSystem=On}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Li.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Di.setFromProjectionMatrix(Li,i.coordinateSystem,i.reversedDepth),Di.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Li.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Di.setFromProjectionMatrix(Li,i.coordinateSystem,i.reversedDepth),Di.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Li.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Di.setFromProjectionMatrix(Li,i.coordinateSystem,i.reversedDepth),Di.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Li.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Di.setFromProjectionMatrix(Li,i.coordinateSystem,i.reversedDepth),Di.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Li.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Di.setFromProjectionMatrix(Li,i.coordinateSystem,i.reversedDepth),Di.containsPoint(e))return!0}return!1}clone(){return new s}};function Zf(s,e){return s-e}function bx(s,e){return s.z-e.z}function Mx(s,e){return e.z-s.z}var cd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Un=new Ve,Sx=new me(1,1,1),mg=new os,wx=new ka,hu=new Jt,js=new Yt,Ma=new I,gg=new I,Tx=new I,Kf=new cd,xn=new vt,fu=[];function Ax(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function $s(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Va=class extends vt{constructor(e,t,n=t*2,i){super(new Ke,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Zn(t,e,e,yn,Cn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Zn(t,e,e,Ho,Gi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Zn(t,e,e,yn,Cn);n.colorSpace=lt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),h=new ft(u,c,l);t.setAttribute(r,h)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new ft(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Un),this.getBoundingBoxAt(r,hu).applyMatrix4(Un),e.union(hu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Un),this.getBoundingSphereAt(r,js).applyMatrix4(Un),e.union(js)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Zf),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Un.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Sx.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Zf),c=this._availableGeometryIds.shift(),r[c]=i):(c=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let h=t.getAttribute(u),f=n.getAttribute(u);Ax(h,f,c);let d=h.itemSize;for(let m=h.count,v=l;m<v;m++){let g=c+m;for(let p=0;p<d;p++)f.setComponent(g,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(i){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)r.setX(u+f,c+o.getX(f));for(let f=o.count,d=h;f<d;f++)r.setX(u+f,c);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=l,d=r.index,m=d.array,v=e-h;for(let g=u;g<u+f;g++)m[g]=m[g]+v;d.array.copyWithin(t,u,u+f),d.addUpdateRange(t,f),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=l,f=r.attributes;for(let d in f){let m=f[d],{array:v,itemSize:g}=m;v.copyWithin(e*g,u*g,(u+h)*g),m.addUpdateRange(e*g,h*g)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Jt,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let u=c;o&&(u=o.getX(u)),r.expandByPoint(Ma.fromBufferAttribute(a,u))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Yt;this.getBoundingBoxAt(e,hu),hu.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,u=i.start+i.count;l<u;l++){let h=l;o&&(h=o.getX(h)),Ma.fromBufferAttribute(a,h),c=Math.max(c,r.center.distanceToSquared(Ma))}r.radius=Math.sqrt(c),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Zf);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);$s(this._multiDrawCounts,i),$s(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),$s(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),$s(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),$s(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ke,this._initializeGeometry(r));let o=this.geometry;r.index&&$s(r.index.array,o.index.array);for(let a in r.attributes)$s(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;xn.material=this.material,xn.geometry.index=o.index,xn.geometry.attributes=o.attributes,xn.geometry.boundingBox===null&&(xn.geometry.boundingBox=new Jt),xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new Yt);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=i[l];xn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,xn.geometry.boundingBox),this.getBoundingSphereAt(l,xn.geometry.boundingSphere),xn.raycast(e,fu);for(let h=0,f=fu.length;h<f;h++){let d=fu[h];d.object=this,d.batchId=a,t.push(d)}fu.length=0}xn.material=null,xn.geometry.index=null,xn.geometry.attributes={},xn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data,v=n.isArrayCamera?wx:mg;f&&!n.isArrayCamera&&(Un.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),mg.setFromProjectionMatrix(Un,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){Un.copy(this.matrixWorld).invert(),Ma.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Un),gg.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Un);for(let y=0,x=c.length;y<x;y++)if(c[y].visible&&c[y].active){let M=c[y].geometryIndex;this.getMatrixAt(y,Un),this.getBoundingSphereAt(M,js).applyMatrix4(Un);let S=!1;if(f&&(S=!v.intersectsSphere(js,n)),!S){let T=h[M],R=Tx.subVectors(js.center,Ma).dot(gg);Kf.push(T.start,T.count,R,y)}}let p=Kf.list,_=this.customSort;_===null?p.sort(r.transparent?Mx:bx):_.call(this,p,n);for(let y=0,x=p.length;y<x;y++){let M=p[y];l[g]=M.start*a,u[g]=M.count,m[g]=M.index,g++}Kf.reset()}else for(let p=0,_=c.length;p<_;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,x=!1;if(f&&(this.getMatrixAt(p,Un),this.getBoundingSphereAt(y,js).applyMatrix4(Un),x=!v.intersectsSphere(js,n)),!x){let M=h[y];l[g]=M.start*a,u[g]=M.count,m[g]=p,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},rn=class extends Wt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vu=new I,Hu=new I,vg=new Ve,Sa=new ss,du=new Yt,Jf=new I,xg=new I,jn=class extends ct{constructor(e=new Ke,t=new rn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Vu.fromBufferAttribute(t,i-1),Hu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vu.distanceTo(Hu);e.setAttribute("lineDistance",new Te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(i),du.radius+=r,e.ray.intersectsSphere(du)===!1)return;vg.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(vg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=u.getX(v),_=u.getX(v+1),y=pu(this,e,Sa,c,p,_,v);y&&t.push(y)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),p=pu(this,e,Sa,c,v,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=pu(this,e,Sa,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=pu(this,e,Sa,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pu(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Vu.fromBufferAttribute(a,i),Hu.fromBufferAttribute(a,r),t.distanceSqToSegment(Vu,Hu,Jf,xg)>n)return;Jf.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Jf);if(!(l<e.near||l>e.far))return{distance:l,point:xg.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var yg=new I,_g=new I,In=class extends jn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)yg.fromBufferAttribute(t,i),_g.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yg.distanceTo(_g);e.setAttribute("lineDistance",new Te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vr=class extends jn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends Wt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bg=new Ve,ld=new ss,mu=new Yt,gu=new I,as=class extends ct{constructor(e=new Ke,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mu.copy(n.boundingSphere),mu.applyMatrix4(i),mu.radius+=r,e.ray.intersectsSphere(mu)===!1)return;bg.copy(i).invert(),ld.copy(e.ray).applyMatrix4(bg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);gu.fromBufferAttribute(h,g),Mg(gu,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)gu.fromBufferAttribute(h,m),Mg(gu,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mg(s,e,t,n,i,r,o){let a=ld.distanceSqToPoint(s);if(a<t){let c=new I;ld.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ha=class extends kt{constructor(e,t,n,i,r=Bt,o=Bt,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Gu=class extends Ha{constructor(e,t,n,i,r,o,a,c){super({},e,t,n,i,r,o,a,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Wu=class extends kt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=jt,this.minFilter=jt,this.generateMipmaps=!1,this.needsUpdate=!0}},xr=class extends kt{constructor(e,t,n,i,r,o,a,c,l,u,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},qu=class extends xr{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=En,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xu=class extends xr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Hi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Yu=class extends kt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vo=class extends kt{constructor(e,t,n=Gi,i,r,o,a=jt,c=jt,l,u=ar,h=1){if(u!==ar&&u!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xo=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ga=class s extends Ke{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=n*2+r,v=i+1,g=new I,p=new I;for(let _=0;_<=m;_++){let y=0,x=0,M=0,S=0;if(_<=n){let w=_/n,b=w*Math.PI/2;x=-u-e*Math.cos(b),M=e*Math.sin(b),S=-e*Math.cos(b),y=w*h}else if(_<=n+r){let w=(_-n)/r;x=-u+w*t,M=e,S=0,y=h+w*f}else{let w=(_-n-r)/n,b=w*Math.PI/2;x=u+e*Math.sin(b),M=e*Math.cos(b),S=e*Math.sin(b),y=h+f+w*h}let T=Math.max(0,Math.min(1,y/d)),R=0;_===0?R=.5/i:_===m&&(R=-.5/i);for(let w=0;w<=i;w++){let b=w/i,E=b*Math.PI*2,D=Math.sin(E),N=Math.cos(E);p.x=-M*N,p.y=x,p.z=M*D,a.push(p.x,p.y,p.z),g.set(-M*N,S,M*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(b+R,T)}if(_>0){let w=(_-1)*v;for(let b=0;b<i;b++){let E=w+b,D=w+b+1,N=_*v+b,O=_*v+b+1;o.push(E,D,N),o.push(D,O,N)}}}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Wa=class s extends Ke{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,u=new Q;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yo=class s extends Ke{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,v=[],g=n/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(d,2));function _(){let x=new I,M=new I,S=0,T=(t-e)/n;for(let R=0;R<=r;R++){let w=[],b=R/r,E=b*(t-e)+e;for(let D=0;D<=i;D++){let N=D/i,O=N*c+a,z=Math.sin(O),W=Math.cos(O);M.x=E*z,M.y=-b*n+g,M.z=E*W,h.push(M.x,M.y,M.z),x.set(z,T,W).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-b),w.push(m++)}v.push(w)}for(let R=0;R<i;R++)for(let w=0;w<r;w++){let b=v[w][R],E=v[w+1][R],D=v[w+1][R+1],N=v[w][R+1];(e>0||w!==0)&&(u.push(b,E,N),S+=3),(t>0||w!==r-1)&&(u.push(E,D,N),S+=3)}l.addGroup(p,S,0),p+=S}function y(x){let M=m,S=new Q,T=new I,R=0,w=x===!0?e:t,b=x===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let E=m;for(let D=0;D<=i;D++){let O=D/i*c+a,z=Math.cos(O),W=Math.sin(O);T.x=w*W,T.y=g*b,T.z=w*z,h.push(T.x,T.y,T.z),f.push(0,b,0),S.x=z*.5+.5,S.y=W*.5*b+.5,d.push(S.x,S.y),m++}for(let D=0;D<i;D++){let N=M+D,O=E+D;x===!0?u.push(O,O+1,N):u.push(O+1,O,N),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_o=class s extends yo{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cs=class s extends Ke{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new I,x=new I,M=new I;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],x),d(t[S+2],M),c(y,x,M,_)}function c(_,y,x,M){let S=M+1,T=[];for(let R=0;R<=S;R++){T[R]=[];let w=_.clone().lerp(x,R/S),b=y.clone().lerp(x,R/S),E=S-R;for(let D=0;D<=E;D++)D===0&&R===S?T[R][D]=w:T[R][D]=w.clone().lerp(b,D/E)}for(let R=0;R<S;R++)for(let w=0;w<2*(S-R)-1;w++){let b=Math.floor(w/2);w%2===0?(f(T[R][b+1]),f(T[R+1][b]),f(T[R][b])):(f(T[R][b+1]),f(T[R+1][b+1]),f(T[R+1][b]))}}function l(_){let y=new I;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){let _=new I;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let x=g(_)/2/Math.PI+.5,M=p(_)/Math.PI+.5;o.push(x,1-M)}m(),h()}function h(){for(let _=0;_<o.length;_+=6){let y=o[_+0],x=o[_+2],M=o[_+4],S=Math.max(y,x,M),T=Math.min(y,x,M);S>.9&&T<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){let _=new I,y=new I,x=new I,M=new I,S=new Q,T=new Q,R=new Q;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),S.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),M.copy(_).add(y).add(x).divideScalar(3);let E=g(M);v(S,b+0,_,E),v(T,b+2,y,E),v(R,b+4,x,E)}}function v(_,y,x,M){M<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},qa=class s extends cs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},vu=new I,xu=new I,jf=new I,yu=new xi,Xa=class extends Ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(or*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=yu;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),yu.getNormal(jf),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let y=(_+1)%3,x=h[_],M=h[y],S=yu[u[_]],T=yu[u[y]],R=`${x}_${M}`,w=`${M}_${x}`;w in f&&f[w]?(jf.dot(f[w].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(T.x,T.y,T.z)),f[w]=null):R in f||(f[R]={index0:l[_],index1:l[y],normal:jf.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];vu.fromBufferAttribute(a,v),xu.fromBufferAttribute(a,g),d.push(vu.x,vu.y,vu.z),d.push(xu.x,xu.y,xu.z)}this.setAttribute("position",new Te(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Q:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,i=[],r=[],o=[],a=new I,c=new Ve;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ze(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ze(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yr=class extends Bn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Q){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ya=class extends yr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gp(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var _u=new I,$f=new gp,Qf=new gp,ed=new gp,Za=class extends Bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(_u.subVectors(i[0],i[1]).add(i[0]),l=_u);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(_u.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=_u),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),$f.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),Qf.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),ed.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&($f.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Qf.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),ed.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set($f.calc(c),Qf.calc(c),ed.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sg(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Ex(s,e){let t=1-s;return t*t*e}function Rx(s,e){return 2*(1-s)*s*e}function Cx(s,e){return s*s*e}function Ca(s,e,t,n){return Ex(s,e)+Rx(s,t)+Cx(s,n)}function Ix(s,e){let t=1-s;return t*t*t*e}function Px(s,e){let t=1-s;return 3*t*t*s*e}function Lx(s,e){return 3*(1-s)*s*s*e}function Dx(s,e){return s*s*s*e}function Ia(s,e,t,n,i){return Ix(s,e)+Px(s,t)+Lx(s,n)+Dx(s,i)}var bo=class extends Bn{constructor(e=new Q,t=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Q){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ia(e,i.x,r.x,o.x,a.x),Ia(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Bn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ia(e,i.x,r.x,o.x,a.x),Ia(e,i.y,r.y,o.y,a.y),Ia(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends Bn{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Bn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Bn{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ca(e,i.x,r.x,o.x),Ca(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Bn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ca(e,i.x,r.x,o.x),Ca(e,i.y,r.y,o.y),Ca(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Sg(a,c.x,l.x,u.x,h.x),Sg(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Q().fromArray(i))}return this}},Zu=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:Za,CubicBezierCurve:bo,CubicBezierCurve3:Ka,EllipseCurve:yr,LineCurve:Mo,LineCurve3:Ja,QuadraticBezierCurve:So,QuadraticBezierCurve3:wo,SplineCurve:To}),ja=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Zu[i.type]().fromJSON(i))}return this}},_r=class extends ja{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Mo(this.currentPoint.clone(),new Q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new So(this.currentPoint.clone(),new Q(e,t),new Q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new bo(this.currentPoint.clone(),new Q(e,t),new Q(n,i),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new To(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new yr(e,t,n,i,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ni=class extends _r{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new _r().fromJSON(i))}return this}};function Nx(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=D0(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Bx(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return $a(r,o,t,a,c,l,0),o}function D0(s,e,t,n,i){let r;if(i===Jx(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=wg(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=wg(o/n|0,s[o],s[o+1],r);return r&&Ao(r,r.next)&&(ec(r),r=r.next),r}function br(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ao(t,t.next)||Gt(t.prev,t,t.next)===0)){if(ec(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $a(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Wx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Fx(s,n,i,r):Ux(s)){e.push(c.i,s.i,l.i),ec(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Ox(br(s),e),$a(s,e,t,n,i,r,2)):o===2&&zx(s,e,t,n,i,r):$a(br(s),e,t,n,i,r,1);break}}}function Ux(s){let e=s.prev,t=s,n=s.next;if(Gt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,r,o),h=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Aa(i,a,r,c,o,l,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fx(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Gt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),v=Math.max(a,c,l),g=Math.max(u,h,f),p=ud(d,m,e,t,n),_=ud(v,g,e,t,n),y=s.prevZ,x=s.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Aa(a,u,c,h,l,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Aa(a,u,c,h,l,f,x.x,x.y)&&Gt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Aa(a,u,c,h,l,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&Aa(a,u,c,h,l,f,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ox(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ao(n,i)&&U0(n,t,t.next,i)&&Qa(n,i)&&Qa(i,n)&&(e.push(n.i,t.i,i.i),ec(t),ec(t.next),t=s=i),t=t.next}while(t!==s);return br(t)}function zx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yx(o,a)){let c=F0(o,a);o=br(o,o.next),c=br(c,c.next),$a(o,e,t,n,i,r,0),$a(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Bx(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=D0(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Xx(l))}i.sort(kx);for(let r=0;r<i.length;r++)t=Vx(i[r],t);return t}function kx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Vx(s,e){let t=Hx(s,e);if(!t)return e;let n=F0(t,s);return br(n,n.next),br(t,t.next)}function Hx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Ao(s,t))return t;do{if(Ao(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&N0(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Qa(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Gx(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Gx(s,e){return Gt(s.prev,s,e.prev)<0&&Gt(e.next,s,s.next)<0}function Wx(s,e,t,n){let i=s;do i.z===0&&(i.z=ud(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qx(i)}function qx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ud(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Xx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function N0(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Aa(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&N0(s,e,t,n,i,r,o,a)}function Yx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Zx(s,e)&&(Qa(s,e)&&Qa(e,s)&&Kx(s,e)&&(Gt(s.prev,s,e.prev)||Gt(s,e.prev,e))||Ao(s,e)&&Gt(s.prev,s,s.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ao(s,e){return s.x===e.x&&s.y===e.y}function U0(s,e,t,n){let i=Mu(Gt(s,e,t)),r=Mu(Gt(s,e,n)),o=Mu(Gt(t,n,s)),a=Mu(Gt(t,n,e));return!!(i!==r&&o!==a||i===0&&bu(s,t,e)||r===0&&bu(s,n,e)||o===0&&bu(t,s,n)||a===0&&bu(t,e,n))}function bu(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Mu(s){return s>0?1:s<0?-1:0}function Zx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&U0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Qa(s,e){return Gt(s.prev,s,s.next)<0?Gt(s,e,s.next)>=0&&Gt(s,s.prev,e)>=0:Gt(s,e,s.prev)<0||Gt(s,s.next,e)<0}function Kx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function F0(s,e){let t=hd(s.i,s.x,s.y),n=hd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wg(s,e,t,n){let i=hd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ec(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function hd(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var fd=class{static triangulate(e,t,n=2){return Nx(e,t,n)}},ii=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Tg(e),Ag(n,e);let o=e.length;t.forEach(Tg);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Ag(n,t[c]);let a=fd.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Tg(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ag(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var tc=class s extends Ke{constructor(e=new Ni([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Te(i,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:jx,y,x=!1,M,S,T,R;p&&(y=p.getSpacedPoints(u),x=!0,f=!1,M=p.computeFrenetFrames(u,!1),S=new I,T=new I,R=new I),f||(g=0,d=0,m=0,v=0);let w=a.extractPoints(l),b=w.shape,E=w.holes;if(!ii.isClockWise(b)){b=b.reverse();for(let re=0,ne=E.length;re<ne;re++){let ee=E[re];ii.isClockWise(ee)&&(E[re]=ee.reverse())}}function N(re){let ee=10000000000000001e-36,$=re[0];for(let ve=1;ve<=re.length;ve++){let le=ve%re.length,xe=re[le],tt=xe.x-$.x,et=xe.y-$.y,P=tt*tt+et*et,A=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs($.x),Math.abs($.y)),G=ee*A*A;if(P<=G){re.splice(le,1),ve--;continue}$=xe}}N(b),E.forEach(N);let O=E.length,z=b;for(let re=0;re<O;re++){let ne=E[re];b=b.concat(ne)}function W(re,ne,ee){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ne,ee)}let Y=b.length;function F(re,ne,ee){let $,ve,le,xe=re.x-ne.x,tt=re.y-ne.y,et=ee.x-re.x,P=ee.y-re.y,A=xe*xe+tt*tt,G=xe*P-tt*et;if(Math.abs(G)>Number.EPSILON){let K=Math.sqrt(A),se=Math.sqrt(et*et+P*P),J=ne.x-tt/K,Fe=ne.y+xe/K,pe=ee.x-P/se,De=ee.y+et/se,Ne=((pe-J)*P-(De-Fe)*et)/(xe*P-tt*et);$=J+xe*Ne-re.x,ve=Fe+tt*Ne-re.y;let ue=$*$+ve*ve;if(ue<=2)return new Q($,ve);le=Math.sqrt(ue/2)}else{let K=!1;xe>Number.EPSILON?et>Number.EPSILON&&(K=!0):xe<-Number.EPSILON?et<-Number.EPSILON&&(K=!0):Math.sign(tt)===Math.sign(P)&&(K=!0),K?($=-tt,ve=xe,le=Math.sqrt(A)):($=xe,ve=tt,le=Math.sqrt(A/2))}return new Q($/le,ve/le)}let Z=[];for(let re=0,ne=z.length,ee=ne-1,$=re+1;re<ne;re++,ee++,$++)ee===ne&&(ee=0),$===ne&&($=0),Z[re]=F(z[re],z[ee],z[$]);let ce=[],ge,Xe=Z.concat();for(let re=0,ne=O;re<ne;re++){let ee=E[re];ge=[];for(let $=0,ve=ee.length,le=ve-1,xe=$+1;$<ve;$++,le++,xe++)le===ve&&(le=0),xe===ve&&(xe=0),ge[$]=F(ee[$],ee[le],ee[xe]);ce.push(ge),Xe=Xe.concat(ge)}let st;if(g===0)st=ii.triangulateShape(z,E);else{let re=[],ne=[];for(let ee=0;ee<g;ee++){let $=ee/g,ve=d*Math.cos($*Math.PI/2),le=m*Math.sin($*Math.PI/2)+v;for(let xe=0,tt=z.length;xe<tt;xe++){let et=W(z[xe],Z[xe],le);Be(et.x,et.y,-ve),$===0&&re.push(et)}for(let xe=0,tt=O;xe<tt;xe++){let et=E[xe];ge=ce[xe];let P=[];for(let A=0,G=et.length;A<G;A++){let K=W(et[A],ge[A],le);Be(K.x,K.y,-ve),$===0&&P.push(K)}$===0&&ne.push(P)}}st=ii.triangulateShape(re,ne)}let xt=st.length,ht=m+v;for(let re=0;re<Y;re++){let ne=f?W(b[re],Xe[re],ht):b[re];x?(T.copy(M.normals[0]).multiplyScalar(ne.x),S.copy(M.binormals[0]).multiplyScalar(ne.y),R.copy(y[0]).add(T).add(S),Be(R.x,R.y,R.z)):Be(ne.x,ne.y,0)}for(let re=1;re<=u;re++)for(let ne=0;ne<Y;ne++){let ee=f?W(b[ne],Xe[ne],ht):b[ne];x?(T.copy(M.normals[re]).multiplyScalar(ee.x),S.copy(M.binormals[re]).multiplyScalar(ee.y),R.copy(y[re]).add(T).add(S),Be(R.x,R.y,R.z)):Be(ee.x,ee.y,h/u*re)}for(let re=g-1;re>=0;re--){let ne=re/g,ee=d*Math.cos(ne*Math.PI/2),$=m*Math.sin(ne*Math.PI/2)+v;for(let ve=0,le=z.length;ve<le;ve++){let xe=W(z[ve],Z[ve],$);Be(xe.x,xe.y,h+ee)}for(let ve=0,le=E.length;ve<le;ve++){let xe=E[ve];ge=ce[ve];for(let tt=0,et=xe.length;tt<et;tt++){let P=W(xe[tt],ge[tt],$);x?Be(P.x,P.y+y[u-1].y,y[u-1].x+ee):Be(P.x,P.y,h+ee)}}}j(),oe();function j(){let re=i.length/3;if(f){let ne=0,ee=Y*ne;for(let $=0;$<xt;$++){let ve=st[$];Le(ve[2]+ee,ve[1]+ee,ve[0]+ee)}ne=u+g*2,ee=Y*ne;for(let $=0;$<xt;$++){let ve=st[$];Le(ve[0]+ee,ve[1]+ee,ve[2]+ee)}}else{for(let ne=0;ne<xt;ne++){let ee=st[ne];Le(ee[2],ee[1],ee[0])}for(let ne=0;ne<xt;ne++){let ee=st[ne];Le(ee[0]+Y*u,ee[1]+Y*u,ee[2]+Y*u)}}n.addGroup(re,i.length/3-re,0)}function oe(){let re=i.length/3,ne=0;Re(z,ne),ne+=z.length;for(let ee=0,$=E.length;ee<$;ee++){let ve=E[ee];Re(ve,ne),ne+=ve.length}n.addGroup(re,i.length/3-re,1)}function Re(re,ne){let ee=re.length;for(;--ee>=0;){let $=ee,ve=ee-1;ve<0&&(ve=re.length-1);for(let le=0,xe=u+g*2;le<xe;le++){let tt=Y*le,et=Y*(le+1),P=ne+$+tt,A=ne+ve+tt,G=ne+ve+et,K=ne+$+et;pt(P,A,G,K)}}}function Be(re,ne,ee){c.push(re),c.push(ne),c.push(ee)}function Le(re,ne,ee){Dt(re),Dt(ne),Dt(ee);let $=i.length/3,ve=_.generateTopUV(n,i,$-3,$-2,$-1);U(ve[0]),U(ve[1]),U(ve[2])}function pt(re,ne,ee,$){Dt(re),Dt(ne),Dt($),Dt(ne),Dt(ee),Dt($);let ve=i.length/3,le=_.generateSideWallUV(n,i,ve-6,ve-3,ve-2,ve-1);U(le[0]),U(le[1]),U(le[3]),U(le[1]),U(le[2]),U(le[3])}function Dt(re){i.push(c[re*3+0]),i.push(c[re*3+1]),i.push(c[re*3+2])}function U(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $x(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Zu[i.type]().fromJSON(i)),new s(n,e.options)}},jx={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Q(r,o),new Q(a,c),new Q(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Q(o,1-c),new Q(l,1-h),new Q(f,1-m),new Q(v,1-p)]:[new Q(a,1-c),new Q(u,1-h),new Q(d,1-m),new Q(g,1-p)]}};function $x(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nc=class s extends cs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ic=class s extends Ke{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ze(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new I,f=new Q,d=new I,m=new I,v=new I,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=t;_++){let y=n+_*u*i,x=Math.sin(y),M=Math.cos(y);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*M,o.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),a.push(f.x,f.y);let T=c[3*S+0]*x,R=c[3*S+1],w=c[3*S+0]*M;l.push(T,R,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,M=x,S=x+e.length,T=x+e.length+1,R=x+1;r.push(M,S,R),r.push(T,R,S)}this.setIndex(r),this.setAttribute("position",new Te(o,3)),this.setAttribute("uv",new Te(a,2)),this.setAttribute("normal",new Te(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Eo=class s extends cs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Si=class s extends Ke{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let _=p*f-o;for(let y=0;y<l;y++){let x=y*h-r;m.push(x,-_,0),v.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,x=_+l*(p+1),M=_+1+l*(p+1),S=_+1+l*p;d.push(y,x,S),d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},sc=class s extends Ke{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/i,d=new I,m=new Q;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let v=0;v<i;v++){let g=v*(n+1);for(let p=0;p<n;p++){let _=p+g,y=_,x=_+n+1,M=_+n+2,S=_+1;a.push(y,x,S),a.push(x,M,S)}}this.setIndex(a),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},rc=class s extends Ke{constructor(e=new Ni([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Te(i,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(o,2));function l(u){let h=i.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;ii.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];ii.isClockWise(_)===!0&&(m[g]=_.reverse())}let v=ii.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){let _=d[g];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=v.length;g<p;g++){let _=v[g],y=_[0]+h,x=_[1]+h,M=_[2]+h;n.push(y,x,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Qx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Qx(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ro=class s extends Ke{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new I,f=new I,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let S=M/t;h.x=-e*Math.cos(i+S*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(i+S*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(S+x,1-y),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=u[p][_+1],x=u[p][_],M=u[p+1][_],S=u[p+1][_+1];(p!==0||o>0)&&d.push(y,x,S),(p!==n-1||c<Math.PI)&&d.push(x,M,S)}this.setIndex(d),this.setAttribute("position",new Te(m,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},oc=class s extends cs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ac=class s extends Ke{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new I,h=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let v=m/i*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;o.push(v,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},cc=class s extends Ke{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],l=[],u=[],h=new I,f=new I,d=new I,m=new I,v=new I,g=new I,p=new I;for(let y=0;y<=n;++y){let x=y/n*r*Math.PI*2;_(x,r,o,e,d),_(x+.01,r,o,e,m),g.subVectors(m,d),p.addVectors(m,d),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let M=0;M<=i;++M){let S=M/i*Math.PI*2,T=-t*Math.cos(S),R=t*Math.sin(S);h.x=d.x+(T*p.x+R*v.x),h.y=d.y+(T*p.y+R*v.y),h.z=d.z+(T*p.z+R*v.z),c.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),u.push(y/n),u.push(M/i)}}for(let y=1;y<=n;y++)for(let x=1;x<=i;x++){let M=(i+1)*(y-1)+(x-1),S=(i+1)*y+(x-1),T=(i+1)*y+x,R=(i+1)*(y-1)+x;a.push(M,S,R),a.push(S,T,R)}this.setIndex(a),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(u,2));function _(y,x,M,S,T){let R=Math.cos(y),w=Math.sin(y),b=M/x*y,E=Math.cos(b);T.x=S*(2+E)*.5*R,T.y=S*(2+E)*w*.5,T.z=S*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},lc=class s extends Ke{constructor(e=new wo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new Q,u=new I,h=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(d,2));function v(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){u=e.getPointAt(y/t,u);let x=o.normals[y],M=o.binormals[y];for(let S=0;S<=i;S++){let T=S/i*Math.PI*2,R=Math.sin(T),w=-Math.cos(T);c.x=w*x.x+R*M.x,c.y=w*x.y+R*M.y,c.z=w*x.z+R*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){let M=(i+1)*(y-1)+(x-1),S=(i+1)*y+(x-1),T=(i+1)*y+x,R=(i+1)*(y-1)+x;m.push(M,S,R),m.push(S,T,R)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)l.x=y/t,l.y=x/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Zu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},uc=class extends Ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new I,r=new I;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let h=c[l],f=h.start,d=h.count;for(let m=f,v=f+d;m<v;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),_=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,_),Eg(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let u=3*a+l,h=3*a+(l+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),Eg(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Te(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Eg(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Rg=Object.freeze({__proto__:null,BoxGeometry:oi,CapsuleGeometry:Ga,CircleGeometry:Wa,ConeGeometry:_o,CylinderGeometry:yo,DodecahedronGeometry:qa,EdgesGeometry:Xa,ExtrudeGeometry:tc,IcosahedronGeometry:nc,LatheGeometry:ic,OctahedronGeometry:Eo,PlaneGeometry:Si,PolyhedronGeometry:cs,RingGeometry:sc,ShapeGeometry:rc,SphereGeometry:Ro,TetrahedronGeometry:oc,TorusGeometry:ac,TorusKnotGeometry:cc,TubeGeometry:lc,WireframeGeometry:uc}),hc=class extends Wt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new me(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},fc=class extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kn=class extends Wt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends kn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dc=class extends Wt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new me(16777215),this.specular=new me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pc=class extends Wt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new me(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mc=class extends Wt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Mr=class extends Wt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Co=class extends Wt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends Wt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gc=class extends Wt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new me(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ds,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},vc=class extends rn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function rr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function O0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function z0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function dd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function vp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function ey(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],u=l.getValueSize(),h=[],f=[];for(let d=0;d<l.times.length;++d){let m=l.times[d]*i;if(!(m<t||m>=n)){h.push(l.times[d]);for(let v=0;v<u;++v)f.push(l.values[d*u+v])}}h.length!==0&&(l.times=rr(h,l.times.constructor),l.values=rr(f,l.values.constructor),o.push(l))}r.tracks=o;let a=1/0;for(let c=0;c<r.tracks.length;++c)a>r.tracks[c].times[0]&&(a=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*a);return r.resetDuration(),r}function ty(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===c});if(l===void 0)continue;let u=0,h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let f=0,d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,v;if(r<=a.times[0]){let p=u,_=h-u;v=a.values.slice(p,_)}else if(r>=a.times[m]){let p=m*h+u,_=p+h-u;v=a.values.slice(p,_)}else{let p=a.createInterpolant(),_=u,y=h-u;p.evaluate(r),v=p.resultBuffer.slice(_,y)}c==="quaternion"&&new sn().fromArray(v).normalize().conjugate().toArray(v);let g=l.times.length;for(let p=0;p<g;++p){let _=p*d+f;if(c==="quaternion")sn.multiplyQuaternionsFlat(l.values,_,v,0,l.values,_);else{let y=d-f*2;for(let x=0;x<y;++x)l.values[_+x]-=v[x]}}}return s.blendMode=Xh,s}var Ku=class{static convertArray(e,t){return rr(e,t)}static isTypedArray(e){return O0(e)}static getKeyframeOrder(e){return z0(e)}static sortedArray(e,t,n){return dd(e,t,n)}static flattenJSON(e,t,n,i){vp(e,t,n,i)}static subclip(e,t,n,i,r=30){return ey(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return ty(e,t,n,i)}},Fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Es,endingEnd:Es}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rs:r=e,a=2*t-n;break;case ao:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rs:o=e,c=2*n-t;break;case ao:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*v+.5*m,x=d*g-d*v;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+_*o[l+M]+y*o[c+M]+x*o[h+M];return r}},Po=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},yc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&O0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ds;var Oi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Ls;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};Lo.prototype.ValueTypeName="color";var wi=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};wi.prototype.ValueTypeName="number";var _c=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ti=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};Ti.prototype.ValueTypeName="quaternion";Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Pn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ls;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};Ai.prototype.ValueTypeName="vector";var Bi=class{constructor(e="",t=-1,n=[],i=Sl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(iy(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=z0(c);c=dd(c,1,u),l=dd(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,v){if(d.length!==0){let g=[],p=[];vp(d,g,p,m),g.length!==0&&v.push(new h(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let y=f[m];g.push(y.time),p.push(y.morphTarget===v?1:0)}i.push(new wi(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Ai,d+".position",f,"pos",i),n(Ti,d+".quaternion",f,"rot",i),n(Ai,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ny(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Ai;case"color":return Lo;case"quaternion":return Ti;case"bool":case"boolean":return Oi;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function iy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ny(s.type);if(s.times===void 0){let t=[],n=[];vp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var _i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Do=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xp=new Do,an=class{constructor(e){this.manager=e!==void 0?e:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};an.DEFAULT_MATERIAL_NAME="__DEFAULT";var es={},pd=class extends Error{constructor(e,t){super(e),this.response=t}},Ln=class extends an{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(es[e]!==void 0){es[e].push({onLoad:t,onProgress:n,onError:i});return}es[e]=[],es[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=es[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){_();function _(){h.read().then(({done:y,value:x})=>{if(y)p.close();else{v+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let S=0,T=u.length;S<T;S++){let R=u[S];R.onProgress&&R.onProgress(M)}p.enqueue(x),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new pd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{_i.add(`file:${e}`,l);let u=es[e];delete es[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=es[e];if(u===void 0)throw this.manager.itemError(e),l;delete es[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ju=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ln(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Bi.parse(e[n]);t.push(i)}return t}},ju=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new xr,c=new Ln(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function u(h){c.load(e[h],function(f){let d=r.parse(f,!0);o[h]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(a.minFilter=Bt),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let h=0,f=e.length;h<f;++h)u(h);else c.load(e,function(h){let f=r.parse(h,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let v=0;v<f.mipmapCount;v++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+v]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Bt),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},no=new WeakMap,Os=class extends an{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=no.get(o);h===void 0&&(h=[],no.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=uo("img");function c(){u(),t&&t(this);let h=no.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}no.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),_i.remove(`image:${e}`);let f=no.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}no.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},$u=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=new Ns;r.colorSpace=Kt;let o=new Os(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(u){r.images[l]=u,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return r}},Qu=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Zn,a=new Ln(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:En,o.wrapT=l.wrapT!==void 0?l.wrapT:En,o.magFilter=l.magFilter!==void 0?l.magFilter:Bt,o.minFilter=l.minFilter!==void 0?l.minFilter:Bt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Vn),l.mipmapCount===1&&(o.minFilter=Bt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},zs=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=new kt,o=new Os(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ei=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bc=class extends Ei{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},td=new Ve,Cg=new I,Ig=new I,Mc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cg),Ig.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ig),t.updateMatrixWorld(),td.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},md=class extends Mc{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=lr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Sr=class extends Ei{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new md}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pg=new Ve,wa=new I,nd=new I,gd=class extends Mc{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),n.position.copy(wa),nd.copy(n.position),nd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nd),n.updateMatrixWorld(),i.makeTranslation(-wa.x,-wa.y,-wa.z),Pg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pg,n.coordinateSystem,n.reversedDepth)}},Ri=class extends Ei{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ls=class extends dr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vd=class extends Mc{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends Ei{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new vd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sc=class extends Ei{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},wc=class extends Ei{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Tc=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new I)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Ac=class extends Ei{constructor(e=new Tc,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Ec=class s extends an{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new Ln(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new me().setHex(o.value);break;case"v2":i.uniforms[r].value=new Q().fromArray(o.value);break;case"v3":i.uniforms[r].value=new I().fromArray(o.value);break;case"v4":i.uniforms[r].value=new yt().fromArray(o.value);break;case"m3":i.uniforms[r].value=new Qe().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Ve().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new Q().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:hc,SpriteMaterial:go,RawShaderMaterial:fc,ShaderMaterial:_n,PointsMaterial:Fs,MeshPhysicalMaterial:bn,MeshStandardMaterial:kn,MeshPhongMaterial:dc,MeshToonMaterial:pc,MeshNormalMaterial:mc,MeshLambertMaterial:Mr,MeshDepthMaterial:Co,MeshDistanceMaterial:Io,MeshBasicMaterial:on,MeshMatcapMaterial:gc,LineDashedMaterial:vc,LineBasicMaterial:rn,Material:Wt};return new t[e]}},ci=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Rc=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Cc=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ln(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,m){if(t[m]!==void 0)return t[m];let g=d.interleavedBuffers[m],p=r(d,g.buffer),_=ro(g.type,p),y=new Ui(_,g.stride);return y.uuid=g.uuid,t[m]=y,y}function r(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new Rc:new Ke,a=e.data.index;if(a!==void 0){let d=ro(a.type,a.array);o.setIndex(new ft(d,1))}let c=e.data.attributes;for(let d in c){let m=c[d],v;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);v=new bi(g,m.itemSize,m.offset,m.normalized)}else{let g=ro(m.type,m.array),p=m.isInstancedBufferAttribute?ai:ft;v=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),m.usage!==void 0&&v.setUsage(m.usage),o.setAttribute(d,v)}let l=e.data.morphAttributes;if(l)for(let d in l){let m=l[d],v=[];for(let g=0,p=m.length;g<p;g++){let _=m[g],y;if(_.isInterleavedBufferAttribute){let x=i(e.data,_.data);y=new bi(x,_.itemSize,_.offset,_.normalized)}else{let x=ro(_.type,_.array);y=new ft(x,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),v.push(y)}o.morphAttributes[d]=v}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let d=0,m=h.length;d!==m;++d){let v=h[d];o.addGroup(v.start,v.count,v.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new Yt().fromJSON(f)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},eh=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?ci.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new Ln(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(h){i!==void 0&&i(h),console.error("THREE:ObjectLoader: Can't parse "+e+".",h.message);return}let u=l.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(l,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?ci.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new Ln(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(l)}),a=this.parseTextures(e.textures,o),c=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,r,c,a,n),u=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,u),this.bindLightTargets(l),t!==void 0){let h=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){h=!0;break}h===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,a,o,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Ni().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new gr().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Cc;for(let r=0,o=e.length;r<o;r++){let a,c=e[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in Rg?a=Rg[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new Ec;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let c=e[o];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=Bi.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){let l=c,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(u)}else return c.data?{data:ro(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new Do(t);r=new Os(c),r.setCrossOrigin(this.crossOrigin);for(let l=0,u=e.length;l<u;l++){let h=e[l],f=h.url;if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new Zn(p.data,p.width,p.height)))}i[h.uuid]=new yi(d)}else{let d=a(h.url);i[h.uuid]=new yi(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:ro(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Os(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.url;if(Array.isArray(l)){let u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h],m=await r(d);m!==null&&(m instanceof HTMLImageElement?u.push(m):u.push(new Zn(m.data,m.width,m.height)))}n[c.uuid]=new yi(u)}else{let u=await r(c.url);n[c.uuid]=new yi(u)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let c=t[a.image],l=c.data,u;Array.isArray(l)?(u=new Ns,l.length===6&&(u.needsUpdate=!0)):(l&&l.data?u=new Zn:u=new kt,l&&(u.needsUpdate=!0)),u.source=c,u.uuid=a.uuid,a.name!==void 0&&(u.name=a.name),a.mapping!==void 0&&(u.mapping=n(a.mapping,sy)),a.channel!==void 0&&(u.channel=a.channel),a.offset!==void 0&&u.offset.fromArray(a.offset),a.repeat!==void 0&&u.repeat.fromArray(a.repeat),a.center!==void 0&&u.center.fromArray(a.center),a.rotation!==void 0&&(u.rotation=a.rotation),a.wrap!==void 0&&(u.wrapS=n(a.wrap[0],Lg),u.wrapT=n(a.wrap[1],Lg)),a.format!==void 0&&(u.format=a.format),a.internalFormat!==void 0&&(u.internalFormat=a.internalFormat),a.type!==void 0&&(u.type=a.type),a.colorSpace!==void 0&&(u.colorSpace=a.colorSpace),a.minFilter!==void 0&&(u.minFilter=n(a.minFilter,Dg)),a.magFilter!==void 0&&(u.magFilter=n(a.magFilter,Dg)),a.anisotropy!==void 0&&(u.anisotropy=a.anisotropy),a.flipY!==void 0&&(u.flipY=a.flipY),a.generateMipmaps!==void 0&&(u.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(u.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(u.compareFunction=a.compareFunction),a.userData!==void 0&&(u.userData=a.userData),i[a.uuid]=u}return i}parseObject(e,t,n,i,r){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function c(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function l(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let u,h;switch(e.type){case"Scene":o=new rs,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new me(e.background):o.background=l(e.background)),e.environment!==void 0&&(o.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Oa(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Fa(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new zt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new ls(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new Sc(e.color,e.intensity);break;case"DirectionalLight":o=new us(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Ri(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new wc(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Sr(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new bc(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Ac().fromJSON(e);break;case"SkinnedMesh":u=a(e.geometry),h=c(e.material),o=new mr(u,h),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":u=a(e.geometry),h=c(e.material),o=new vt(u,h);break;case"InstancedMesh":u=a(e.geometry),h=c(e.material);let f=e.count,d=e.instanceMatrix,m=e.instanceColor;o=new Mi(u,h,f),o.instanceMatrix=new ai(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new ai(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":u=a(e.geometry),h=c(e.material),o=new Va(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,h),o.geometry=u,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(v=>{let g=null,p=null;return v.boundingBox!==void 0&&(g=new Jt().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(p=new Yt().fromJSON(v.boundingSphere)),{...v,boundingBox:g,boundingSphere:p}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=l(e.matricesTexture.uuid),o._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new Yt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new Jt().fromJSON(e.boundingBox));break;case"LOD":o=new Ba;break;case"Line":o=new jn(a(e.geometry),c(e.material));break;case"LineLoop":o=new vr(a(e.geometry),c(e.material));break;case"LineSegments":o=new In(a(e.geometry),c(e.material));break;case"PointCloud":case"Points":o=new as(a(e.geometry),c(e.material));break;case"Sprite":o=new za(c(e.material));break;case"Group":o=new Rn;break;case"Bone":o=new Us;break;default:o=new ct}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,r))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(r[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let m=f[d],v=o.getObjectByProperty("uuid",m.object);v!==void 0&&o.addLevel(v,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new ct}})}},sy={UVMapping:Hc,CubeReflectionMapping:Hi,CubeRefractionMapping:hs,EquirectangularReflectionMapping:Bo,EquirectangularRefractionMapping:ko,CubeUVReflectionMapping:wr},Lg={RepeatWrapping:ri,ClampToEdgeWrapping:En,MirroredRepeatWrapping:Ps},Dg={NearestFilter:jt,NearestMipmapNearestFilter:Vo,NearestMipmapLinearFilter:fs,LinearFilter:Bt,LinearMipmapNearestFilter:Bs,LinearMipmapLinearFilter:Vn},id=new WeakMap,No=class extends an{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(id.has(o)===!0)i&&i(id.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),id.set(c,l),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Su,Uo=class{static getContext(){return Su===void 0&&(Su=new(window.AudioContext||window.webkitAudioContext)),Su}static setContext(e){Su=e}},th=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ln(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{let l=c.slice(0);Uo.getContext().decodeAudioData(l,function(h){t(h)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):console.error(c),r.manager.itemError(e)}}},Ng=new Ve,Ug=new Ve,Qs=new Ve,nh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new zt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new zt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Qs.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(or*t.fov*.5)/t.zoom,a,c;Ug.elements[12]=-i,Ng.elements[12]=i,a=-o*t.aspect+r,c=o*t.aspect+r,Qs.elements[0]=2*t.near/(c-a),Qs.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(Qs),a=-o*t.aspect-r,c=o*t.aspect-r,Qs.elements[0]=2*t.near/(c-a),Qs.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(Qs)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Ug),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Ng)}},Ic=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Pc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},er=new I,sd=new sn,ry=new I,tr=new I,nr=new I,ih=class extends ct{constructor(){super(),this.type="AudioListener",this.context=Uo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Pc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(er,sd,ry),tr.set(0,0,-1).applyQuaternion(sd),nr.set(0,1,0).applyQuaternion(sd),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(er.x,n),t.positionY.linearRampToValueAtTime(er.y,n),t.positionZ.linearRampToValueAtTime(er.z,n),t.forwardX.linearRampToValueAtTime(tr.x,n),t.forwardY.linearRampToValueAtTime(tr.y,n),t.forwardZ.linearRampToValueAtTime(tr.z,n),t.upX.linearRampToValueAtTime(nr.x,n),t.upY.linearRampToValueAtTime(nr.y,n),t.upZ.linearRampToValueAtTime(nr.z,n)}else t.setPosition(er.x,er.y,er.z),t.setOrientation(tr.x,tr.y,tr.z,nr.x,nr.y,nr.z)}},Lc=class extends ct{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},ir=new I,Fg=new sn,oy=new I,sr=new I,sh=class extends Lc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ir,Fg,oy),sr.set(0,0,1).applyQuaternion(Fg);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(ir.x,n),t.positionY.linearRampToValueAtTime(ir.y,n),t.positionZ.linearRampToValueAtTime(ir.z,n),t.orientationX.linearRampToValueAtTime(sr.x,n),t.orientationY.linearRampToValueAtTime(sr.y,n),t.orientationZ.linearRampToValueAtTime(sr.z,n)}else t.setPosition(ir.x,ir.y,ir.z),t.setOrientation(sr.x,sr.y,sr.z)}},rh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Dc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){sn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;sn.multiplyQuaternionsFlat(e,o,e,t,e,n),sn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},yp="\\[\\]\\.:\\/",ay=new RegExp("["+yp+"]","g"),_p="[^"+yp+"]",cy="[^"+yp.replace("\\.","")+"]",ly=/((?:WC+[\/:])*)/.source.replace("WC",_p),uy=/(WCOD+)?/.source.replace("WCOD",cy),hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_p),fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_p),dy=new RegExp("^"+ly+uy+hy+fy+"$"),py=["material","materials","bones","map"],xd=class{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ay,"")}static parseTrackName(e){let t=dy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);py.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=xd;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Yn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,c=e.length,l=this.nCachedObjects_;for(let u=0,h=arguments.length;u!==h;++u){let f=arguments[u],d=f.uuid,m=t[d];if(m===void 0){m=c++,t[d]=m,e.push(f);for(let v=0,g=o;v!==g;++v)r[v].push(new Mt(f,n[v],i[v]))}else if(m<l){a=e[m];let v=--l,g=e[v];t[g.uuid]=m,e[m]=g,t[d]=v,e[v]=f;for(let p=0,_=o;p!==_;++p){let y=r[p],x=y[v],M=y[m];y[m]=x,M===void 0&&(M=new Mt(f,n[p],i[p])),y[v]=M}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,u=t[l];if(u!==void 0&&u>=r){let h=r++,f=e[h];t[f.uuid]=u,e[u]=f,t[l]=h,e[h]=c;for(let d=0,m=i;d!==m;++d){let v=n[d],g=v[h],p=v[u];v[u]=g,v[h]=p}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,c=arguments.length;a!==c;++a){let l=arguments[a],u=l.uuid,h=t[u];if(h!==void 0)if(delete t[u],h<r){let f=--r,d=e[f],m=--o,v=e[m];t[d.uuid]=h,e[h]=d,t[v.uuid]=f,e[f]=v,e.pop();for(let g=0,p=i;g!==p;++g){let _=n[g],y=_[f],x=_[m];_[h]=y,_[f]=x,_.pop()}}else{let f=--o,d=e[f];f>0&&(t[d.uuid]=h),e[h]=d,e.pop();for(let m=0,v=i;m!==v;++m){let g=n[m];g[h]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,u=this.nCachedObjects_,h=new Array(l);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(h);for(let f=u,d=c.length;f!==d;++f){let m=c[f];h[f]=new Mt(m,e,t)}return h}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=e[a];t[l]=n,o[n]=c,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Nc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Es,endingEnd:Es};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Qd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Xh:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Sl:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===ep;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===$d){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Rs,i.endingEnd=Rs):(e?i.endingStart=this.zeroSlopeAtStart?Rs:Es:i.endingStart=ao,t?i.endingEnd=this.zeroSlopeAtEnd?Rs:Es:i.endingEnd=ao)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},my=new Float32Array(1),ah=class extends Kn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,m=u[d];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;m=new Dc(Mt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Po(new Float32Array(2),new Float32Array(2),1,my),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Bi.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Sl),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Nc(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Bi.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ch=class extends fo{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new hr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},lh=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},gy=0,uh=class extends Kn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:gy++}),this.name="",this.usage=lo,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},hh=class extends Ui{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},fh=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Og=new Ve,dh=class{constructor(e,t,n=0,i=1/0){this.ray=new ss(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Og.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Og),this}intersectObject(e,t=!0,n=[]){return yd(e,this,n,t),n.sort(zg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)yd(e[i],this,n,t);return n.sort(zg),n}};function zg(s,e){return s.distance-e.distance}function yd(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)yd(r[o],e,t,!0)}}var ph=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=vy.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function vy(){this._document.hidden===!1&&this.reset()}var mh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},gh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},vh=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},Bg=new Q,xh=class{constructor(e=new Q(1/0,1/0),t=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kg=new I,wu=new I,io=new I,so=new I,rd=new I,xy=new I,yy=new I,yh=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){kg.subVectors(e,this.start),wu.subVectors(this.end,this.start);let n=wu.dot(wu),r=wu.dot(kg)/n;return t&&(r=Ze(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=xy,n=yy){let i=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,u=e.end;io.subVectors(l,a),so.subVectors(u,c),rd.subVectors(a,c);let h=io.dot(io),f=so.dot(so),d=so.dot(rd);if(h<=i&&f<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(h<=i)r=0,o=d/f,o=Ze(o,0,1);else{let m=io.dot(rd);if(f<=i)o=0,r=Ze(-m/h,0,1);else{let v=io.dot(so),g=h*f-v*v;g!==0?r=Ze((v*d-m*f)/g,0,1):r=0,o=(v*r+d)/f,o<0?(o=0,r=Ze(-m/h,0,1)):o>1&&(o=1,r=Ze((v-m)/h,0,1))}}return t.copy(a).add(io.multiplyScalar(r)),n.copy(c).add(so.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Vg=new I,_h=class extends ct{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Ke,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){let l=o/c*Math.PI*2,u=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new Te(i,3));let r=new rn({fog:!1,toneMapped:!1});this.cone=new In(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Vg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Vg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ts=new I,Tu=new Ve,od=new Ve,bh=class extends In{constructor(e){let t=B0(e),n=new Ke,i=[],r=[];for(let l=0;l<t.length;l++){let u=t[l];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Te(i,3)),n.setAttribute("color",new Te(r,3));let o=new rn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new me(255),c=new me(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");od.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(Tu.multiplyMatrices(od,a.matrixWorld),Ts.setFromMatrixPosition(Tu),i.setXYZ(o,Ts.x,Ts.y,Ts.z),Tu.multiplyMatrices(od,a.parent.matrixWorld),Ts.setFromMatrixPosition(Tu),i.setXYZ(o+1,Ts.x,Ts.y,Ts.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function B0(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...B0(s.children[t]));return e}var Mh=class extends vt{constructor(e,t,n){let i=new Ro(t,4,2),r=new on({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},_y=new I,Hg=new me,Gg=new me,Sh=class extends ct{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Eo(t);i.rotateY(Math.PI*.5),this.material=new on({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new ft(o,3)),this.add(new vt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Hg.copy(this.light.color),Gg.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Hg:Gg;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(_y.setFromMatrixPosition(this.light.matrixWorld).negate())}},wh=class extends In{constructor(e=10,t=10,n=4473924,i=8947848){n=new me(n),i=new me(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let v=f===r?n:i;v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3}let u=new Ke;u.setAttribute("position",new Te(c,3)),u.setAttribute("color",new Te(l,3));let h=new rn({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Th=class extends In{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new me(r),o=new me(o);let a=[],c=[];if(t>1)for(let h=0;h<t;h++){let f=h/t*(Math.PI*2),d=Math.sin(f)*e,m=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,m);let v=h&1?r:o;c.push(v.r,v.g,v.b),c.push(v.r,v.g,v.b)}for(let h=0;h<n;h++){let f=h&1?r:o,d=e-e/n*h;for(let m=0;m<i;m++){let v=m/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d;a.push(g,0,p),c.push(f.r,f.g,f.b),v=(m+1)/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d,a.push(g,0,p),c.push(f.r,f.g,f.b)}}let l=new Ke;l.setAttribute("position",new Te(a,3)),l.setAttribute("color",new Te(c,3));let u=new rn({vertexColors:!0,toneMapped:!1});super(l,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Wg=new I,Au=new I,qg=new I,Ah=class extends ct{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Ke;i.setAttribute("position",new Te([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new rn({fog:!1,toneMapped:!1});this.lightPlane=new jn(i,r),this.add(this.lightPlane),i=new Ke,i.setAttribute("position",new Te([0,0,0,0,0,1],3)),this.targetLine=new jn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Wg.setFromMatrixPosition(this.light.matrixWorld),Au.setFromMatrixPosition(this.light.target.matrixWorld),qg.subVectors(Au,Wg),this.lightPlane.lookAt(Au),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Au),this.targetLine.scale.z=qg.length()}},Eu=new I,Xt=new dr,Eh=class extends In{constructor(e){let t=new Ke,n=new rn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,v){c(m),c(v)}function c(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new Te(i,3)),t.setAttribute("color",new Te(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let l=new me(16755200),u=new me(16711680),h=new me(43775),f=new me(16777215),d=new me(3355443);this.setColors(l,u,h,f,d)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if(Xt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===On)r=-1,o=1;else if(this.camera.coordinateSystem===cr)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Zt("c",t,e,Xt,0,0,r),Zt("t",t,e,Xt,0,0,o),Zt("n1",t,e,Xt,-n,-i,r),Zt("n2",t,e,Xt,n,-i,r),Zt("n3",t,e,Xt,-n,i,r),Zt("n4",t,e,Xt,n,i,r),Zt("f1",t,e,Xt,-n,-i,o),Zt("f2",t,e,Xt,n,-i,o),Zt("f3",t,e,Xt,-n,i,o),Zt("f4",t,e,Xt,n,i,o),Zt("u1",t,e,Xt,n*.7,i*1.1,r),Zt("u2",t,e,Xt,-n*.7,i*1.1,r),Zt("u3",t,e,Xt,0,i*2,r),Zt("cf1",t,e,Xt,-n,0,o),Zt("cf2",t,e,Xt,n,0,o),Zt("cf3",t,e,Xt,0,-i,o),Zt("cf4",t,e,Xt,0,i,o),Zt("cn1",t,e,Xt,-n,0,r),Zt("cn2",t,e,Xt,n,0,r),Zt("cn3",t,e,Xt,0,-i,r),Zt("cn4",t,e,Xt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Zt(s,e,t,n,i,r,o){Eu.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let c=t.getAttribute("position");for(let l=0,u=a.length;l<u;l++)c.setXYZ(a[l],Eu.x,Eu.y,Eu.z)}}var Ru=new Jt,Rh=class extends In{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Ke;r.setIndex(new ft(n,1)),r.setAttribute("position",new ft(i,3)),super(r,new rn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ru.setFromObject(this.object),Ru.isEmpty())return;let e=Ru.min,t=Ru.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Ch=class extends In{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ke;r.setIndex(new ft(n,1)),r.setAttribute("position",new Te(i,3)),super(r,new rn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},Ih=class extends jn{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Ke;o.setAttribute("position",new Te(r,3)),o.computeBoundingSphere(),super(o,new rn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new Ke;c.setAttribute("position",new Te(a,3)),c.computeBoundingSphere(),this.add(new vt(c,new on({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Xg=new I,Cu,ad,Ph=class extends ct{constructor(e=new I(0,0,1),t=new I(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Cu===void 0&&(Cu=new Ke,Cu.setAttribute("position",new Te([0,0,0,0,1,0],3)),ad=new _o(.5,1,5,1),ad.translate(0,-.5,0)),this.position.copy(t),this.line=new jn(Cu,new rn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new vt(ad,new on({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Xg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Xg,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Lh=class extends In{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ke;i.setAttribute("position",new Te(t,3)),i.setAttribute("color",new Te(n,3));let r=new rn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new me,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Dh=class{constructor(){this.type="ShapePath",this.color=new me,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new _r,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let _=[];for(let y=0,x=p.length;y<x;y++){let M=p[y],S=new Ni;S.curves=M.curves,_.push(S)}return _}function n(p,_){let y=_.length,x=!1;for(let M=y-1,S=0;S<y;M=S++){let T=_[M],R=_[S],w=R.x-T.x,b=R.y-T.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(T=_[S],w=-w,R=_[M],b=-b),p.y<T.y||p.y>R.y)continue;if(p.y===T.y){if(p.x===T.x)return!0}else{let E=b*(p.x-T.x)-w*(p.y-T.y);if(E===0)return!0;if(E<0)continue;x=!x}}else{if(p.y!==T.y)continue;if(R.x<=p.x&&p.x<=T.x||T.x<=p.x&&p.x<=R.x)return!0}}return x}let i=ii.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Ni,c.curves=a.curves,l.push(c),l;let u=!i(r[0].getPoints());u=e?!u:u;let h=[],f=[],d=[],m=0,v;f[m]=void 0,d[m]=[];for(let p=0,_=r.length;p<_;p++)a=r[p],v=a.getPoints(),o=i(v),o=e?!o:o,o?(!u&&f[m]&&m++,f[m]={s:new Ni,p:v},f[m].s.curves=a.curves,u&&m++,d[m]=[]):d[m].push({h:a,p:v[0]});if(!f[0])return t(r);if(f.length>1){let p=!1,_=0;for(let y=0,x=f.length;y<x;y++)h[y]=[];for(let y=0,x=f.length;y<x;y++){let M=d[y];for(let S=0;S<M.length;S++){let T=M[S],R=!0;for(let w=0;w<f.length;w++)n(T.p,f[w].p)&&(y!==w&&_++,R?(R=!1,h[w].push(T)):p=!0);R&&h[y].push(T)}}_>0&&p===!1&&(d=h)}let g;for(let p=0,_=f.length;p<_;p++){c=f[p].s,l.push(c),g=d[p];for(let y=0,x=g.length;y<x;y++)c.holes.push(g[y].h)}return l}},Nh=class extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function by(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function My(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Sy(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function jh(s,e,t,n){let i=wy(n);switch(t){case Gh:return s*e;case Xc:return s*e/i.components*i.byteLength;case Ho:return s*e/i.components*i.byteLength;case qh:return s*e*2/i.components*i.byteLength;case Yc:return s*e*2/i.components*i.byteLength;case Wh:return s*e*3/i.components*i.byteLength;case yn:return s*e*4/i.components*i.byteLength;case Zc:return s*e*4/i.components*i.byteLength;case Go:case Wo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qo:case Xo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Jc:case $c:return Math.max(s,16)*Math.max(e,8)/4;case Kc:case jc:return Math.max(s,8)*Math.max(e,8)/2;case Qc:case el:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ul:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case gl:case vl:case xl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yl:case _l:return Math.ceil(s/4)*Math.ceil(e/4)*8;case bl:case Ml:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wy(s){switch(s){case li:case Bh:return{byteLength:1,components:1};case Tr:case kh:case Ar:return{byteLength:2,components:1};case Wc:case qc:return{byteLength:2,components:4};case Gi:case Gc:case Cn:return{byteLength:4,components:1};case Vh:case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Uh=class{static contain(e,t){return by(e,t)}static cover(e,t){return My(e,t)}static fill(e){return Sy(e)}static getByteLength(e,t,n,i){return jh(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function l1(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ty(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let v=h[d];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Ay=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ey=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ry=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ly=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ny=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Uy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,By=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ky=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ky=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,o_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,x_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,__=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,w_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,T_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,E_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,W_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,t2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,l2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,u2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,h2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,d2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,m2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,y2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,w2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,L2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,N2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,k2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,W2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,X2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Y2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,J2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ib=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:Ay,alphahash_pars_fragment:Ey,alphamap_fragment:Ry,alphamap_pars_fragment:Cy,alphatest_fragment:Iy,alphatest_pars_fragment:Py,aomap_fragment:Ly,aomap_pars_fragment:Dy,batching_pars_vertex:Ny,batching_vertex:Uy,begin_vertex:Fy,beginnormal_vertex:Oy,bsdfs:zy,iridescence_fragment:By,bumpmap_pars_fragment:ky,clipping_planes_fragment:Vy,clipping_planes_pars_fragment:Hy,clipping_planes_pars_vertex:Gy,clipping_planes_vertex:Wy,color_fragment:qy,color_pars_fragment:Xy,color_pars_vertex:Yy,color_vertex:Zy,common:Ky,cube_uv_reflection_fragment:Jy,defaultnormal_vertex:jy,displacementmap_pars_vertex:$y,displacementmap_vertex:Qy,emissivemap_fragment:e_,emissivemap_pars_fragment:t_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:s_,envmap_common_pars_fragment:r_,envmap_pars_fragment:o_,envmap_pars_vertex:a_,envmap_physical_pars_fragment:x_,envmap_vertex:c_,fog_vertex:l_,fog_pars_vertex:u_,fog_fragment:h_,fog_pars_fragment:f_,gradientmap_pars_fragment:d_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:v_,lights_toon_fragment:y_,lights_toon_pars_fragment:__,lights_phong_fragment:b_,lights_phong_pars_fragment:M_,lights_physical_fragment:S_,lights_physical_pars_fragment:w_,lights_fragment_begin:T_,lights_fragment_maps:A_,lights_fragment_end:E_,logdepthbuf_fragment:R_,logdepthbuf_pars_fragment:C_,logdepthbuf_pars_vertex:I_,logdepthbuf_vertex:P_,map_fragment:L_,map_pars_fragment:D_,map_particle_fragment:N_,map_particle_pars_fragment:U_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:O_,morphinstance_vertex:z_,morphcolor_vertex:B_,morphnormal_vertex:k_,morphtarget_pars_vertex:V_,morphtarget_vertex:H_,normal_fragment_begin:G_,normal_fragment_maps:W_,normal_pars_fragment:q_,normal_pars_vertex:X_,normal_vertex:Y_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:j_,iridescence_pars_fragment:$_,opaque_fragment:Q_,packing:e2,premultiplied_alpha_fragment:t2,project_vertex:n2,dithering_fragment:i2,dithering_pars_fragment:s2,roughnessmap_fragment:r2,roughnessmap_pars_fragment:o2,shadowmap_pars_fragment:a2,shadowmap_pars_vertex:c2,shadowmap_vertex:l2,shadowmask_pars_fragment:u2,skinbase_vertex:h2,skinning_pars_vertex:f2,skinning_vertex:d2,skinnormal_vertex:p2,specularmap_fragment:m2,specularmap_pars_fragment:g2,tonemapping_fragment:v2,tonemapping_pars_fragment:x2,transmission_fragment:y2,transmission_pars_fragment:_2,uv_pars_fragment:b2,uv_pars_vertex:M2,uv_vertex:S2,worldpos_vertex:w2,background_vert:T2,background_frag:A2,backgroundCube_vert:E2,backgroundCube_frag:R2,cube_vert:C2,cube_frag:I2,depth_vert:P2,depth_frag:L2,distanceRGBA_vert:D2,distanceRGBA_frag:N2,equirect_vert:U2,equirect_frag:F2,linedashed_vert:O2,linedashed_frag:z2,meshbasic_vert:B2,meshbasic_frag:k2,meshlambert_vert:V2,meshlambert_frag:H2,meshmatcap_vert:G2,meshmatcap_frag:W2,meshnormal_vert:q2,meshnormal_frag:X2,meshphong_vert:Y2,meshphong_frag:Z2,meshphysical_vert:K2,meshphysical_frag:J2,meshtoon_vert:j2,meshtoon_frag:$2,points_vert:Q2,points_frag:eb,shadow_vert:tb,shadow_frag:nb,sprite_vert:ib,sprite_frag:sb},_e={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Ii={basic:{uniforms:Sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new me(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Sn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Sn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Sn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new me(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Sn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Sn([_e.points,_e.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Sn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Sn([_e.common,_e.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Sn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Sn([_e.sprite,_e.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Sn([_e.common,_e.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Sn([_e.lights,_e.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Ii.physical={uniforms:Sn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var $h={r:0,b:0,g:0},Pr=new zn,rb=new Ve;function ob(s,e,t,n,i,r,o){let a=new me(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,M=m(y);M===null?p(a,c):M&&M.isColor&&(p(M,1),x=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){let M=m(x);M&&(M.isCubeTexture||M.mapping===wr)?(u===void 0&&(u=new vt(new oi(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ir(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Pr.copy(x.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rb.makeRotationFromEuler(Pr)),u.material.toneMapped=lt.getTransfer(M.colorSpace)!==Tt,(h!==M||f!==M.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new vt(new Si(2,2),new _n({name:"BackgroundMaterial",uniforms:Ir(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=lt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB($h,pp(s)),n.buffers.color.setClear($h.r,$h.g,$h.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g,dispose:_}}function ab(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,E,D,N,O){let z=!1,W=h(N,D,E);r!==W&&(r=W,l(r.object)),z=d(b,N,D,O),z&&m(b,N,D,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(b,E,D,N),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,E,D){let N=D.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let z=O[E.id];z===void 0&&(z={},O[E.id]=z);let W=z[N];return W===void 0&&(W=f(c()),z[N]=W),W}function f(b){let E=[],D=[],N=[];for(let O=0;O<t;O++)E[O]=0,D[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,E,D,N){let O=r.attributes,z=E.attributes,W=0,Y=D.getAttributes();for(let F in Y)if(Y[F].location>=0){let ce=O[F],ge=z[F];if(ge===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor)),ce===void 0||ce.attribute!==ge||ge&&ce.data!==ge.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function m(b,E,D,N){let O={},z=E.attributes,W=0,Y=D.getAttributes();for(let F in Y)if(Y[F].location>=0){let ce=z[F];ce===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor));let ge={};ge.attribute=ce,ce&&ce.data&&(ge.data=ce.data),O[F]=ge,W++}r.attributes=O,r.attributesNum=W,r.index=N}function v(){let b=r.newAttributes;for(let E=0,D=b.length;E<D;E++)b[E]=0}function g(b){p(b,0)}function p(b,E){let D=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;D[b]=1,N[b]===0&&(s.enableVertexAttribArray(b),N[b]=1),O[b]!==E&&(s.vertexAttribDivisor(b,E),O[b]=E)}function _(){let b=r.newAttributes,E=r.enabledAttributes;for(let D=0,N=E.length;D<N;D++)E[D]!==b[D]&&(s.disableVertexAttribArray(D),E[D]=0)}function y(b,E,D,N,O,z,W){W===!0?s.vertexAttribIPointer(b,E,D,O,z):s.vertexAttribPointer(b,E,D,N,O,z)}function x(b,E,D,N){v();let O=N.attributes,z=D.getAttributes(),W=E.defaultAttributeValues;for(let Y in z){let F=z[Y];if(F.location>=0){let Z=O[Y];if(Z===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let ce=Z.normalized,ge=Z.itemSize,Xe=e.get(Z);if(Xe===void 0)continue;let st=Xe.buffer,xt=Xe.type,ht=Xe.bytesPerElement,j=xt===s.INT||xt===s.UNSIGNED_INT||Z.gpuType===Gc;if(Z.isInterleavedBufferAttribute){let oe=Z.data,Re=oe.stride,Be=Z.offset;if(oe.isInstancedInterleavedBuffer){for(let Le=0;Le<F.locationSize;Le++)p(F.location+Le,oe.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Le=0;Le<F.locationSize;Le++)g(F.location+Le);s.bindBuffer(s.ARRAY_BUFFER,st);for(let Le=0;Le<F.locationSize;Le++)y(F.location+Le,ge/F.locationSize,xt,ce,Re*ht,(Be+ge/F.locationSize*Le)*ht,j)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<F.locationSize;oe++)p(F.location+oe,Z.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<F.locationSize;oe++)g(F.location+oe);s.bindBuffer(s.ARRAY_BUFFER,st);for(let oe=0;oe<F.locationSize;oe++)y(F.location+oe,ge/F.locationSize,xt,ce,ge*ht,ge/F.locationSize*oe*ht,j)}}else if(W!==void 0){let ce=W[Y];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(F.location,ce);break;case 3:s.vertexAttrib3fv(F.location,ce);break;case 4:s.vertexAttrib4fv(F.location,ce);break;default:s.vertexAttrib1fv(F.location,ce)}}}}_()}function M(){R();for(let b in n){let E=n[b];for(let D in E){let N=E[D];for(let O in N)u(N[O].object),delete N[O];delete E[D]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let D in E){let N=E[D];for(let O in N)u(N[O].object),delete N[O];delete E[D]}delete n[b.id]}function T(b){for(let E in n){let D=n[E];if(D[b.id]===void 0)continue;let N=D[b.id];for(let O in N)u(N[O].object),delete N[O];delete D[b.id]}}function R(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function cb(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==yn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===Ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==li&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Cn&&!R)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:M,maxSamples:S}}function ub(s){let e=this,t=null,n=0,i=!1,r=!1,o=new vi,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,y=_*4,x=p.clippingState||null;c.value=x,x=u(m,f,y,d);for(let M=0;M!==y;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=d;y!==v;++y,x+=4)o.copy(h[y]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function hb(s){let e=new WeakMap;function t(o,a){return a===Bo?o.mapping=Hi:a===ko&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bo||a===ko)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ua(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ko=4,k0=[.125,.215,.35,.446,.526,.582],Nr=20,bp=new ls,V0=new me,Mp=null,Sp=0,wp=0,Tp=!1,Dr=(1+Math.sqrt(5))/2,Zo=1/Dr,H0=[new I(-Dr,Zo,0),new I(Dr,Zo,0),new I(-Zo,0,Dr),new I(Zo,0,Dr),new I(0,Dr,-Zo),new I(0,Dr,Zo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],fb=new I,Ur=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=fb}=r;Mp=this._renderer.getRenderTarget(),Sp=this._renderer.getActiveCubeFace(),wp=this._renderer.getActiveMipmapLevel(),Tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mp,Sp,wp),this._renderer.xr.enabled=Tp,e.scissorTest=!1,Qh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mp=this._renderer.getRenderTarget(),Sp=this._renderer.getActiveCubeFace(),wp=this._renderer.getActiveMipmapLevel(),Tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:Ar,format:yn,colorSpace:hn,depthBuffer:!1},i=G0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=db(r)),this._blurMaterial=pb(r,e,t)}return i}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,bp)}_sceneToCubeUV(e,t,n,i,r){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(V0),h.toneMapping=Vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let v=new on({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new vt(new oi,v),p=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(V0),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let M=this._cubeSize;Qh(i,x*M,y>2?M:0,M,M),h.setRenderTarget(i),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Hi||e.mapping===hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=q0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=W0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Qh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,bp)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=H0[(i-r-1)%H0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new vt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Nr-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):Nr;g>Nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Nr}`);let p=[],_=0;for(let T=0;T<Nr;++T){let R=T/v,w=Math.exp(-R*R/2);p.push(w),T===0?_+=w:T<g&&(_+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let x=this._sizeLods[i],M=3*x*(i>y-Ko?i-y+Ko:0),S=4*(this._cubeSize-x);Qh(t,M,S,3*x,2*x),c.setRenderTarget(t),c.render(h,bp)}};function db(s){let e=[],t=[],n=[],i=s,r=s-Ko+1+k0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ko?c=k0[o-s+Ko-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),y=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,R=S>2?0:-1,w=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];_.set(w,v*m*S),y.set(f,g*m*S);let b=[S,S,S,S,S,S];x.set(b,p*m*S)}let M=new Ke;M.setAttribute("position",new ft(_,v)),M.setAttribute("uv",new ft(y,g)),M.setAttribute("faceIndex",new ft(x,p)),e.push(M),i>Ko&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function G0(s,e,t){let n=new Jn(s,e,t);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function pb(s,e,t){let n=new Float32Array(Nr),i=new I(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function W0(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function q0(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Up(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function mb(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Bo||c===ko,u=c===Hi||c===hs;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ur(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Ur(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function gb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function vb(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){let M=_[y+0],S=_[y+1],T=_[y+2];f.push(M,S,S,T,T,M)}}else if(m!==void 0){let _=m.array;v=m.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let M=y+0,S=y+1,T=y+2;f.push(M,S,S,T,T,M)}}else return;let g=new(fp(f)?mo:po)(f,1);g.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function xb(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yb(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function _b(s,e,t){let n=new WeakMap,i=new yt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*M*4*h),T=new ur(S,x,M,h);T.type=Cn,T.needsUpdate=!0;let R=y*4;for(let b=0;b<h;b++){let E=g[b],D=p[b],N=_[b],O=x*M*4*b;for(let z=0;z<E.count;z++){let W=z*R;d===!0&&(i.fromBufferAttribute(E,z),S[O+W+0]=i.x,S[O+W+1]=i.y,S[O+W+2]=i.z,S[O+W+3]=0),m===!0&&(i.fromBufferAttribute(D,z),S[O+W+4]=i.x,S[O+W+5]=i.y,S[O+W+6]=i.z,S[O+W+7]=0),v===!0&&(i.fromBufferAttribute(N,z),S[O+W+8]=i.x,S[O+W+9]=i.y,S[O+W+10]=i.z,S[O+W+11]=N.itemSize===4?i.w:1)}}f={count:h,texture:T,size:new Q(x,M)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function bb(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var u1=new kt,X0=new vo(1,1),h1=new ur,f1=new hr,d1=new Ns,Y0=[],Z0=[],K0=new Float32Array(16),J0=new Float32Array(9),j0=new Float32Array(4);function jo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Y0[i];if(r===void 0&&(r=new Float32Array(i),Y0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function cn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function ln(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function tf(s,e){let t=Z0[e];t===void 0&&(t=new Int32Array(e),Z0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Mb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Sb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2fv(this.addr,e),ln(t,e)}}function wb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;s.uniform3fv(this.addr,e),ln(t,e)}}function Tb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4fv(this.addr,e),ln(t,e)}}function Ab(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;j0.set(n),s.uniformMatrix2fv(this.addr,!1,j0),ln(t,n)}}function Eb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;J0.set(n),s.uniformMatrix3fv(this.addr,!1,J0),ln(t,n)}}function Rb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;K0.set(n),s.uniformMatrix4fv(this.addr,!1,K0),ln(t,n)}}function Cb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ib(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2iv(this.addr,e),ln(t,e)}}function Pb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3iv(this.addr,e),ln(t,e)}}function Lb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4iv(this.addr,e),ln(t,e)}}function Db(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Nb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2uiv(this.addr,e),ln(t,e)}}function Ub(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3uiv(this.addr,e),ln(t,e)}}function Fb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4uiv(this.addr,e),ln(t,e)}}function Ob(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(X0.compareFunction=Zh,r=X0):r=u1,t.setTexture2D(e||r,i)}function zb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||f1,i)}function Bb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||d1,i)}function kb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||h1,i)}function Vb(s){switch(s){case 5126:return Mb;case 35664:return Sb;case 35665:return wb;case 35666:return Tb;case 35674:return Ab;case 35675:return Eb;case 35676:return Rb;case 5124:case 35670:return Cb;case 35667:case 35671:return Ib;case 35668:case 35672:return Pb;case 35669:case 35673:return Lb;case 5125:return Db;case 36294:return Nb;case 36295:return Ub;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return kb}}function Hb(s,e){s.uniform1fv(this.addr,e)}function Gb(s,e){let t=jo(e,this.size,2);s.uniform2fv(this.addr,t)}function Wb(s,e){let t=jo(e,this.size,3);s.uniform3fv(this.addr,t)}function qb(s,e){let t=jo(e,this.size,4);s.uniform4fv(this.addr,t)}function Xb(s,e){let t=jo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Yb(s,e){let t=jo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Zb(s,e){let t=jo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Kb(s,e){s.uniform1iv(this.addr,e)}function Jb(s,e){s.uniform2iv(this.addr,e)}function jb(s,e){s.uniform3iv(this.addr,e)}function $b(s,e){s.uniform4iv(this.addr,e)}function Qb(s,e){s.uniform1uiv(this.addr,e)}function eM(s,e){s.uniform2uiv(this.addr,e)}function tM(s,e){s.uniform3uiv(this.addr,e)}function nM(s,e){s.uniform4uiv(this.addr,e)}function iM(s,e,t){let n=this.cache,i=e.length,r=tf(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||u1,r[o])}function sM(s,e,t){let n=this.cache,i=e.length,r=tf(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||f1,r[o])}function rM(s,e,t){let n=this.cache,i=e.length,r=tf(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||d1,r[o])}function oM(s,e,t){let n=this.cache,i=e.length,r=tf(t,i);cn(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||h1,r[o])}function aM(s){switch(s){case 5126:return Hb;case 35664:return Gb;case 35665:return Wb;case 35666:return qb;case 35674:return Xb;case 35675:return Yb;case 35676:return Zb;case 5124:case 35670:return Kb;case 35667:case 35671:return Jb;case 35668:case 35672:return jb;case 35669:case 35673:return $b;case 5125:return Qb;case 36294:return eM;case 36295:return tM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return oM}}var Ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vb(t.type)}},Rp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aM(t.type)}},Cp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ap=/(\w+)(\])?(\[|\.)?/g;function $0(s,e){s.seq.push(e),s.map[e.id]=e}function cM(s,e,t){let n=s.name,i=n.length;for(Ap.lastIndex=0;;){let r=Ap.exec(n),o=Ap.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){$0(t,l===void 0?new Ep(a,s,e):new Rp(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Cp(a),$0(t,h)),t=h}}}var Jo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);cM(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Q0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var lM=37297,uM=0;function hM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var e1=new Qe;function fM(s){lt._getMatrix(e1,lt.workingColorSpace,s);let e=`mat3( ${e1.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case co:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function t1(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+hM(s.getShaderSource(e),a)}else return r}function dM(s,e){let t=fM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function pM(s,e){let t;switch(e){case Wd:t="Linear";break;case qd:t="Reinhard";break;case Xd:t="Cineon";break;case Yd:t="ACESFilmic";break;case Kd:t="AgX";break;case Jd:t="Neutral";break;case Zd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ef=new I;function mM(){lt.getLuminanceCoefficients(ef);let s=ef.x.toFixed(4),e=ef.y.toFixed(4),t=ef.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function vM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function wl(s){return s!==""}function n1(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function i1(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(s){return s.replace(yM,bM)}var _M=new Map;function bM(s,e){let t=ot[e];if(t===void 0){let n=_M.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ip(t)}var MM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s1(s){return s.replace(MM,SM)}function SM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function r1(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fo?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Sd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function TM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hi:case hs:e="ENVMAP_TYPE_CUBE";break;case wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function AM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case hs:e="ENVMAP_MODE_REFRACTION";break}return e}function EM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case zo:e="ENVMAP_BLENDING_MULTIPLY";break;case Hd:e="ENVMAP_BLENDING_MIX";break;case Gd:e="ENVMAP_BLENDING_ADD";break}return e}function RM(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function CM(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=wM(t),l=TM(t),u=AM(t),h=EM(t),f=RM(t),d=gM(t),m=vM(r),v=i.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wl).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wl).join(`
`),p.length>0&&(p+=`
`)):(g=[r1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),p=[r1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Vi?pM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,dM("linearToOutputTexel",t.outputColorSpace),mM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wl).join(`
`)),o=Ip(o),o=n1(o,t),o=i1(o,t),a=Ip(a),a=n1(a,t),a=i1(a,t),o=s1(o),a=s1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,x=_+p+a,M=Q0(i,i.VERTEX_SHADER,y),S=Q0(i,i.FRAGMENT_SHADER,x);i.attachShader(v,M),i.attachShader(v,S),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(E){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(v)||"",N=i.getShaderInfoLog(M)||"",O=i.getShaderInfoLog(S)||"",z=D.trim(),W=N.trim(),Y=O.trim(),F=!0,Z=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,M,S);else{let ce=t1(i,M,"vertex"),ge=t1(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+ce+`
`+ge)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(W===""||Y==="")&&(Z=!1);Z&&(E.diagnostics={runnable:F,programLog:z,vertexShader:{log:W,prefix:g},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(M),i.deleteShader(S),R=new Jo(i,v),w=xM(i,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,lM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=S,this}var IM=0,Pp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lp(e),t.set(e,n)),n}},Lp=class{constructor(e){this.id=IM++,this.code=e,this.usedTimes=0}};function PM(s,e,t,n,i,r,o){let a=new fr,c=new Pp,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,b,E,D,N){let O=D.fog,z=N.geometry,W=w.isMeshStandardMaterial?D.environment:null,Y=(w.isMeshStandardMaterial?t:e).get(w.envMap||W),F=Y&&Y.mapping===wr?Y.image.height:null,Z=m[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ce=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ge=ce!==void 0?ce.length:0,Xe=0;z.morphAttributes.position!==void 0&&(Xe=1),z.morphAttributes.normal!==void 0&&(Xe=2),z.morphAttributes.color!==void 0&&(Xe=3);let st,xt,ht,j;if(Z){let wt=Ii[Z];st=wt.vertexShader,xt=wt.fragmentShader}else st=w.vertexShader,xt=w.fragmentShader,c.update(w),ht=c.getVertexShaderID(w),j=c.getFragmentShaderID(w);let oe=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Be=N.isInstancedMesh===!0,Le=N.isBatchedMesh===!0,pt=!!w.map,Dt=!!w.matcap,U=!!Y,re=!!w.aoMap,ne=!!w.lightMap,ee=!!w.bumpMap,$=!!w.normalMap,ve=!!w.displacementMap,le=!!w.emissiveMap,xe=!!w.metalnessMap,tt=!!w.roughnessMap,et=w.anisotropy>0,P=w.clearcoat>0,A=w.dispersion>0,G=w.iridescence>0,K=w.sheen>0,se=w.transmission>0,J=et&&!!w.anisotropyMap,Fe=P&&!!w.clearcoatMap,pe=P&&!!w.clearcoatNormalMap,De=P&&!!w.clearcoatRoughnessMap,Ne=G&&!!w.iridescenceMap,ue=G&&!!w.iridescenceThicknessMap,we=K&&!!w.sheenColorMap,je=K&&!!w.sheenRoughnessMap,Oe=!!w.specularMap,be=!!w.specularColorMap,rt=!!w.specularIntensityMap,B=se&&!!w.transmissionMap,de=se&&!!w.thicknessMap,ye=!!w.gradientMap,Ce=!!w.alphaMap,he=w.alphaTest>0,ie=!!w.alphaHash,Ue=!!w.extensions,nt=Vi;w.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(nt=s.toneMapping);let Nt={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:st,fragmentShader:xt,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:j,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Le,batchingColor:Le&&N._colorsTexture!==null,instancing:Be,instancingColor:Be&&N.instanceColor!==null,instancingMorph:Be&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:hn,alphaToCoverage:!!w.alphaToCoverage,map:pt,matcap:Dt,envMap:U,envMapMode:U&&Y.mapping,envMapCubeUVHeight:F,aoMap:re,lightMap:ne,bumpMap:ee,normalMap:$,displacementMap:f&&ve,emissiveMap:le,normalMapObjectSpace:$&&w.normalMapType===ip,normalMapTangentSpace:$&&w.normalMapType===ds,metalnessMap:xe,roughnessMap:tt,anisotropy:et,anisotropyMap:J,clearcoat:P,clearcoatMap:Fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:De,dispersion:A,iridescence:G,iridescenceMap:Ne,iridescenceThicknessMap:ue,sheen:K,sheenColorMap:we,sheenRoughnessMap:je,specularMap:Oe,specularColorMap:be,specularIntensityMap:rt,transmission:se,transmissionMap:B,thicknessMap:de,gradientMap:ye,opaque:w.transparent===!1&&w.blending===Cs&&w.alphaToCoverage===!1,alphaMap:Ce,alphaTest:he,alphaHash:ie,combine:w.combine,mapUv:pt&&v(w.map.channel),aoMapUv:re&&v(w.aoMap.channel),lightMapUv:ne&&v(w.lightMap.channel),bumpMapUv:ee&&v(w.bumpMap.channel),normalMapUv:$&&v(w.normalMap.channel),displacementMapUv:ve&&v(w.displacementMap.channel),emissiveMapUv:le&&v(w.emissiveMap.channel),metalnessMapUv:xe&&v(w.metalnessMap.channel),roughnessMapUv:tt&&v(w.roughnessMap.channel),anisotropyMapUv:J&&v(w.anisotropyMap.channel),clearcoatMapUv:Fe&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:je&&v(w.sheenRoughnessMap.channel),specularMapUv:Oe&&v(w.specularMap.channel),specularColorMapUv:be&&v(w.specularColorMap.channel),specularIntensityMapUv:rt&&v(w.specularIntensityMap.channel),transmissionMapUv:B&&v(w.transmissionMap.channel),thicknessMapUv:de&&v(w.thicknessMap.channel),alphaMapUv:Ce&&v(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($||et),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(pt||Ce),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Xe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:pt&&w.map.isVideoTexture===!0&&lt.getTransfer(w.map.colorSpace)===Tt,decodeVideoTextureEmissive:le&&w.emissiveMap.isVideoTexture===!0&&lt.getTransfer(w.emissiveMap.colorSpace)===Tt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Mn,flipSided:w.side===fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ue&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&w.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)b.push(E),b.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(_(b,w),y(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let b=m[w.type],E;if(b){let D=Ii[b];E=mp.clone(D.uniforms)}else E=w.uniforms;return E}function M(w,b){let E;for(let D=0,N=u.length;D<N;D++){let O=u[D];if(O.cacheKey===b){E=O,++E.usedTimes;break}}return E===void 0&&(E=new CM(s,b,w,r),u.push(E)),E}function S(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function T(w){c.remove(w)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:R}}function LM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function DM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function o1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function a1(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,m,v,g){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function a(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||DM),n.length>1&&n.sort(f||o1),i.length>1&&i.sort(f||o1)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function NM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new a1,s.set(n,[o])):i>=r.length?(o=new a1,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function UM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new me};break;case"SpotLight":t={position:new I,direction:new I,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function FM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var OM=0;function zM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function BM(s){let e=new UM,t=FM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new Ve,o=new Ve;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,y=0,x=0,M=0,S=0,T=0;l.sort(zM);for(let w=0,b=l.length;w<b;w++){let E=l[w],D=E.color,N=E.intensity,O=E.distance,z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=D.r*N,h+=D.g*N,f+=D.b*N;else if(E.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(E.sh.coefficients[W],N);T++}else if(E.isDirectionalLight){let W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let Y=E.shadow,F=t.get(E);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=E.shadow.matrix,_++}n.directional[d]=W,d++}else if(E.isSpotLight){let W=e.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(D).multiplyScalar(N),W.distance=O,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,n.spot[v]=W;let Y=E.shadow;if(E.map&&(n.spotLightMap[M]=E.map,M++,Y.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[v]=Y.matrix,E.castShadow){let F=t.get(E);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=z,x++}v++}else if(E.isRectAreaLight){let W=e.get(E);W.color.copy(D).multiplyScalar(N),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=W,g++}else if(E.isPointLight){let W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity),W.distance=E.distance,W.decay=E.decay,E.castShadow){let Y=E.shadow,F=t.get(E);F.shadowIntensity=Y.intensity,F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,F.shadowCameraNear=Y.camera.near,F.shadowCameraFar=Y.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=E.shadow.matrix,y++}n.point[m]=W,m++}else if(E.isHemisphereLight){let W=e.get(E);W.skyColor.copy(E.color).multiplyScalar(N),W.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,R.directionalLength=d,R.pointLength=m,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=T,n.version=OM++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),h++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function c1(s){let e=new BM(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function kM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new c1(s),e.set(i,[a])):r>=o.length?(a=new c1(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var VM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function GM(s,e,t){let n=new os,i=new Q,r=new Q,o=new yt,a=new Co({depthPacking:np}),c=new Io,l={},u=t.maxTextureSize,h={[si]:fn,[fn]:si,[Mn]:Mn},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:VM,fragmentShader:HM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ke;m.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new vt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fo;let p=this.type;this.render=function(S,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=s.getRenderTarget(),b=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ki),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==Ci&&this.type===Ci,O=p===Ci&&this.type!==Ci;for(let z=0,W=S.length;z<W;z++){let Y=S[z],F=Y.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let Z=F.getFrameExtents();if(i.multiply(Z),r.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Z.x),i.x=r.x*Z.x,F.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Z.y),i.y=r.y*Z.y,F.mapSize.y=r.y)),F.map===null||N===!0||O===!0){let ge=this.type!==Ci?{minFilter:jt,magFilter:jt}:{};F.map!==null&&F.map.dispose(),F.map=new Jn(i.x,i.y,ge),F.map.texture.name=Y.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let ce=F.getViewportCount();for(let ge=0;ge<ce;ge++){let Xe=F.getViewport(ge);o.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),D.viewport(o),F.updateMatrices(Y,ge),n=F.getFrustum(),x(T,R,F.camera,Y,this.type)}F.isPointLightShadow!==!0&&this.type===Ci&&_(F,R),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,b,E)};function _(S,T){let R=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Jn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,R,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,R,d,v,null)}function y(S,T,R,w){let b=null,E=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)b=E;else if(b=R.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=b.uuid,N=T.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let z=O[N];z===void 0&&(z=b.clone(),O[N]=z,T.addEventListener("dispose",M)),b=z}if(b.visible=T.visible,b.wireframe=T.wireframe,w===Ci?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=s.properties.get(b);D.light=R}return b}function x(S,T,R,w,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Ci)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let N=e.update(S),O=S.material;if(Array.isArray(O)){let z=N.groups;for(let W=0,Y=z.length;W<Y;W++){let F=z[W],Z=O[F.materialIndex];if(Z&&Z.visible){let ce=y(S,Z,w,b);S.onBeforeShadow(s,S,T,R,N,ce,F),s.renderBufferDirect(R,null,N,ce,S,F),S.onAfterShadow(s,S,T,R,N,ce,F)}}}else if(O.visible){let z=y(S,O,w,b);S.onBeforeShadow(s,S,T,R,N,z,null),s.renderBufferDirect(R,null,N,z,S,null),S.onAfterShadow(s,S,T,R,N,z,null)}}let D=S.children;for(let N=0,O=D.length;N<O;N++)x(D[N],T,R,w,b)}function M(S){S.target.removeEventListener("dispose",M);for(let R in l){let w=l[R],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var WM={[Uc]:Fc,[Oc]:kc,[zc]:Vc,[Is]:Bc,[Fc]:Uc,[kc]:Oc,[Vc]:zc,[Bc]:Is};function qM(s,e){function t(){let B=!1,de=new yt,ye=null,Ce=new yt(0,0,0,0);return{setMask:function(he){ye!==he&&!B&&(s.colorMask(he,he,he,he),ye=he)},setLocked:function(he){B=he},setClear:function(he,ie,Ue,nt,Nt){Nt===!0&&(he*=nt,ie*=nt,Ue*=nt),de.set(he,ie,Ue,nt),Ce.equals(de)===!1&&(s.clearColor(he,ie,Ue,nt),Ce.copy(de))},reset:function(){B=!1,ye=null,Ce.set(-1,0,0,0)}}}function n(){let B=!1,de=!1,ye=null,Ce=null,he=null;return{setReversed:function(ie){if(de!==ie){let Ue=e.get("EXT_clip_control");ie?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),de=ie;let nt=he;he=null,this.setClear(nt)}},getReversed:function(){return de},setTest:function(ie){ie?oe(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(ie){ye!==ie&&!B&&(s.depthMask(ie),ye=ie)},setFunc:function(ie){if(de&&(ie=WM[ie]),Ce!==ie){switch(ie){case Uc:s.depthFunc(s.NEVER);break;case Fc:s.depthFunc(s.ALWAYS);break;case Oc:s.depthFunc(s.LESS);break;case Is:s.depthFunc(s.LEQUAL);break;case zc:s.depthFunc(s.EQUAL);break;case Bc:s.depthFunc(s.GEQUAL);break;case kc:s.depthFunc(s.GREATER);break;case Vc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=ie}},setLocked:function(ie){B=ie},setClear:function(ie){he!==ie&&(de&&(ie=1-ie),s.clearDepth(ie),he=ie)},reset:function(){B=!1,ye=null,Ce=null,he=null,de=!1}}}function i(){let B=!1,de=null,ye=null,Ce=null,he=null,ie=null,Ue=null,nt=null,Nt=null;return{setTest:function(wt){B||(wt?oe(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(wt){de!==wt&&!B&&(s.stencilMask(wt),de=wt)},setFunc:function(wt,Zi,Pi){(ye!==wt||Ce!==Zi||he!==Pi)&&(s.stencilFunc(wt,Zi,Pi),ye=wt,Ce=Zi,he=Pi)},setOp:function(wt,Zi,Pi){(ie!==wt||Ue!==Zi||nt!==Pi)&&(s.stencilOp(wt,Zi,Pi),ie=wt,Ue=Zi,nt=Pi)},setLocked:function(wt){B=wt},setClear:function(wt){Nt!==wt&&(s.clearStencil(wt),Nt=wt)},reset:function(){B=!1,de=null,ye=null,Ce=null,he=null,ie=null,Ue=null,nt=null,Nt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,M=null,S=null,T=new me(0,0,0),R=0,w=!1,b=null,E=null,D=null,N=null,O=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Y=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=Y>=1):F.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=Y>=2);let Z=null,ce={},ge=s.getParameter(s.SCISSOR_BOX),Xe=s.getParameter(s.VIEWPORT),st=new yt().fromArray(ge),xt=new yt().fromArray(Xe);function ht(B,de,ye,Ce){let he=new Uint8Array(4),ie=s.createTexture();s.bindTexture(B,ie),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<ye;Ue++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(de+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return ie}let j={};j[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(s.DEPTH_TEST),o.setFunc(Is),ee(!1),$(Fh),oe(s.CULL_FACE),re(ki);function oe(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function Re(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function Be(B,de){return h[B]!==de?(s.bindFramebuffer(B,de),h[B]=de,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=de),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=de),!0):!1}function Le(B,de){let ye=d,Ce=!1;if(B){ye=f.get(de),ye===void 0&&(ye=[],f.set(de,ye));let he=B.textures;if(ye.length!==he.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let ie=0,Ue=he.length;ie<Ue;ie++)ye[ie]=s.COLOR_ATTACHMENT0+ie;ye.length=he.length,Ce=!0}}else ye[0]!==s.BACK&&(ye[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(ye)}function pt(B){return m!==B?(s.useProgram(B),m=B,!0):!1}let Dt={[is]:s.FUNC_ADD,[Td]:s.FUNC_SUBTRACT,[Ad]:s.FUNC_REVERSE_SUBTRACT};Dt[Ed]=s.MIN,Dt[Rd]=s.MAX;let U={[Cd]:s.ZERO,[Id]:s.ONE,[Pd]:s.SRC_COLOR,[Pa]:s.SRC_ALPHA,[Od]:s.SRC_ALPHA_SATURATE,[Ud]:s.DST_COLOR,[Dd]:s.DST_ALPHA,[Ld]:s.ONE_MINUS_SRC_COLOR,[La]:s.ONE_MINUS_SRC_ALPHA,[Fd]:s.ONE_MINUS_DST_COLOR,[Nd]:s.ONE_MINUS_DST_ALPHA,[zd]:s.CONSTANT_COLOR,[Bd]:s.ONE_MINUS_CONSTANT_COLOR,[kd]:s.CONSTANT_ALPHA,[Vd]:s.ONE_MINUS_CONSTANT_ALPHA};function re(B,de,ye,Ce,he,ie,Ue,nt,Nt,wt){if(B===ki){v===!0&&(Re(s.BLEND),v=!1);return}if(v===!1&&(oe(s.BLEND),v=!0),B!==wd){if(B!==g||wt!==w){if((p!==is||x!==is)&&(s.blendEquation(s.FUNC_ADD),p=is,x=is),wt)switch(B){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oo:s.blendFunc(s.ONE,s.ONE);break;case Oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,y=null,M=null,S=null,T.set(0,0,0),R=0,g=B,w=wt}return}he=he||de,ie=ie||ye,Ue=Ue||Ce,(de!==p||he!==x)&&(s.blendEquationSeparate(Dt[de],Dt[he]),p=de,x=he),(ye!==_||Ce!==y||ie!==M||Ue!==S)&&(s.blendFuncSeparate(U[ye],U[Ce],U[ie],U[Ue]),_=ye,y=Ce,M=ie,S=Ue),(nt.equals(T)===!1||Nt!==R)&&(s.blendColor(nt.r,nt.g,nt.b,Nt),T.copy(nt),R=Nt),g=B,w=!1}function ne(B,de){B.side===Mn?Re(s.CULL_FACE):oe(s.CULL_FACE);let ye=B.side===fn;de&&(ye=!ye),ee(ye),B.blending===Cs&&B.transparent===!1?re(ki):re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ce=B.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),le(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function ee(B){b!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),b=B)}function $(B){B!==bd?(oe(s.CULL_FACE),B!==E&&(B===Fh?s.cullFace(s.BACK):B===Md?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),E=B}function ve(B){B!==D&&(W&&s.lineWidth(B),D=B)}function le(B,de,ye){B?(oe(s.POLYGON_OFFSET_FILL),(N!==de||O!==ye)&&(s.polygonOffset(de,ye),N=de,O=ye)):Re(s.POLYGON_OFFSET_FILL)}function xe(B){B?oe(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function tt(B){B===void 0&&(B=s.TEXTURE0+z-1),Z!==B&&(s.activeTexture(B),Z=B)}function et(B,de,ye){ye===void 0&&(Z===null?ye=s.TEXTURE0+z-1:ye=Z);let Ce=ce[ye];Ce===void 0&&(Ce={type:void 0,texture:void 0},ce[ye]=Ce),(Ce.type!==B||Ce.texture!==de)&&(Z!==ye&&(s.activeTexture(ye),Z=ye),s.bindTexture(B,de||j[B]),Ce.type=B,Ce.texture=de)}function P(){let B=ce[Z];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(B){st.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function je(B){xt.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),xt.copy(B))}function Oe(B,de){let ye=l.get(de);ye===void 0&&(ye=new WeakMap,l.set(de,ye));let Ce=ye.get(B);Ce===void 0&&(Ce=s.getUniformBlockIndex(de,B.name),ye.set(B,Ce))}function be(B,de){let Ce=l.get(de).get(B);c.get(de)!==Ce&&(s.uniformBlockBinding(de,Ce,B.__bindingPointIndex),c.set(de,Ce))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Z=null,ce={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,M=null,S=null,T=new me(0,0,0),R=0,w=!1,b=null,E=null,D=null,N=null,O=null,st.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Re,bindFramebuffer:Be,drawBuffers:Le,useProgram:pt,setBlending:re,setMaterial:ne,setFlipSided:ee,setCullFace:$,setLineWidth:ve,setPolygonOffset:le,setScissorTest:xe,activeTexture:tt,bindTexture:et,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:Ne,texImage3D:ue,updateUBOMapping:Oe,uniformBlockBinding:be,texStorage2D:pe,texStorage3D:De,texSubImage2D:K,texSubImage3D:se,compressedTexSubImage2D:J,compressedTexSubImage3D:Fe,scissor:we,viewport:je,reset:rt}}function XM(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Q,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return d?new OffscreenCanvas(P,A):uo("canvas")}function v(P,A,G){let K=1,se=et(P);if((se.width>G||se.height>G)&&(K=G/Math.max(se.width,se.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(K*se.width),Fe=Math.floor(K*se.height);h===void 0&&(h=m(J,Fe));let pe=A?m(J,Fe):h;return pe.width=J,pe.height=Fe,pe.getContext("2d").drawImage(P,0,0,J,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+J+"x"+Fe+")."),pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,A,G,K,se=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=A;if(A===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8)),A===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),A===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8)),A===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),A===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),A===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),A===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),A===s.RGBA){let Fe=se?co:lt.getTransfer(K);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=Fe===Tt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(P,A){let G;return P?A===null||A===Gi||A===Er?G=s.DEPTH24_STENCIL8:A===Cn?G=s.DEPTH32F_STENCIL8:A===Tr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gi||A===Er?G=s.DEPTH_COMPONENT24:A===Cn?G=s.DEPTH_COMPONENT32F:A===Tr&&(G=s.DEPTH_COMPONENT16),G}function M(P,A){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==jt&&P.minFilter!==Bt?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function S(P){let A=P.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&u.delete(A)}function T(P){let A=P.target;A.removeEventListener("dispose",T),b(A)}function R(P){let A=n.get(P);if(A.__webglInit===void 0)return;let G=P.source,K=f.get(G);if(K){let se=K[A.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(P),Object.keys(K).length===0&&f.delete(G)}n.remove(P)}function w(P){let A=n.get(P);s.deleteTexture(A.__webglTexture);let G=P.source,K=f.get(G);delete K[A.__cacheKey],o.memory.textures--}function b(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let se=0;se<A.__webglFramebuffer[K].length;se++)s.deleteFramebuffer(A.__webglFramebuffer[K][se]);else s.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)s.deleteFramebuffer(A.__webglFramebuffer[K]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=P.textures;for(let K=0,se=G.length;K<se;K++){let J=n.get(G[K]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(P)}let E=0;function D(){E=0}function N(){let P=E;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),E+=1,P}function O(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function z(P,A){let G=n.get(P);if(P.isVideoTexture&&xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,P,A);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+A)}function W(P,A){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+A)}function Y(P,A){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){j(G,P,A);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+A)}function F(P,A){let G=n.get(P);if(P.version>0&&G.__version!==P.version){oe(G,P,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+A)}let Z={[ri]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[Ps]:s.MIRRORED_REPEAT},ce={[jt]:s.NEAREST,[Vo]:s.NEAREST_MIPMAP_NEAREST,[fs]:s.NEAREST_MIPMAP_LINEAR,[Bt]:s.LINEAR,[Bs]:s.LINEAR_MIPMAP_NEAREST,[Vn]:s.LINEAR_MIPMAP_LINEAR},ge={[sp]:s.NEVER,[up]:s.ALWAYS,[rp]:s.LESS,[Zh]:s.LEQUAL,[op]:s.EQUAL,[lp]:s.GEQUAL,[ap]:s.GREATER,[cp]:s.NOTEQUAL};function Xe(P,A){if(A.type===Cn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Bt||A.magFilter===Bs||A.magFilter===fs||A.magFilter===Vn||A.minFilter===Bt||A.minFilter===Bs||A.minFilter===fs||A.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Z[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Z[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Z[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ce[A.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ce[A.minFilter]),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ge[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===jt||A.minFilter!==fs&&A.minFilter!==Vn||A.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function st(P,A){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",S));let K=A.source,se=f.get(K);se===void 0&&(se={},f.set(K,se));let J=O(A);if(J!==P.__cacheKey){se[J]===void 0&&(se[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[J].usedTimes++;let Fe=se[P.__cacheKey];Fe!==void 0&&(se[P.__cacheKey].usedTimes--,Fe.usedTimes===0&&w(A)),P.__cacheKey=J,P.__webglTexture=se[J].texture}return G}function xt(P,A,G){return Math.floor(Math.floor(P/G)/A)}function ht(P,A,G,K){let J=P.updateRanges;if(J.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,G,K,A.data);else{J.sort((ue,we)=>ue.start-we.start);let Fe=0;for(let ue=1;ue<J.length;ue++){let we=J[Fe],je=J[ue],Oe=we.start+we.count,be=xt(je.start,A.width,4),rt=xt(we.start,A.width,4);je.start<=Oe+1&&be===rt&&xt(je.start+je.count-1,A.width,4)===be?we.count=Math.max(we.count,je.start+je.count-we.start):(++Fe,J[Fe]=je)}J.length=Fe+1;let pe=s.getParameter(s.UNPACK_ROW_LENGTH),De=s.getParameter(s.UNPACK_SKIP_PIXELS),Ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let ue=0,we=J.length;ue<we;ue++){let je=J[ue],Oe=Math.floor(je.start/4),be=Math.ceil(je.count/4),rt=Oe%A.width,B=Math.floor(Oe/A.width),de=be,ye=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,rt,B,de,ye,G,K,A.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,pe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,De),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function j(P,A,G){let K=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=s.TEXTURE_3D);let se=st(P,A),J=A.source;t.bindTexture(K,P.__webglTexture,s.TEXTURE0+G);let Fe=n.get(J);if(J.version!==Fe.__version||se===!0){t.activeTexture(s.TEXTURE0+G);let pe=lt.getPrimaries(lt.workingColorSpace),De=A.colorSpace===Wi?null:lt.getPrimaries(A.colorSpace),Ne=A.colorSpace===Wi||pe===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ue=v(A.image,!1,i.maxTextureSize);ue=tt(A,ue);let we=r.convert(A.format,A.colorSpace),je=r.convert(A.type),Oe=y(A.internalFormat,we,je,A.colorSpace,A.isVideoTexture);Xe(K,A);let be,rt=A.mipmaps,B=A.isVideoTexture!==!0,de=Fe.__version===void 0||se===!0,ye=J.dataReady,Ce=M(A,ue);if(A.isDepthTexture)Oe=x(A.format===Rr,A.type),de&&(B?t.texStorage2D(s.TEXTURE_2D,1,Oe,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,Oe,ue.width,ue.height,0,we,je,null));else if(A.isDataTexture)if(rt.length>0){B&&de&&t.texStorage2D(s.TEXTURE_2D,Ce,Oe,rt[0].width,rt[0].height);for(let he=0,ie=rt.length;he<ie;he++)be=rt[he],B?ye&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,be.width,be.height,we,je,be.data):t.texImage2D(s.TEXTURE_2D,he,Oe,be.width,be.height,0,we,je,be.data);A.generateMipmaps=!1}else B?(de&&t.texStorage2D(s.TEXTURE_2D,Ce,Oe,ue.width,ue.height),ye&&ht(A,ue,we,je)):t.texImage2D(s.TEXTURE_2D,0,Oe,ue.width,ue.height,0,we,je,ue.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Oe,rt[0].width,rt[0].height,ue.depth);for(let he=0,ie=rt.length;he<ie;he++)if(be=rt[he],A.format!==yn)if(we!==null)if(B){if(ye)if(A.layerUpdates.size>0){let Ue=jh(be.width,be.height,A.format,A.type);for(let nt of A.layerUpdates){let Nt=be.data.subarray(nt*Ue/be.data.BYTES_PER_ELEMENT,(nt+1)*Ue/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,nt,be.width,be.height,1,we,Nt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,be.width,be.height,ue.depth,we,be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,Oe,be.width,be.height,ue.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,be.width,be.height,ue.depth,we,je,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,Oe,be.width,be.height,ue.depth,0,we,je,be.data)}else{B&&de&&t.texStorage2D(s.TEXTURE_2D,Ce,Oe,rt[0].width,rt[0].height);for(let he=0,ie=rt.length;he<ie;he++)be=rt[he],A.format!==yn?we!==null?B?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,be.width,be.height,we,be.data):t.compressedTexImage2D(s.TEXTURE_2D,he,Oe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ye&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,be.width,be.height,we,je,be.data):t.texImage2D(s.TEXTURE_2D,he,Oe,be.width,be.height,0,we,je,be.data)}else if(A.isDataArrayTexture)if(B){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Oe,ue.width,ue.height,ue.depth),ye)if(A.layerUpdates.size>0){let he=jh(ue.width,ue.height,A.format,A.type);for(let ie of A.layerUpdates){let Ue=ue.data.subarray(ie*he/ue.data.BYTES_PER_ELEMENT,(ie+1)*he/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,ue.width,ue.height,1,we,je,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,we,je,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,ue.width,ue.height,ue.depth,0,we,je,ue.data);else if(A.isData3DTexture)B?(de&&t.texStorage3D(s.TEXTURE_3D,Ce,Oe,ue.width,ue.height,ue.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,we,je,ue.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,ue.width,ue.height,ue.depth,0,we,je,ue.data);else if(A.isFramebufferTexture){if(de)if(B)t.texStorage2D(s.TEXTURE_2D,Ce,Oe,ue.width,ue.height);else{let he=ue.width,ie=ue.height;for(let Ue=0;Ue<Ce;Ue++)t.texImage2D(s.TEXTURE_2D,Ue,Oe,he,ie,0,we,je,null),he>>=1,ie>>=1}}else if(rt.length>0){if(B&&de){let he=et(rt[0]);t.texStorage2D(s.TEXTURE_2D,Ce,Oe,he.width,he.height)}for(let he=0,ie=rt.length;he<ie;he++)be=rt[he],B?ye&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,we,je,be):t.texImage2D(s.TEXTURE_2D,he,Oe,we,je,be);A.generateMipmaps=!1}else if(B){if(de){let he=et(ue);t.texStorage2D(s.TEXTURE_2D,Ce,Oe,he.width,he.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,je,ue)}else t.texImage2D(s.TEXTURE_2D,0,Oe,we,je,ue);g(A)&&p(K),Fe.__version=J.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function oe(P,A,G){if(A.image.length!==6)return;let K=st(P,A),se=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);let J=n.get(se);if(se.version!==J.__version||K===!0){t.activeTexture(s.TEXTURE0+G);let Fe=lt.getPrimaries(lt.workingColorSpace),pe=A.colorSpace===Wi?null:lt.getPrimaries(A.colorSpace),De=A.colorSpace===Wi||Fe===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ne=A.isCompressedTexture||A.image[0].isCompressedTexture,ue=A.image[0]&&A.image[0].isDataTexture,we=[];for(let ie=0;ie<6;ie++)!Ne&&!ue?we[ie]=v(A.image[ie],!0,i.maxCubemapSize):we[ie]=ue?A.image[ie].image:A.image[ie],we[ie]=tt(A,we[ie]);let je=we[0],Oe=r.convert(A.format,A.colorSpace),be=r.convert(A.type),rt=y(A.internalFormat,Oe,be,A.colorSpace),B=A.isVideoTexture!==!0,de=J.__version===void 0||K===!0,ye=se.dataReady,Ce=M(A,je);Xe(s.TEXTURE_CUBE_MAP,A);let he;if(Ne){B&&de&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,rt,je.width,je.height);for(let ie=0;ie<6;ie++){he=we[ie].mipmaps;for(let Ue=0;Ue<he.length;Ue++){let nt=he[Ue];A.format!==yn?Oe!==null?B?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,nt.width,nt.height,Oe,nt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,rt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,nt.width,nt.height,Oe,be,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,rt,nt.width,nt.height,0,Oe,be,nt.data)}}}else{if(he=A.mipmaps,B&&de){he.length>0&&Ce++;let ie=et(we[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,rt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ue){B?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,we[ie].width,we[ie].height,Oe,be,we[ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,rt,we[ie].width,we[ie].height,0,Oe,be,we[ie].data);for(let Ue=0;Ue<he.length;Ue++){let Nt=he[Ue].image[ie].image;B?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,Nt.width,Nt.height,Oe,be,Nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,rt,Nt.width,Nt.height,0,Oe,be,Nt.data)}}else{B?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Oe,be,we[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,rt,Oe,be,we[ie]);for(let Ue=0;Ue<he.length;Ue++){let nt=he[Ue];B?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,Oe,be,nt.image[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,rt,Oe,be,nt.image[ie])}}}g(A)&&p(s.TEXTURE_CUBE_MAP),J.__version=se.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Re(P,A,G,K,se,J){let Fe=r.convert(G.format,G.colorSpace),pe=r.convert(G.type),De=y(G.internalFormat,Fe,pe,G.colorSpace),Ne=n.get(A),ue=n.get(G);if(ue.__renderTarget=A,!Ne.__hasExternalTextures){let we=Math.max(1,A.width>>J),je=Math.max(1,A.height>>J);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,J,De,we,je,A.depth,0,Fe,pe,null):t.texImage2D(se,J,De,we,je,0,Fe,pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),le(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,se,ue.__webglTexture,0,ve(A)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,se,ue.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(P,A,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer){let K=A.depthTexture,se=K&&K.isDepthTexture?K.type:null,J=x(A.stencilBuffer,se),Fe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=ve(A);le(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe,J,A.width,A.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,J,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,J,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,P)}else{let K=A.textures;for(let se=0;se<K.length;se++){let J=K[se],Fe=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),De=y(J.internalFormat,Fe,pe,J.colorSpace),Ne=ve(A);G&&le(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,De,A.width,A.height):le(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,De,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,De,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let se=K.__webglTexture,J=ve(A);if(A.depthTexture.format===ar)le(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(A.depthTexture.format===Rr)le(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function pt(P){let A=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",se)};K.addEventListener("dispose",se),A.__depthDisposeCallback=se}A.__boundDepthTexture=K}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?Le(A.__webglFramebuffer[0],P):Le(A.__webglFramebuffer,P)}else if(G){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=s.createRenderbuffer(),Be(A.__webglDepthbuffer[K],P,!1);else{let se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,J)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Be(A.__webglDepthbuffer,P,!1);else{let se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,J)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(P,A,G){let K=n.get(P);A!==void 0&&Re(K.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&pt(P)}function U(P){let A=P.texture,G=n.get(P),K=n.get(A);P.addEventListener("dispose",T);let se=P.textures,J=P.isWebGLCubeRenderTarget===!0,Fe=se.length>1;if(Fe||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=A.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[pe]=[];for(let De=0;De<A.mipmaps.length;De++)G.__webglFramebuffer[pe][De]=s.createFramebuffer()}else G.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)G.__webglFramebuffer[pe]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let pe=0,De=se.length;pe<De;pe++){let Ne=n.get(se[pe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&le(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pe=0;pe<se.length;pe++){let De=se[pe];G.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[pe]);let Ne=r.convert(De.format,De.colorSpace),ue=r.convert(De.type),we=y(De.internalFormat,Ne,ue,De.colorSpace,P.isXRRenderTarget===!0),je=ve(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,je,we,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,G.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Be(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Xe(s.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)Re(G.__webglFramebuffer[pe][De],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,De);else Re(G.__webglFramebuffer[pe],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let pe=0,De=se.length;pe<De;pe++){let Ne=se[pe],ue=n.get(Ne),we=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(we,ue.__webglTexture),Xe(we,Ne),Re(G.__webglFramebuffer,P,Ne,s.COLOR_ATTACHMENT0+pe,we,0),g(Ne)&&p(we)}t.unbindTexture()}else{let pe=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,K.__webglTexture),Xe(pe,A),A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)Re(G.__webglFramebuffer[De],P,A,s.COLOR_ATTACHMENT0,pe,De);else Re(G.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,pe,0);g(A)&&p(pe),t.unbindTexture()}P.depthBuffer&&pt(P)}function re(P){let A=P.textures;for(let G=0,K=A.length;G<K;G++){let se=A[G];if(g(se)){let J=_(P),Fe=n.get(se).__webglTexture;t.bindTexture(J,Fe),p(J),t.unbindTexture()}}}let ne=[],ee=[];function $(P){if(P.samples>0){if(le(P)===!1){let A=P.textures,G=P.width,K=P.height,se=s.COLOR_BUFFER_BIT,J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=n.get(P),pe=A.length>1;if(pe)for(let Ne=0;Ne<A.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let De=P.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ne=0;Ne<A.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let ue=n.get(A[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ue,0)}s.blitFramebuffer(0,0,G,K,0,0,G,K,se,s.NEAREST),c===!0&&(ne.length=0,ee.length=0,ne.push(s.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ne.push(J),ee.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ee)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let Ne=0;Ne<A.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ne]);let ue=n.get(A[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,ue,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let A=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ve(P){return Math.min(i.maxSamples,P.samples)}function le(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xe(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function tt(P,A){let G=P.colorSpace,K=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==hn&&G!==Wi&&(lt.getTransfer(G)===Tt?(K!==yn||se!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=F,this.rebindTextures=Dt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=le}function p1(s,e){function t(n,i=Wi){let r,o=lt.getTransfer(i);if(n===li)return s.UNSIGNED_BYTE;if(n===Wc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return s.BYTE;if(n===kh)return s.SHORT;if(n===Tr)return s.UNSIGNED_SHORT;if(n===Gc)return s.INT;if(n===Gi)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===Ar)return s.HALF_FLOAT;if(n===Gh)return s.ALPHA;if(n===Wh)return s.RGB;if(n===yn)return s.RGBA;if(n===ar)return s.DEPTH_COMPONENT;if(n===Rr)return s.DEPTH_STENCIL;if(n===Xc)return s.RED;if(n===Ho)return s.RED_INTEGER;if(n===qh)return s.RG;if(n===Yc)return s.RG_INTEGER;if(n===Zc)return s.RGBA_INTEGER;if(n===Go||n===Wo||n===qo||n===Xo)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Jc||n===jc||n===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qc||n===el)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===vl||n===xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gl)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===_l||n===bl||n===Ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var YM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Dp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:YM,fragmentShader:ZM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Np=class extends Kn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new Dp,p={},_=t.getContextAttributes(),y=null,x=null,M=[],S=[],T=new Q,R=null,w=new zt;w.viewport=new yt;let b=new zt;b.viewport=new yt;let E=[w,b],D=new Ic,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=M[j];return oe===void 0&&(oe=new pr,M[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=M[j];return oe===void 0&&(oe=new pr,M[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=M[j];return oe===void 0&&(oe=new pr,M[j]=oe),oe.getHandSpace()};function z(j){let oe=S.indexOf(j.inputSource);if(oe===-1)return;let Re=M[oe];Re!==void 0&&(Re.update(j.inputSource,j.frame,l||o),Re.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",Y);for(let j=0;j<M.length;j++){let oe=S[j];oe!==null&&(S[j]=null,M[j].disconnect(oe))}N=null,O=null,g.reset();for(let j in p)delete p[j];e.setRenderTarget(y),d=null,f=null,h=null,i=null,x=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",W),i.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,Le=null;_.depth&&(Le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=_.stencil?Rr:ar,Be=_.stencil?Er:Gi);let pt={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(pt),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Jn(f.textureWidth,f.textureHeight,{format:yn,type:li,depthTexture:new vo(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Jn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(j){for(let oe=0;oe<j.removed.length;oe++){let Re=j.removed[oe],Be=S.indexOf(Re);Be>=0&&(S[Be]=null,M[Be].disconnect(Re))}for(let oe=0;oe<j.added.length;oe++){let Re=j.added[oe],Be=S.indexOf(Re);if(Be===-1){for(let pt=0;pt<M.length;pt++)if(pt>=S.length){S.push(Re),Be=pt;break}else if(S[pt]===null){S[pt]=Re,Be=pt;break}if(Be===-1)break}let Le=M[Be];Le&&Le.connect(Re)}}let F=new I,Z=new I;function ce(j,oe,Re){F.setFromMatrixPosition(oe.matrixWorld),Z.setFromMatrixPosition(Re.matrixWorld);let Be=F.distanceTo(Z),Le=oe.projectionMatrix.elements,pt=Re.projectionMatrix.elements,Dt=Le[14]/(Le[10]-1),U=Le[14]/(Le[10]+1),re=(Le[9]+1)/Le[5],ne=(Le[9]-1)/Le[5],ee=(Le[8]-1)/Le[0],$=(pt[8]+1)/pt[0],ve=Dt*ee,le=Dt*$,xe=Be/(-ee+$),tt=xe*-ee;if(oe.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(tt),j.translateZ(xe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Le[10]===-1)j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let et=Dt+xe,P=U+xe,A=ve-tt,G=le+(Be-tt),K=re*U/P*et,se=ne*U/P*et;j.projectionMatrix.makePerspective(A,G,K,se,et,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ge(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let oe=j.near,Re=j.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),D.near=b.near=w.near=oe,D.far=b.far=w.far=Re,(N!==D.near||O!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,O=D.far),D.layers.mask=j.layers.mask|6,w.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let Be=j.parent,Le=D.cameras;ge(D,Be);for(let pt=0;pt<Le.length;pt++)ge(Le[pt],Be);Le.length===2?ce(D,w,b):D.projectionMatrix.copy(w.projectionMatrix),Xe(j,D,Be)};function Xe(j,oe,Re){Re===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(Re.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=lr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(j){return p[j]};let st=null;function xt(j,oe){if(u=oe.getViewerPose(l||o),m=oe,u!==null){let Re=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Be=!1;Re.length!==D.cameras.length&&(D.cameras.length=0,Be=!0);for(let U=0;U<Re.length;U++){let re=Re[U],ne=null;if(d!==null)ne=d.getViewport(re);else{let $=h.getViewSubImage(f,re);ne=$.viewport,U===0&&(e.setRenderTargetTextures(x,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(x))}let ee=E[U];ee===void 0&&(ee=new zt,ee.layers.enable(U),ee.viewport=new yt,E[U]=ee),ee.matrix.fromArray(re.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(re.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ne.x,ne.y,ne.width,ne.height),U===0&&(D.matrix.copy(ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Be===!0&&D.cameras.push(ee)}let Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let U=h.getDepthInformation(Re[0]);U&&U.isValid&&U.texture&&g.init(U,i.renderState)}if(Le&&Le.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let U=0;U<Re.length;U++){let re=Re[U].camera;if(re){let ne=p[re];ne||(ne=new xo,p[re]=ne);let ee=h.getCameraImage(re);ne.sourceTexture=ee}}}}for(let Re=0;Re<M.length;Re++){let Be=S[Re],Le=M[Re];Be!==null&&Le!==void 0&&Le.update(Be,oe,l||o)}st&&st(j,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let ht=new l1;ht.setAnimationLoop(xt),this.setAnimationLoop=function(j){st=j},this.dispose=function(){}}},Lr=new zn,KM=new Ve;function JM(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,pp(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,Lr.copy(x),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),g.envMapRotation.value.setFromMatrix4(KM.makeRotationFromEuler(Lr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jM(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=i[_.id];x===void 0&&(m(_),x=u(_),i[_.id]=x,_.addEventListener("dispose",g));let M=y.program;n.updateUBOMapping(_,M);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function u(_){let y=h();_.__bindingPointIndex=y;let x=s.createBuffer(),M=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],x=_.uniforms,M=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,T=x.length;S<T;S++){let R=Array.isArray(x[S])?x[S]:[x[S]];for(let w=0,b=R.length;w<b;w++){let E=R[w];if(d(E,S,w,M)===!0){let D=E.__offset,N=Array.isArray(E.value)?E.value:[E.value],O=0;for(let z=0;z<N.length;z++){let W=N[z],Y=v(W);typeof W=="number"||typeof W=="boolean"?(E.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,D+O,E.__data)):W.isMatrix3?(E.__data[0]=W.elements[0],E.__data[1]=W.elements[1],E.__data[2]=W.elements[2],E.__data[3]=0,E.__data[4]=W.elements[3],E.__data[5]=W.elements[4],E.__data[6]=W.elements[5],E.__data[7]=0,E.__data[8]=W.elements[6],E.__data[9]=W.elements[7],E.__data[10]=W.elements[8],E.__data[11]=0):(W.toArray(E.__data,O),O+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,y,x,M){let S=_.value,T=y+"_"+x;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{let R=M[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return M[T]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function m(_){let y=_.uniforms,x=0,M=16;for(let T=0,R=y.length;T<R;T++){let w=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,E=w.length;b<E;b++){let D=w[b],N=Array.isArray(D.value)?D.value:[D.value];for(let O=0,z=N.length;O<z;O++){let W=N[O],Y=v(W),F=x%M,Z=F%Y.boundary,ce=F+Z;x+=Z,ce!==0&&M-ce<Y.storage&&(x+=M-ce),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=Y.storage}}}let S=x%M;return S>0&&(x+=M-S),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Tl=class{constructor(e={}){let{canvas:t=dp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Kt;let S=0,T=0,R=null,w=-1,b=null,E=new yt,D=new yt,N=null,O=new me(0),z=0,W=t.width,Y=t.height,F=1,Z=null,ce=null,ge=new yt(0,0,W,Y),Xe=new yt(0,0,W,Y),st=!1,xt=new os,ht=!1,j=!1,oe=new Ve,Re=new I,Be=new yt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Dt(){return R===null?F:1}let U=n;function re(C,k){return t.getContext(C,k)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",he,!1),U===null){let k="webgl2";if(U=re(k,C),U===null)throw re(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ne,ee,$,ve,le,xe,tt,et,P,A,G,K,se,J,Fe,pe,De,Ne,ue,we,je,Oe,be,rt;function B(){ne=new gb(U),ne.init(),Oe=new p1(U,ne),ee=new lb(U,ne,e,Oe),$=new qM(U,ne),ee.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),ve=new yb(U),le=new LM,xe=new XM(U,ne,$,le,ee,Oe,ve),tt=new hb(x),et=new mb(x),P=new Ty(U),be=new ab(U,P),A=new vb(U,P,ve,be),G=new bb(U,A,P,ve),ue=new _b(U,ee,xe),pe=new ub(le),K=new PM(x,tt,et,ne,ee,be,pe),se=new JM(x,le),J=new NM,Fe=new kM(ne),Ne=new ob(x,tt,et,$,G,d,c),De=new GM(x,G,ee),rt=new jM(U,ve,ee,$),we=new cb(U,ne,ve),je=new xb(U,ne,ve),ve.programs=K.programs,x.capabilities=ee,x.extensions=ne,x.properties=le,x.renderLists=J,x.shadowMap=De,x.state=$,x.info=ve}B();let de=new Np(x,U);this.xr=de,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(W,Y,!1))},this.getSize=function(C){return C.set(W,Y)},this.setSize=function(C,k,q=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,Y=k,t.width=Math.floor(C*F),t.height=Math.floor(k*F),q===!0&&(t.style.width=C+"px",t.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(W*F,Y*F).floor()},this.setDrawingBufferSize=function(C,k,q){W=C,Y=k,F=q,t.width=Math.floor(C*q),t.height=Math.floor(k*q),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(ge)},this.setViewport=function(C,k,q,X){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,k,q,X),$.viewport(E.copy(ge).multiplyScalar(F).round())},this.getScissor=function(C){return C.copy(Xe)},this.setScissor=function(C,k,q,X){C.isVector4?Xe.set(C.x,C.y,C.z,C.w):Xe.set(C,k,q,X),$.scissor(D.copy(Xe).multiplyScalar(F).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(C){$.setScissorTest(st=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){ce=C},this.getClearColor=function(C){return C.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,q=!0){let X=0;if(C){let V=!1;if(R!==null){let fe=R.texture.format;V=fe===Zc||fe===Yc||fe===Ho}if(V){let fe=R.texture.type,Me=fe===li||fe===Gi||fe===Tr||fe===Er||fe===Wc||fe===qc,Pe=Ne.getClearColor(),Ee=Ne.getClearAlpha(),Ye=Pe.r,$e=Pe.g,ke=Pe.b;Me?(m[0]=Ye,m[1]=$e,m[2]=ke,m[3]=Ee,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=Ye,v[1]=$e,v[2]=ke,v[3]=Ee,U.clearBufferiv(U.COLOR,0,v))}else X|=U.COLOR_BUFFER_BIT}k&&(X|=U.DEPTH_BUFFER_BIT),q&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ne.dispose(),J.dispose(),Fe.dispose(),le.dispose(),tt.dispose(),et.dispose(),G.dispose(),be.dispose(),rt.dispose(),K.dispose(),de.dispose(),de.removeEventListener("sessionstart",Pi),de.removeEventListener("sessionend",Dm),Ws.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=ve.autoReset,k=De.enabled,q=De.autoUpdate,X=De.needsUpdate,V=De.type;B(),ve.autoReset=C,De.enabled=k,De.autoUpdate=q,De.needsUpdate=X,De.type=V}function he(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ie(C){let k=C.target;k.removeEventListener("dispose",ie),Ue(k)}function Ue(C){nt(C),le.remove(C)}function nt(C){let k=le.get(C).programs;k!==void 0&&(k.forEach(function(q){K.releaseProgram(q)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,q,X,V,fe){k===null&&(k=Le);let Me=V.isMesh&&V.matrixWorld.determinant()<0,Pe=Tv(C,k,q,X,V);$.setMaterial(X,Me);let Ee=q.index,Ye=1;if(X.wireframe===!0){if(Ee=A.getWireframeAttribute(q),Ee===void 0)return;Ye=2}let $e=q.drawRange,ke=q.attributes.position,mt=$e.start*Ye,At=($e.start+$e.count)*Ye;fe!==null&&(mt=Math.max(mt,fe.start*Ye),At=Math.min(At,(fe.start+fe.count)*Ye)),Ee!==null?(mt=Math.max(mt,0),At=Math.min(At,Ee.count)):ke!=null&&(mt=Math.max(mt,0),At=Math.min(At,ke.count));let qt=At-mt;if(qt<0||qt===1/0)return;be.setup(V,X,Pe,q,Ee);let Ut,Ct=we;if(Ee!==null&&(Ut=P.get(Ee),Ct=je,Ct.setIndex(Ut)),V.isMesh)X.wireframe===!0?($.setLineWidth(X.wireframeLinewidth*Dt()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(V.isLine){let He=X.linewidth;He===void 0&&(He=1),$.setLineWidth(He*Dt()),V.isLineSegments?Ct.setMode(U.LINES):V.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else V.isPoints?Ct.setMode(U.POINTS):V.isSprite&&Ct.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Ct.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let He=V._multiDrawStarts,Vt=V._multiDrawCounts,bt=V._multiDrawCount,Gn=Ee?P.get(Ee).bytesPerElement:1,zr=le.get(X).currentProgram.getUniforms();for(let Wn=0;Wn<bt;Wn++)zr.setValue(U,"_gl_DrawID",Wn),Ct.render(He[Wn]/Gn,Vt[Wn])}else if(V.isInstancedMesh)Ct.renderInstances(mt,qt,V.count);else if(q.isInstancedBufferGeometry){let He=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Vt=Math.min(q.instanceCount,He);Ct.renderInstances(mt,qt,Vt)}else Ct.render(mt,qt)};function Nt(C,k,q){C.transparent===!0&&C.side===Mn&&C.forceSinglePass===!1?(C.side=fn,C.needsUpdate=!0,Vl(C,k,q),C.side=si,C.needsUpdate=!0,Vl(C,k,q),C.side=Mn):Vl(C,k,q)}this.compile=function(C,k,q=null){q===null&&(q=C),p=Fe.get(q),p.init(k),y.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==q&&C.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let X=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let fe=V.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let Pe=fe[Me];Nt(Pe,q,V),X.add(Pe)}else Nt(fe,q,V),X.add(fe)}),p=y.pop(),X},this.compileAsync=function(C,k,q=null){let X=this.compile(C,k,q);return new Promise(V=>{function fe(){if(X.forEach(function(Me){le.get(Me).currentProgram.isReady()&&X.delete(Me)}),X.size===0){V(C);return}setTimeout(fe,10)}ne.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let wt=null;function Zi(C){wt&&wt(C)}function Pi(){Ws.stop()}function Dm(){Ws.start()}let Ws=new l1;Ws.setAnimationLoop(Zi),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(C){wt=C,de.setAnimationLoop(C),C===null?Ws.stop():Ws.start()},de.addEventListener("sessionstart",Pi),de.addEventListener("sessionend",Dm),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(k),k=de.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,k,R),p=Fe.get(C,y.length),p.init(k),y.push(p),oe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),xt.setFromProjectionMatrix(oe,On,k.reversedDepth),j=this.localClippingEnabled,ht=pe.init(this.clippingPlanes,j),g=J.get(C,_.length),g.init(),_.push(g),de.enabled===!0&&de.isPresenting===!0){let fe=x.xr.getDepthSensingMesh();fe!==null&&Mf(fe,k,-1/0,x.sortObjects)}Mf(C,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Z,ce),pt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,pt&&Ne.addToRenderList(g,C),this.info.render.frame++,ht===!0&&pe.beginShadows();let q=p.state.shadowsArray;De.render(q,C,k),ht===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,V=g.transmissive;if(p.setupLights(),k.isArrayCamera){let fe=k.cameras;if(V.length>0)for(let Me=0,Pe=fe.length;Me<Pe;Me++){let Ee=fe[Me];Um(X,V,C,Ee)}pt&&Ne.render(C);for(let Me=0,Pe=fe.length;Me<Pe;Me++){let Ee=fe[Me];Nm(g,C,Ee,Ee.viewport)}}else V.length>0&&Um(X,V,C,k),pt&&Ne.render(C),Nm(g,C,k);R!==null&&T===0&&(xe.updateMultisampleRenderTarget(R),xe.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,k),be.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],ht===!0&&pe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Mf(C,k,q,X){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||xt.intersectsSprite(C)){X&&Be.setFromMatrixPosition(C.matrixWorld).applyMatrix4(oe);let Me=G.update(C),Pe=C.material;Pe.visible&&g.push(C,Me,Pe,q,Be.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||xt.intersectsObject(C))){let Me=G.update(C),Pe=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Be.copy(C.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Be.copy(Me.boundingSphere.center)),Be.applyMatrix4(C.matrixWorld).applyMatrix4(oe)),Array.isArray(Pe)){let Ee=Me.groups;for(let Ye=0,$e=Ee.length;Ye<$e;Ye++){let ke=Ee[Ye],mt=Pe[ke.materialIndex];mt&&mt.visible&&g.push(C,Me,mt,q,Be.z,ke)}}else Pe.visible&&g.push(C,Me,Pe,q,Be.z,null)}}let fe=C.children;for(let Me=0,Pe=fe.length;Me<Pe;Me++)Mf(fe[Me],k,q,X)}function Nm(C,k,q,X){let V=C.opaque,fe=C.transmissive,Me=C.transparent;p.setupLightsView(q),ht===!0&&pe.setGlobalState(x.clippingPlanes,q),X&&$.viewport(E.copy(X)),V.length>0&&kl(V,k,q),fe.length>0&&kl(fe,k,q),Me.length>0&&kl(Me,k,q),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Um(C,k,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Jn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Ar:li,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let fe=p.state.transmissionRenderTarget[X.id],Me=X.viewport||E;fe.setSize(Me.z*x.transmissionResolutionScale,Me.w*x.transmissionResolutionScale);let Pe=x.getRenderTarget(),Ee=x.getActiveCubeFace(),Ye=x.getActiveMipmapLevel();x.setRenderTarget(fe),x.getClearColor(O),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),pt&&Ne.render(q);let $e=x.toneMapping;x.toneMapping=Vi;let ke=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ht===!0&&pe.setGlobalState(x.clippingPlanes,X),kl(C,q,X),xe.updateMultisampleRenderTarget(fe),xe.updateRenderTargetMipmap(fe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let At=0,qt=k.length;At<qt;At++){let Ut=k[At],Ct=Ut.object,He=Ut.geometry,Vt=Ut.material,bt=Ut.group;if(Vt.side===Mn&&Ct.layers.test(X.layers)){let Gn=Vt.side;Vt.side=fn,Vt.needsUpdate=!0,Fm(Ct,q,X,He,Vt,bt),Vt.side=Gn,Vt.needsUpdate=!0,mt=!0}}mt===!0&&(xe.updateMultisampleRenderTarget(fe),xe.updateRenderTargetMipmap(fe))}x.setRenderTarget(Pe,Ee,Ye),x.setClearColor(O,z),ke!==void 0&&(X.viewport=ke),x.toneMapping=$e}function kl(C,k,q){let X=k.isScene===!0?k.overrideMaterial:null;for(let V=0,fe=C.length;V<fe;V++){let Me=C[V],Pe=Me.object,Ee=Me.geometry,Ye=Me.group,$e=Me.material;$e.allowOverride===!0&&X!==null&&($e=X),Pe.layers.test(q.layers)&&Fm(Pe,k,q,Ee,$e,Ye)}}function Fm(C,k,q,X,V,fe){C.onBeforeRender(x,k,q,X,V,fe),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(x,k,q,X,C,fe),V.transparent===!0&&V.side===Mn&&V.forceSinglePass===!1?(V.side=fn,V.needsUpdate=!0,x.renderBufferDirect(q,k,X,V,C,fe),V.side=si,V.needsUpdate=!0,x.renderBufferDirect(q,k,X,V,C,fe),V.side=Mn):x.renderBufferDirect(q,k,X,V,C,fe),C.onAfterRender(x,k,q,X,V,fe)}function Vl(C,k,q){k.isScene!==!0&&(k=Le);let X=le.get(C),V=p.state.lights,fe=p.state.shadowsArray,Me=V.state.version,Pe=K.getParameters(C,V.state,fe,k,q),Ee=K.getProgramCacheKey(Pe),Ye=X.programs;X.environment=C.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(C.isMeshStandardMaterial?et:tt).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",ie),Ye=new Map,X.programs=Ye);let $e=Ye.get(Ee);if($e!==void 0){if(X.currentProgram===$e&&X.lightsStateVersion===Me)return zm(C,Pe),$e}else Pe.uniforms=K.getUniforms(C),C.onBeforeCompile(Pe,x),$e=K.acquireProgram(Pe,Ee),Ye.set(Ee,$e),X.uniforms=Pe.uniforms;let ke=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=pe.uniform),zm(C,Pe),X.needsLights=Ev(C),X.lightsStateVersion=Me,X.needsLights&&(ke.ambientLightColor.value=V.state.ambient,ke.lightProbe.value=V.state.probe,ke.directionalLights.value=V.state.directional,ke.directionalLightShadows.value=V.state.directionalShadow,ke.spotLights.value=V.state.spot,ke.spotLightShadows.value=V.state.spotShadow,ke.rectAreaLights.value=V.state.rectArea,ke.ltc_1.value=V.state.rectAreaLTC1,ke.ltc_2.value=V.state.rectAreaLTC2,ke.pointLights.value=V.state.point,ke.pointLightShadows.value=V.state.pointShadow,ke.hemisphereLights.value=V.state.hemi,ke.directionalShadowMap.value=V.state.directionalShadowMap,ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ke.spotShadowMap.value=V.state.spotShadowMap,ke.spotLightMatrix.value=V.state.spotLightMatrix,ke.spotLightMap.value=V.state.spotLightMap,ke.pointShadowMap.value=V.state.pointShadowMap,ke.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=$e,X.uniformsList=null,$e}function Om(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=Jo.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function zm(C,k){let q=le.get(C);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Tv(C,k,q,X,V){k.isScene!==!0&&(k=Le),xe.resetTextureUnits();let fe=k.fog,Me=X.isMeshStandardMaterial?k.environment:null,Pe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hn,Ee=(X.isMeshStandardMaterial?et:tt).get(X.envMap||Me),Ye=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$e=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!q.morphAttributes.position,mt=!!q.morphAttributes.normal,At=!!q.morphAttributes.color,qt=Vi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(qt=x.toneMapping);let Ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ct=Ut!==void 0?Ut.length:0,He=le.get(X),Vt=p.state.lights;if(ht===!0&&(j===!0||C!==b)){let wn=C===b&&X.id===w;pe.setState(X,C,wn)}let bt=!1;X.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Vt.state.version||He.outputColorSpace!==Pe||V.isBatchedMesh&&He.batching===!1||!V.isBatchedMesh&&He.batching===!0||V.isBatchedMesh&&He.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&He.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&He.instancing===!1||!V.isInstancedMesh&&He.instancing===!0||V.isSkinnedMesh&&He.skinning===!1||!V.isSkinnedMesh&&He.skinning===!0||V.isInstancedMesh&&He.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&He.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&He.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&He.instancingMorph===!1&&V.morphTexture!==null||He.envMap!==Ee||X.fog===!0&&He.fog!==fe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==pe.numPlanes||He.numIntersection!==pe.numIntersection)||He.vertexAlphas!==Ye||He.vertexTangents!==$e||He.morphTargets!==ke||He.morphNormals!==mt||He.morphColors!==At||He.toneMapping!==qt||He.morphTargetsCount!==Ct)&&(bt=!0):(bt=!0,He.__version=X.version);let Gn=He.currentProgram;bt===!0&&(Gn=Vl(X,k,V));let zr=!1,Wn=!1,fa=!1,Ht=Gn.getUniforms(),ei=He.uniforms;if($.useProgram(Gn.program)&&(zr=!0,Wn=!0,fa=!0),X.id!==w&&(w=X.id,Wn=!0),zr||b!==C){$.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ht.setValue(U,"projectionMatrix",C.projectionMatrix),Ht.setValue(U,"viewMatrix",C.matrixWorldInverse);let Nn=Ht.map.cameraPosition;Nn!==void 0&&Nn.setValue(U,Re.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&Ht.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ht.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Wn=!0,fa=!0)}if(V.isSkinnedMesh){Ht.setOptional(U,V,"bindMatrix"),Ht.setOptional(U,V,"bindMatrixInverse");let wn=V.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Ht.setValue(U,"boneTexture",wn.boneTexture,xe))}V.isBatchedMesh&&(Ht.setOptional(U,V,"batchingTexture"),Ht.setValue(U,"batchingTexture",V._matricesTexture,xe),Ht.setOptional(U,V,"batchingIdTexture"),Ht.setValue(U,"batchingIdTexture",V._indirectTexture,xe),Ht.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Ht.setValue(U,"batchingColorTexture",V._colorsTexture,xe));let ti=q.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ue.update(V,q,Gn),(Wn||He.receiveShadow!==V.receiveShadow)&&(He.receiveShadow=V.receiveShadow,Ht.setValue(U,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ei.envMap.value=Ee,ei.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(ei.envMapIntensity.value=k.environmentIntensity),Wn&&(Ht.setValue(U,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&Av(ei,fa),fe&&X.fog===!0&&se.refreshFogUniforms(ei,fe),se.refreshMaterialUniforms(ei,X,F,Y,p.state.transmissionRenderTarget[C.id]),Jo.upload(U,Om(He),ei,xe)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Jo.upload(U,Om(He),ei,xe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ht.setValue(U,"center",V.center),Ht.setValue(U,"modelViewMatrix",V.modelViewMatrix),Ht.setValue(U,"normalMatrix",V.normalMatrix),Ht.setValue(U,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let wn=X.uniformsGroups;for(let Nn=0,Sf=wn.length;Nn<Sf;Nn++){let qs=wn[Nn];rt.update(qs,Gn),rt.bind(qs,Gn)}}return Gn}function Av(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Ev(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,k,q){let X=le.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),le.get(C.texture).__webglTexture=k,le.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let q=le.get(C);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};let Rv=U.createFramebuffer();this.setRenderTarget=function(C,k=0,q=0){R=C,S=k,T=q;let X=!0,V=null,fe=!1,Me=!1;if(C){let Ee=le.get(C);if(Ee.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Ee.__webglFramebuffer===void 0)xe.setupRenderTarget(C);else if(Ee.__hasExternalTextures)xe.rebindTextures(C,le.get(C.texture).__webglTexture,le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ke=C.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&le.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Me=!0);let $e=le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[k])?V=$e[k][q]:V=$e[k],fe=!0):C.samples>0&&xe.useMultisampledRTT(C)===!1?V=le.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[q]:V=$e,E.copy(C.viewport),D.copy(C.scissor),N=C.scissorTest}else E.copy(ge).multiplyScalar(F).floor(),D.copy(Xe).multiplyScalar(F).floor(),N=st;if(q!==0&&(V=Rv),$.bindFramebuffer(U.FRAMEBUFFER,V)&&X&&$.drawBuffers(C,V),$.viewport(E),$.scissor(D),$.setScissorTest(N),fe){let Ee=le.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ee.__webglTexture,q)}else if(Me){let Ee=k;for(let Ye=0;Ye<C.textures.length;Ye++){let $e=le.get(C.textures[Ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ye,$e.__webglTexture,q,Ee)}}else if(C!==null&&q!==0){let Ee=le.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(C,k,q,X,V,fe,Me,Pe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee){$.bindFramebuffer(U.FRAMEBUFFER,Ee);try{let Ye=C.textures[Pe],$e=Ye.format,ke=Ye.type;if(!ee.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-X&&q>=0&&q<=C.height-V&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pe),U.readPixels(k,q,X,V,Oe.convert($e),Oe.convert(ke),fe))}finally{let Ye=R!==null?le.get(R).__webglFramebuffer:null;$.bindFramebuffer(U.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,k,q,X,V,fe,Me,Pe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee)if(k>=0&&k<=C.width-X&&q>=0&&q<=C.height-V){$.bindFramebuffer(U.FRAMEBUFFER,Ee);let Ye=C.textures[Pe],$e=Ye.format,ke=Ye.type;if(!ee.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.bufferData(U.PIXEL_PACK_BUFFER,fe.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pe),U.readPixels(k,q,X,V,Oe.convert($e),Oe.convert(ke),0);let At=R!==null?le.get(R).__webglFramebuffer:null;$.bindFramebuffer(U.FRAMEBUFFER,At);let qt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await I0(U,qt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,fe),U.deleteBuffer(mt),U.deleteSync(qt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,q=0){let X=Math.pow(2,-q),V=Math.floor(C.image.width*X),fe=Math.floor(C.image.height*X),Me=k!==null?k.x:0,Pe=k!==null?k.y:0;xe.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Me,Pe,V,fe),$.unbindTexture()};let Cv=U.createFramebuffer(),Iv=U.createFramebuffer();this.copyTextureToTexture=function(C,k,q=null,X=null,V=0,fe=null){fe===null&&(V!==0?(ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=V,V=0):fe=0);let Me,Pe,Ee,Ye,$e,ke,mt,At,qt,Ut=C.isCompressedTexture?C.mipmaps[fe]:C.image;if(q!==null)Me=q.max.x-q.min.x,Pe=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,Ye=q.min.x,$e=q.min.y,ke=q.isBox3?q.min.z:0;else{let ti=Math.pow(2,-V);Me=Math.floor(Ut.width*ti),Pe=Math.floor(Ut.height*ti),C.isDataArrayTexture?Ee=Ut.depth:C.isData3DTexture?Ee=Math.floor(Ut.depth*ti):Ee=1,Ye=0,$e=0,ke=0}X!==null?(mt=X.x,At=X.y,qt=X.z):(mt=0,At=0,qt=0);let Ct=Oe.convert(k.format),He=Oe.convert(k.type),Vt;k.isData3DTexture?(xe.setTexture3D(k,0),Vt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(xe.setTexture2DArray(k,0),Vt=U.TEXTURE_2D_ARRAY):(xe.setTexture2D(k,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let bt=U.getParameter(U.UNPACK_ROW_LENGTH),Gn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),zr=U.getParameter(U.UNPACK_SKIP_PIXELS),Wn=U.getParameter(U.UNPACK_SKIP_ROWS),fa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ut.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ye),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ke);let Ht=C.isDataArrayTexture||C.isData3DTexture,ei=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let ti=le.get(C),wn=le.get(k),Nn=le.get(ti.__renderTarget),Sf=le.get(wn.__renderTarget);$.bindFramebuffer(U.READ_FRAMEBUFFER,Nn.__webglFramebuffer),$.bindFramebuffer(U.DRAW_FRAMEBUFFER,Sf.__webglFramebuffer);for(let qs=0;qs<Ee;qs++)Ht&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,le.get(C).__webglTexture,V,ke+qs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,le.get(k).__webglTexture,fe,qt+qs)),U.blitFramebuffer(Ye,$e,Me,Pe,mt,At,Me,Pe,U.DEPTH_BUFFER_BIT,U.NEAREST);$.bindFramebuffer(U.READ_FRAMEBUFFER,null),$.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||le.has(C)){let ti=le.get(C),wn=le.get(k);$.bindFramebuffer(U.READ_FRAMEBUFFER,Cv),$.bindFramebuffer(U.DRAW_FRAMEBUFFER,Iv);for(let Nn=0;Nn<Ee;Nn++)Ht?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ti.__webglTexture,V,ke+Nn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ti.__webglTexture,V),ei?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wn.__webglTexture,fe,qt+Nn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wn.__webglTexture,fe),V!==0?U.blitFramebuffer(Ye,$e,Me,Pe,mt,At,Me,Pe,U.COLOR_BUFFER_BIT,U.NEAREST):ei?U.copyTexSubImage3D(Vt,fe,mt,At,qt+Nn,Ye,$e,Me,Pe):U.copyTexSubImage2D(Vt,fe,mt,At,Ye,$e,Me,Pe);$.bindFramebuffer(U.READ_FRAMEBUFFER,null),$.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ei?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Vt,fe,mt,At,qt,Me,Pe,Ee,Ct,He,Ut.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,fe,mt,At,qt,Me,Pe,Ee,Ct,Ut.data):U.texSubImage3D(Vt,fe,mt,At,qt,Me,Pe,Ee,Ct,He,Ut):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,fe,mt,At,Me,Pe,Ct,He,Ut.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,fe,mt,At,Ut.width,Ut.height,Ct,Ut.data):U.texSubImage2D(U.TEXTURE_2D,fe,mt,At,Me,Pe,Ct,He,Ut);U.pixelStorei(U.UNPACK_ROW_LENGTH,bt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Gn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Wn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fa),fe===0&&k.generateMipmaps&&U.generateMipmap(Vt),$.unbindTexture()},this.initRenderTarget=function(C){le.get(C).__webglFramebuffer===void 0&&xe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?xe.setTextureCube(C,0):C.isData3DTexture?xe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?xe.setTexture2DArray(C,0):xe.setTexture2D(C,0),$.unbindTexture()},this.resetState=function(){S=0,T=0,R=null,$.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function Fp(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ke,l=0;for(let u=0;u<s.length;++u){let h=s[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=m1(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let m=m1(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function m1(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new ft(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Op(s,e){if(e===Yh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Cr||e===Yo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Cr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var nf=class extends an{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wp(t)}),this.register(function(t){return new qp(t)}),this.register(function(t){return new em(t)}),this.register(function(t){return new tm(t)}),this.register(function(t){return new nm(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new Zp(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new jp(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new $p(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new im(t)}),this.register(function(t){return new sm(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ci.extractUrlBase(e);o=ci.resolveURL(l,this.path)}else o=ci.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ln(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_1){try{o[dt.KHR_BINARY_GLTF]=new rm(e)}catch(h){i&&i(h);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new fm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new Hp;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new om(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new am;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new cm;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function $M(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vp=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new me(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],hn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new us(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ri(u),l.distance=h;break;case"spot":l=new Sr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Hp=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,n){let i=[];e.color=new me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Kt))}return Promise.all(i)}},Gp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Wp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Q(a,a)}return Promise.all(r)}},qp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Xp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Yp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new me(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Kt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Zp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Kp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new me().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},Jp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},jp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new me().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Kt)),Promise.all(r)}},$p=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Qp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},em=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},tm=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},nm=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},im=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},sm=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ui.TRIANGLES&&l.mode!==ui.TRIANGLE_STRIP&&l.mode!==ui.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let v=new Ve,g=new I,p=new sn,_=new I(1,1,1),y=new Mi(m.geometry,m.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&_.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,v.compose(g,p,_));for(let x in c)if(x==="_COLOR_0"){let M=c[x];y.instanceColor=new ai(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);ct.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},_1="glTF",Al=12,g1={JSON:1313821514,BIN:5130562},rm=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Al),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Al,r=new DataView(e,Al),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===g1.JSON){let l=new Uint8Array(e,Al+o,a);this.content=n.decode(l)}else if(c===g1.BIN){let l=Al+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},om=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=um[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=um[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=$o[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(d)},a,l,hn,f)})})}},am=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},cm=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},sf=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,_=1-g,y=p-f+h;for(let x=0;x!==a;x++){let M=o[v+x+a],S=o[v+x+c]*u,T=o[m+x+a],R=o[m+x]*u;r[x]=_*M+y*S+g*T+p*R}return r}},QM=new sn,lm=class extends sf{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return QM.fromArray(r).normalize().toArray(r),r}},ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$o={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},v1={9728:jt,9729:Bt,9984:Vo,9985:Bs,9986:fs,9987:Vn},x1={33071:En,33648:Ps,10497:ri},zp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},um={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},e3={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},Bp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function t3(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new kn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),s.DefaultMaterial}function Fr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function n3(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function i3(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s3(s){let e,t=s.extensions&&s.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kp(t.attributes):e=s.indices+":"+kp(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+kp(s.targets[n]);return e}function kp(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function hm(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r3(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var o3=new Ve,fm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $M,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new zs(this.options.manager):this.textureLoader=new No(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ln(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Fr(r,a,i),qi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ci.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=zp[i.type],a=$o[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ft(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=zp[i.type],l=$o[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,v,g;if(d&&d!==h){let p=Math.floor(f/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(_);y||(v=new l(a,p*d,i.count*d/u),y=new Ui(v,d/u),t.cache.add(_,y)),g=new bi(y,c,f%d/u,m)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),g=new ft(v,c,m);if(i.sparse!==void 0){let p=zp.SCALAR,_=$o[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,M=new _(o[1],y,i.sparse.count*p),S=new l(o[2],x,i.sparse.count*c);a!==null&&(g=new ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,R=M.length;T<R;T++){let w=M[T];if(g.setX(w,S[T*c]),c>=2&&g.setY(w,S[T*c+1]),c>=3&&g.setZ(w,S[T*c+2]),c>=4&&g.setW(w,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=v1[f.magFilter]||Bt,u.minFilter=v1[f.minFilter]||Vn,u.wrapS=x1[f.wrapS]||ri,u.wrapT=x1[f.wrapT]||ri,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==Bt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new kt(v);g.needsUpdate=!0,f(g)}),t.load(ci.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),qi(h,o),h.userData.mimeType=o.mimeType||r3(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Fs,Wt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new rn,Wt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let h=i[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new me(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],hn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Kt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mn);let u=r.alphaMode||Bp.OPAQUE;if(u===Bp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Bp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==on&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Q(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==on&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==on){let h=r.emissiveFactor;a.emissive=new me().setRGB(h[0],h[1],h[2],hn)}return r.emissiveTexture!==void 0&&o!==on&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Kt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),qi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Fr(i,h,r),h})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return y1(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=s3(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=y1(new Ke,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?t3(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],g=o[d],p,_=l[d];if(g.mode===ui.TRIANGLES||g.mode===ui.TRIANGLE_STRIP||g.mode===ui.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new mr(v,_):new vt(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ui.TRIANGLE_STRIP?p.geometry=Op(p.geometry,Yo):g.mode===ui.TRIANGLE_FAN&&(p.geometry=Op(p.geometry,Cr));else if(g.mode===ui.LINES)p=new In(v,_);else if(g.mode===ui.LINE_STRIP)p=new jn(v,_);else if(g.mode===ui.LINE_LOOP)p=new vr(v,_);else if(g.mode===ui.POINTS)p=new as(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&i3(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),qi(p,r),g.extensions&&Fr(i,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Fr(i,h[0],r),h[0];let f=new Rn;r.extensions&&Fr(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Jh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ls(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ve;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new gr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],m=i.samplers[d.sampler],v=d.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let y=0,x=f.length;y<x;y++){let M=f[y],S=d[y],T=m[y],R=v[y],w=g[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let b=n._createAnimationTracks(M,S,T,R,w);if(b)for(let E=0;E<b.length;E++)p.push(b[E])}let _=new Bi(r,void 0,p);return qi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,o3)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Us:l.length>1?u=new Rn:l.length===1?u=l[0]:u=new ct,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),qi(u,r),r.extensions&&Fr(n,u,r),r.matrix!==void 0){let h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Rn;n.name&&(r.name=i.createUniqueName(n.name)),qi(r,n),n.extensions&&Fr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof Wt||f instanceof kt)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];ks[r.path]===ks.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ks[r.path]){case ks.weights:l=wi;break;case ks.rotation:l=Ti;break;case ks.translation:case ks.scale:l=Ai;break;default:switch(n.itemSize){case 1:l=wi;break;case 2:case 3:default:l=Ai;break}break}let u=i.interpolation!==void 0?e3[i.interpolation]:Ds,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ks[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hm(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ti?lm:sf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function a3(s,e,t){let n=e.attributes,i=new Jt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=hm($o[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=hm($o[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Yt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function y1(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=um[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return lt.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),qi(s,e),a3(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?n3(s,e.targets,t):s})}var rf=class extends rs{constructor(){super();let e=new oi;e.deleteAttribute("uv");let t=new kn({side:fn}),n=new kn,i=new Ri(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new vt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Mi(e,n,6),a=new ct;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new vt(e,Qo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new vt(e,Qo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new vt(e,Qo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new vt(e,Qo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new vt(e,Qo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new vt(e,Qo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Qo(s){return new Mr({color:0,emissive:16777215,emissiveIntensity:s})}var El=new I;function hi(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;El.copy(e),El[n]=0,El.normalize();let l=.5*o/(o+a),u=1-El.angleTo(s)/c;return Math.sign(El[t])===1?u*l:a/(o+a)+l+l*(1-u)}var ps=class s extends oi{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new I,l=new I,u=new I(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,v=new I,g=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[_+0]=hi(v,l,"z","y",r,n),d[_+1]=1-hi(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),d[_+0]=1-hi(v,l,"z","y",r,n),d[_+1]=1-hi(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),d[_+0]=1-hi(v,l,"x","z",r,e),d[_+1]=hi(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-hi(v,l,"x","z",r,e),d[_+1]=1-hi(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-hi(v,l,"x","y",r,e),d[_+1]=1-hi(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),d[_+0]=hi(v,l,"x","y",r,e),d[_+1]=1-hi(v,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Ge=Math.PI,at=Ge*2,Je=Math.cos,te=Math.sin,Ie=(...s)=>new I(...s),of=(...s)=>new Q(...s),Rt=(s,e,t)=>s+(e-s)*t,mn=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),ea=(s,e,t)=>mn((t-s)/(e-s)),c3=s=>s*s*(3-2*s),We=(s,e,t)=>c3(ea(s,e,t)),dn=(s,e,t,n,i)=>We(s,e,i)*We(n,t,i),ae=s=>({value:s}),ut=s=>()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function It(s,e){let t=0;for(;t<e.length-2&&e[t+1][0]<s;)t++;let n=e[t],i=e[t+1],r=ea(n[0],i[0],s),o=r*r;return n.slice(1).map((a,c)=>{let l=c+1,u=e[Math.max(t-1,0)],h=e[Math.min(t+2,e.length-1)],f=(i[l]-u[l])/(i[0]-u[0])*(i[0]-n[0]),d=(h[l]-a)/(h[0]-n[0])*(i[0]-n[0]);return a+(i[l]-a)*o*(3-2*r)+f*r*(1-r)*(1-r)-d*o*(1-r)})}var ta=document.getElementById("world"),Et=new Tl({canvas:ta,powerPreference:"high-performance",antialias:!1,stencil:!1});Et.shadowMap.enabled=!0;Et.shadowMap.type=Fo;var M1=new Ur(Et),S1=new rf,l3=M1.fromScene(S1,.024).texture;S1.dispose();M1.dispose();var Xs={},pn={},L={rhythm:[],beats:[],wave:-99,waveNote:3,home:null,globe:1.93,latitude:.49,signed:0,dawn:.53,hearth:0,visit:"",offset:0,gesture:of(),zoom:0,sonar:-6,ink:null,message:null,time:0,t:0,branch:0,charge:0,look:of(),aim:of(),a:1,portrait:!1,width:0,height:0,quality:1,slow:matchMedia("(prefers-reduced-motion: reduce)").matches,energy:0},$n={moment:ae(0),t:ae(0),aspect:ae(1),pixel:ae(1),sizePx:ae(of()),look:ae(L.look),signal:ae(0),choice:ae(0),accent:ae(0)};for(let s of["day","night","sky","dust","cloud"])$n[s]=ae(null);var dm,w1=["sky","dust","day","night","cloud","bund","sunrise","sundown","steelColor","steelNormal","steelARM","stoneColor","stoneNormal","stoneARM"],T1=["Estuary","Kepler","Humpback","Relay","Indexer","Promenade","Meridian","Conch","Astrolabe","Pavilion","Pelagos"],u3=w1.length+T1.length+2,h3=0;function f3(){document.querySelector("#loader span").textContent="\u6B63\u5728\u63A5\u6536\u6DF1\u7A7A\u4FE1\u53F7\u3000"+ ++h3+" / "+u3}async function Rl(s,e="arrayBuffer"){for(let t=0;t<3;t++)try{let n=await fetch("./assets/"+s);if(!n.ok)throw new Error(s+" "+n.status);let i=await n[e]();return f3(),i}catch(n){if(t===2)throw n;await new Promise(i=>setTimeout(i,600*(t+1)))}}async function A1(){let s=new zs;async function e(n){let i=URL.createObjectURL(await Rl(n+".jpg","blob")),r;try{r=await s.loadAsync(i)}finally{URL.revokeObjectURL(i)}r.wrapS=r.wrapT=ri,r.anisotropy=n==="dust"?1:4,$n[n]||($n[n]=ae(r)),Xs[n]=r,$n[n].value=r,Et.initTexture(r)}async function t(n){let i=await Rl(n+".glb"),r=(await new nf().parseAsync(i,"")).scene;n==="Pelagos"?dm=r:pn[n]=r}await Promise.all([...w1.map(e),...T1.map(t),Rl("mask.obj","text").then(n=>{window.faceOBJ=n})]),dm.traverse(n=>{if(n.isMesh){let i=n.material,r=parseInt(i.name.at(-1));r===6||r===7?n.material=Ft(r===6?[.29,2,2.6]:[2.1,1.54,.72]):(i.side=Mn,i.envMapIntensity=.44,E1(i))}})}function Cl(s,e=1){let t=gt(s),n=dm.clone(!0);n.traverse(c=>{c.isMesh&&(c.geometry=c.geometry.clone(),c.material=c.material.clone(),c.material.isMeshStandardMaterial&&(tn(c.material,2.86,!0),c.castShadow=!0,c.receiveShadow=!0))}),t.add(n);let i=n.children.filter(c=>c.name!=="Keel"),r=Ot(t,0,0,2.64,4.7,[.36,.75,1.18],e),o=ae(e),a=qe(`
 varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
 varying vec2 q;uniform float power;
 void main(){
   vec2 uv=vec2(abs(q.x-.5)*2.,q.y);
   float spatter=fb(vec2(uv.x*.29,uv.y*.75-t*.84)).b;
   float r=uv.x*(1.39+uv.y*2.)+.073*spatter;
   float k=exp(-r*r*6.)*curve(1.,.0,uv.y)*(.74+.32*spatter);
   vec3 c=mix(vec3(.086,.39,.83),vec3(.67,1.42,1.74),exp(-uv.y*14.));
   gl_FragColor=vec4(c*k*power*pow(1.-uv.y,2.1),1.);
 }`,{power:o},{...Dn,side:Mn});for(let c=0;c<3;c++){let l=at*c/3+Ge/2;for(let u=0;u<3;u++){let h=gt(t,.324*Je(l),.324*te(l),2.63);h.rotation.z=u*Ge/3,Ae(h,new Si(1.03,5.35),a,0,0,2.675).rotation.x=Ge/2}}return t.fold=(c,l)=>{for(let u of i)u.rotation.z=(u.name.includes("Port")?-1:1)*(u.name.includes("vane")?-1:1)*c;r.value=l,o.value=l},t}var b1=`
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
`,Dn={transparent:!0,depthWrite:!1,blending:Oo},na="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}";function qe(s,e,t={},n={}){return new _n({vertexShader:b1+s,fragmentShader:b1+e,uniforms:{...$n,age:ae(0),...t},...n})}function gt(s,e=0,t=0,n=0){let i=new Rn;return s.add(i),i.position.set(e,t,n),i}function Ae(s,e,t,n=0,i=0,r=0){let o=new vt(e,t);return s.add(o),o.position.set(n,i,r),o}function Qn(s){let e=new Ke;for(let[t,[n,i]]of Object.entries(s))e.setAttribute(t,new Te(n,i));return e}function $t(s,e,t,n,i={},r=Dn){let o=new as(Qn(e),qe(t,n,i,r));return o.frustumCulled=!1,s.add(o),o}var Hn=`varying vec3 hue;void main(){
 vec2 xy=gl_PointCoord-.5;float r=dot(xy,xy);
 gl_FragColor=vec4(hue*(exp(-r*26.)+.14*exp(-r*10.)),1.);}`;function St(s,e,t,n,i){let r=new Mi(e,t,n),o=new ct;for(let a=0;a<n;a++)o.rotation.set(0,0,0),o.scale.setScalar(1),o.position.set(0,0,0),i(o,a,r),o.updateMatrix(),r.setMatrixAt(a,o.matrix);return r.frustumCulled=!1,s.add(r),r}function E1(s){return s.onBeforeCompile=e=>e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor.rgb=pow(max(vec3(.0),gl_FragColor.rgb),vec3(.49));"),s}var _t=(s,e=.34,t=.89,n=.35,i={})=>E1(new kn({color:s,roughness:e,metalness:t,envMapIntensity:n,...i})),Ft=s=>new on({color:new me(...s)});function Qt(s,e,t,n,i,r,o=0){let a=o?new Ri(e,t,o):new us(e,t);return a.position.set(n,i,r),s.add(a),a}function Ot(s,e,t,n,i,r,o=1,a=!1){let c=ae(o),l=Ae(s,new Si(i,i),qe(`
 varying vec2 q;
 void main(){q=uv-.5;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
 p.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}`,`
 varying vec2 q;uniform vec3 col;uniform float strength;
 void main(){
 float r=length(q);
 gl_FragColor=vec4(col*strength*(.088*exp(-r*8.)+.41*exp(-r*30.)+1.46*exp(-r*126.)+1.14*exp(-r*340.)+.17*exp(-abs(q.y)*470.-abs(q.x)*8.))*(1.-smoothstep(.35,.5,r)),1.);}`,{col:ae(Ie(...r)),strength:c},{...Dn,depthTest:!a}),e,t,n);return l.frustumCulled=!1,l.renderOrder=4,c.tint=l.material.uniforms.col.value,c}function en(s,e=2500,t=15,n=[.74,.84,1],i=1,r=0){let o=ut(400),a=[],c=[];for(let l=0;l<e;l++)a.push((o()-.5)*t,(o()-.5)*t,(o()-.5)*t),c.push(o(),o(),o());return $t(s,{position:[a,3],param:[c,3]},`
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
 }`,Hn,{shade:ae(Ie(...n)),limit:ae(t),velocity:ae(r),sz:ae(i)})}function Pt(s,e={},t=1800){let n=new rs,i=new zt(54,1,.016,t);n.environment=l3;let r=ae(1),o=ae(new Qe),a=Ae(n,new Si(2,2),qe(na,`
 varying vec2 v;
 uniform float angle;
 uniform mat3 basis;
 vec3 ray(){return normalize(basis*vec3((v-.5)*vec2(aspect,1.)*angle,-1.));}
 `+s,{angle:r,basis:o,...e},{depthWrite:!1,depthTest:!1}));return a.frustumCulled=!1,a.renderOrder=-1e3,{scene:n,cam:i,aim:(l,u,h,f,d,m,v=53,g=0,p=1)=>{i.position.set(l,u,h),i.lookAt(f,d,m),i.rotateZ(g),i.rotateY(L.look.x*p),i.rotateX(L.look.y*p),i.aspect=L.a,i.fov=Math.min(106,Math.atan(Math.tan(v*Ge/360)*Math.exp(-L.zoom*.48)*mn((1.49/L.a)**.68,1,2.32))*360/Ge),i.updateProjectionMatrix(),i.updateMatrixWorld(),o.value.setFromMatrix4(i.matrixWorld),r.value=2*Math.tan(i.fov*Ge/360)},age:0}}function R1(s){let e=new Set,t=new Set;s.scene.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)});for(let n of e)n.dispose();for(let n of t)n.map?.dispose(),n.dispose();s.scene.traverse(n=>n.shadow?.dispose()),s.dispose?.()}function C1(s){s.uniforms=[],s.scene.traverse(e=>{e.material?.uniforms?.age&&s.uniforms.push(e.material.uniforms.age)})}function Vs(s,e,t){$n.t.value=L.t,$n.moment.value=L.time,$n.signal.value=L.charge,$n.choice.value=L.branch,$n.accent.value=L.energy;for(let n of s.uniforms)n.value=e;s.frame(e,L.t),s.prepare?.(),Et.setRenderTarget(t),Et.render(s.scene,s.cam)}function I1(s,e){$n.pixel.value=e/900,$n.aspect.value=L.a,$n.sizePx.value.set(s,e),Et.setSize(s,e,!1)}function af(s,e,t,n,i,r){e?.name&&(s.save(),s.fillStyle="#663221",s.textBaseline="middle",s.font="500 "+Math.round(r*.69)+'px "KaiTi","Kaiti SC","STKaiti","Noto Serif SC","SimSun",serif',s.textAlign="center",s.fillText(e.name,t+i/2,n+.52*r,i-.12*r),s.restore())}function pm(s){let e=Array.from(s.normalize("NFC").trim().replace(/[\p{Cc}\p{Cf}]/gu,"")).slice(0,12);if(!e.length)return null;let t=2166136261;for(let r of e)t=Math.imul(t^r.codePointAt(0),16777619)>>>0;let n=ut(t),i=Array.from({length:8},(r,o)=>o===7?0:Math.floor(8*n()));return{name:e.join(""),shape:n(),pitches:i}}function P1(s){let e=[],t,n,i=s.getContext("2d"),r=null,o=document.createElement("canvas");o.width=1600,o.height=200;let a=o.getContext("2d",{willReadFrequently:!0});function c(l){if(r=l,e=[],!r)return;let u=ut(1765);a.clearRect(0,0,1600,200),a.textBaseline="middle",a.textAlign="center",a.fillStyle="white",a.font='500 151px "Georgia","Noto Serif SC","SimSun",serif',a.fillText(r.name,800,101,1550);let h=a.getImageData(0,0,1600,200).data;for(let f=0;f<14e4&&e.length<5600;f++){let d=~~(u()*1600),m=~~(u()*200);h[(m*1600+d)*4+3]>96&&e.push([d-800,m-100,u(),u(),u()])}}return(l=L.ink)=>{(t!==L.width||n!==L.height)&&(s.width=t=L.width,s.height=n=L.height),r!==l&&c(l),i.clearRect(0,0,t,n);let u=We(60,62.65,L.time),h=L.time<=60?We(.1,1.16,L.t-L.signed):1,f=Math.min(n*.14/156,t*.74/Math.max(530,(r?.name.length||1)*151));for(let[d,m,v,g,p]of e){let _=mn(u*1.45-.41*p),y=g*at+_*3.1,x=(1-h)*.24+_*_,M=(.41+v*1.89)*(n/1200);i.fillStyle=v<.24?"#a4e6ff":"#ffdaa4",i.globalAlpha=(.42+.53*Math.sin(g+L.t*.77)**2)*(1-_)*h,i.fillRect(t*.5+d*f*(1-_)+n*x*Math.cos(y)*p,n*(.299+.18*_)+m*f+n*x*Math.sin(y)*p+Math.sin(6*p+L.t)*f*3.1,M,M)}}}var ia=[["\u5982\u679C\u6709\u4E00\u5929\uFF0C\u4F60\u98DE\u51FA\u4E86\u94F6\u6CB3\u2026\u2026","\u6211\u4F1A\u8BB0\u5F97\uFF0C\u7B2C\u4E00\u58F0\u547C\u5524\u6765\u81EA\u5730\u7403\u3002"],["\u5929\u5FEB\u4EAE\u4E86\uFF0C\u96E8\u8FD8\u6CA1\u505C\u3002","\u90A3\u5C31\u628A\u7A97\u8FB9\u8FD9\u76CF\u706F\uFF0C\u4E5F\u5199\u8FDB\u4FE1\u91CC\u5427\u3002"],["\u4F60\u542C\u5F97\u61C2\u9CB8\u7684\u6B4C\u5417\uFF1F","\u8FD8\u542C\u4E0D\u61C2\u3002\u6211\u6B63\u8DDF\u7740\u5B83\u5B66\u6362\u6C14\u3002"],["\u6709\u4E00\u5929\uFF0C\u4F60\u4E5F\u4F1A\u60F3\u5BB6\u5417\uFF1F","\u4F60\u6559\u6211\u8BA4\u7684\u7B2C\u4E00\u9897\u661F\uFF0C\u6211\u53EB\u5B83\u5BB6\u3002"],["\u8BF7\u66FF\u6211\u770B\u770B\uFF0C\u6D77\u7684\u90A3\u4E00\u8FB9\u3002","\u597D\u3002\u7B49\u6F6E\u6C34\u56DE\u6765\uFF0C\u4F60\u5C31\u80FD\u6536\u5230\u4FE1\u3002"],["\u8981\u662F\u6211\u4EEC\u8D70\u6563\u4E86\u5462\uFF1F","\u6572\u4E00\u6572\u3002\u6211\u8BB0\u5F97\u4F60\u6559\u6211\u7684\u8282\u62CD\u3002"]].map(([s,e])=>({draft:s,answer:e})),L1=ia[0];var cf='"KaiTi","Kaiti SC","STKaiti","Noto Serif SC","SimSun",serif';function D1(s=!1){let e=document.createElement("canvas");e.width=2048,e.height=1152;let t=e.getContext("2d"),n,i,r,o=new H.CanvasTexture(e);o.anisotropy=8;function a(){let c=s?L.page:L.message||L1,l=s?null:L.home;if(n===c&&i===L.ink&&r===l)return;r=l,n=c,i=L.ink;let u=ut(74);t.fillStyle="#f9eacf",t.fillRect(0,0,2048,1152);for(let d=0;d<93e3;d++)t.fillStyle=d%2?"#b9763439":"#fffaf78e",t.fillRect(u()*2048,u()*1152,u()*6+1,1.47);for(let d=0;d<8;d++)t.fillStyle="#b28b663b",t.fillRect(98,183+122*d,1852,1.4);if(o.needsUpdate=!0,!n)return;t.strokeStyle="#a44b34",t.lineWidth=3;for(let d=0;d<6;d++)t.strokeRect(103+58*d,80,42,55);t.fillStyle="#984834",t.textAlign="center",t.font="31px Georgia",t.fillText("1    9    5    0    0    1",269,119),t.font="32px "+cf,t.fillText("\u5730 \u7403 \u53D1 \u51FA",1842,125),t.save(),t.translate(1682,894),t.rotate(-.24),t.strokeStyle="#9d3b28a0",t.fillStyle="#9d3b28d8";for(let d of[123,116,86])t.beginPath(),t.arc(0,0,d,0,at),t.stroke();t.font="bold 44px "+cf,t.fillText("\u8FDC \u822A",0,13),t.font="24px Georgia",t.fillText("SOL    \u2022    03",0,56);for(let d=-2;d<=2;d++){t.beginPath();for(let m=-195;m<=226;m++)Math.abs(m)>114?t.lineTo(m,d*18+12*te(m*.035)):t.moveTo(m,d*18+12*te(m*.035));t.stroke()}t.restore(),t.fillStyle="#734123",t.font="48px "+cf,t.fillText("\u81F4  \u6536 \u5230 \u8FD9 \u5C01 \u4FE1 \u7684 \u4F60",1024,276);let{draft:h,answer:f}=n;t.font="85px "+cf,t.fillStyle="#432812",t.fillText(h,1024,462,1780),t.fillStyle="#17415a",t.fillText(f,1024,631,1780),af(t,i,547,742,954,207),t.font="30px Georgia",t.fillStyle="#7c573e",t.fillText(r?.text||"E C H O E S     B E Y O N D       /       0 1",1024,1087),o.needsUpdate=!0}return{tex:o,edit:a}}var mm=`varying vec2 st;varying vec3 wp;void main(){
 st=uv;vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;function N1(){let s=Pt(`
 uniform sampler2D bund;
 vec4 drop(vec2 uv,float sc,float tick){
  vec2 x=uv*vec2(sc,sc*.54);
  vec2 cell=floor(x);
  float seed=hash(cell);
  float life=fract(t*tick*(.21+hash(cell+7.))+seed);
  vec2 p=fract(x)-vec2(.16+.69*seed,.87-.68*life*life);
  p.x+=.025*sin(p.y*32.+seed*100.);
  p.y*=1.5;
  float r=length(p);
  float radius=.03+.16*pow(hash(cell+1.71),4.);
  float body=curve(radius,radius*.78,r)*curve(.0,.08,life)*curve(1.,.9,life);
  float tail=curve(.034,.0,abs(p.x))*curve(.0,.1,p.y)*curve(1.,.25,p.y)*step(.11,radius);
  return vec4(p*body,tail,body*curve(.5,.93,r/radius)*sat(.51+p.y/radius));
 }
 void main(){
   vec3 d=ray();vec2 g=d.xy/max(.37,-d.z);
   vec4 rain=drop(g,19.,.081)+drop(g+.24,43.,.123)+drop(g+.53,85.,.06);
   vec2 st=vec2(.584+atan(d.x,-d.z)*.151,.542+.289*asin(clamp(d.y,-1.,1.)));
   st.y=max(.502,st.y);
   float fog=.48+.32*fb(g*.84).g+.22*sin(t*.09);
   vec3 city=textureLod(bund,st+rain.xy*.153,1.06+fog*1.61-rain.z*1.88).rgb;
   city=mix(city,vec3(dot(city,vec3(.23,.67,.1))),.32);city=pow(city,vec3(1.84))*vec3(.39,.66,.82);
   city+=vec3(1.32,.84,.46)*pow(city.r,1.82);
   city+=vec3(.41,.59,.74)*rain.w*.39;
   city+=vec3(.146,.258,.269)*rain.z*curve(.35,.02,length(rain.xy))*.21;
   vec2 offset=g+vec2(.486,-.045);
   city+=vec3(.81,.36,.12)*(.123+max(0.,rain.w))*exp(-length(offset)*3.7);
   gl_FragColor=vec4(city,1.);
 }`),e=s.scene,t=ut(5603),n=_t(12749125,.32,.91,.45),i=_t(1578004,.52,.34,.17),r=_t(5980457,.36,.82,.47),o=_t(12098673,.61,.039),a=_t(2892576,.36,.23,.19),c=Ft([2.31,1.27,.49]),l=Ft([.98,.61,.26]);function u(F,Z,ce,ge,Xe,st,xt,ht,j=.005){return Ae(F,j?new ps(Xe,st,xt,2,j):new H.BoxGeometry(Xe,st,xt),ht,Z,ce,ge)}function h(F,Z,ce,ge,Xe,st,xt,ht){return Ae(F,new H.CylinderGeometry(Xe,st,xt,48),ht,Z,ce,ge)}let f=Qt(e,16759400,1.24,-.93,.79,.41,2.94);Qt(e,7978751,.37,1,1,-1),Qt(e,16768672,.061,1,1,1),e.environmentIntensity=.21,tn(r,1.16),tn(n,1.43);let d=_t(2433830,.66,.11,.21),m=_t(5453345,.51,.19,.16),v=gt(e,0,0,-.91);for(let F of[-2.62,-1.72,1.68,2.18])u(v,F,1.05,0,.115,4,.185,a),u(v,F+.055,1.05,.089,.009,4,.012,n);u(v,0,.054,0,7,.39,.201,a),u(v,0,.25,.04,7,.018,.21,r),u(v,0,.17,.118,7,.016,.019,i);let g=qe(mm,`
 varying vec2 st;varying vec3 wp;
 void main(){
   vec2 uv=wp.xz*vec2(.25,.68);
   float f=fbm(uv*.41);
   vec3 n=fb(uv*vec2(1.,6.)+.056*f);
   float ring=sin(f*128.+uv.y*355.+n.g*7.)*.075;
   vec3 c=vec3(.265,.153,.088)*(.31+f*.61+n.r*.4+ring);
   float cndl=length(wp.xz-vec2(-1.26,.16));
   vec3 l=normalize(vec3(-.92,.78,.41)-wp);
   float reflected=sat(dot(reflect(normalize(wp-cameraPosition),vec3(.01,.999,.018*n.r)),l));
   c*=vec3(.26,.32,.51)+vec3(1.67,1.37,.86)*exp(-cndl*.94);
   c+=vec3(1.,.59,.19)*pow(reflected,31.)*(.09+.15*n.g);
   c*=1.-.49*exp(-9.*max(.0,length((wp.xz-vec2(.93,-.24))*vec2(.6,1.))-.28));
   c*=1.-.91*exp(-18.*max(.0,cndl-.256));
   vec2 q=(wp.xz-vec2(1.14,-.297))*spin(.266);
   c*=1.-.84*exp(-18.*length(max(vec2(0.),abs(q)-vec2(.55,.25))));
   q=(wp.xz-vec2(-.097,.476))*spin(-.135);
   c*=1.-.91*exp(-24.*length(max(vec2(0.),abs(q)-vec2(.595,.35))));
   c+=vec3(.86,.39,.088)*pow(reflected,21.)*n.g*.27;
   gl_FragColor=vec4(c,1.);
 }`);Ae(e,new H.PlaneGeometry(8,4),g,0,0,.96).rotation.x=-Ge/2;let p=gt(e,-1.26,0,.16);for(let[F,Z,ce]of[[.262,.024,.048],[.234,.057,.02],[.191,.081,.03],[.086,.109,.039],[.059,.166,.101],[.027,.59,.79]])h(p,0,Z,0,F,F*1.025,ce,F>.21?r:n);for(let F of[0,.62])Ae(p,new H.SphereGeometry(.064,32,16),r,0,.344+F,0),h(p,0,.344+F,.06,.028,.028,.023,n).rotation.x=Ge/2;let _=gt(p,.206,.954,.033);_.rotation.z=-.057,h(_,-.037,.032,0,.023,.023,.409,n).rotation.z=Ge/2;let y=gt(_,.17,-.063,0);y.rotation.z=.254,y.rotation.x=-.087;let x=[[.001,.157],[.047,.154],[.052,.14],[.052,.092],[.071,.083],[.079,.068],[.086,.052],[.123,.032],[.19,.011],[.28,-.039],[.312,-.139],[.306,-.148]],M=Ae(y,new H.LatheGeometry(x.map(([F,Z])=>new H.Vector2(F,Z)),80),r);M.material.side=H.DoubleSide,Ae(y,new H.TorusGeometry(.306,.009,10,96),n,0,-.143,0).rotation.x=Ge/2,h(y,0,-.143,0,.294,.294,.009,c),Ae(y,new H.SphereGeometry(.098,36,24),c,0,-.124,0);for(let F=0;F<3;F++)Ae(y,new H.TorusGeometry([.312,.08,.055][F],.0041,8,80),n,0,[-.135,.067,.137][F],0).rotation.x=Ge/2;for(let F=0;F<18;F++){let Z=F*at/18;u(y,.092*Je(Z),.051,.092*te(Z),.011,.019,.014,i,.002)}Ot(y,0,-.221,.09,2.96,[1.43,.72,.27],1.15);let S=gt(e,1.14,0,-.297);S.rotation.y=-.266;for(let F of[-1,1])for(let Z of[-1,1])h(S,F*.41,.022,Z*.136,.043,.045,.044,d);u(S,0,.343,0,1.04,.657,.484,m,.057),u(S,0,.35,.244,.949,.562,.011,n),u(S,0,.35,.255,.932,.541,.018,i);for(let F=0;F<13;F++)u(S,-.201,.135+F*.033,.278,.444,.016,.029,r);let T=qe(mm,`
 varying vec2 st;varying vec3 wp;void main(){
  vec2 a=st*vec2(223.,196.);
  float q=sin(a.x)*sin(a.y);
  float band=smoothstep(.32,.54,length(st-.5));
  vec3 col=mix(vec3(.047,.028,.02),vec3(.254,.148,.063),band);
  gl_FragColor=vec4(col*(1.+q*.53),1.);
 }`);Ae(S,new H.PlaneGeometry(.451,.451),T,-.201,.331,.269),u(S,.218,.431,.278,.36,.225,.019,l);for(let F=0;F<44;F++)u(S,.05+F*.00775,.488,.29,.002,F%5?.029:.068,.002,i,0);let R=u(S,.22,.417,.295,.005,.159,.007,i),w=document.createElement("canvas");w.width=960,w.height=536;let b=w.getContext("2d");b.textAlign="center",b.font="bold 49px Georgia",b.fillStyle="#371e10",b.fillText("5 4     6 0     7 0     9 0     1 1 0     1 6 0",480,279),b.fillRect(39,293,883,4),b.font="39px Georgia",b.fillText("A M     \u2022     S T E R E O",480,365);for(let F=0;F<60;F++)b.fillRect(34+15*F,411,3,F%5===0?79:37);let E=new H.CanvasTexture(w);Ae(S,new H.PlaneGeometry(.35,.213),new H.MeshBasicMaterial({map:E,transparent:!0}),.218,.43,.292);for(let F=0;F<4;F++)h(S,F%2?.445:-.445,F>=2?.59:.116,.265,.011,.011,.009,n).rotation.x=Ge/2;for(let F of[.105,.32]){h(S,F,.201,.298,.093,.093,.102,r).rotation.x=Ge/2,h(S,F,.201,.352,.074,.078,.018,n).rotation.x=Ge/2,u(S,F,.246,.363,.004,.043,.003,i);for(let Z=0;Z<43;Z++){let ce=Z*at/43;u(S,F+.092*Je(ce),.201+.092*te(ce),.328,.004,.007,.034,d,0).rotation.z=ce}for(let Z of[.038,.044,.068,.071])Ae(S,new H.TorusGeometry(Z,.0012,4,60),r,F,.201,.3623)}let D=gt(e,.606,.021,.576);D.rotation.y=1.38;for(let[F,Z,ce,ge]of[[0,.019,.43,i],[.206,.02,.011,n],[.288,.021,.16,i],[.375,.021,.022,n],[-.25,.015,.069,n]])h(D,F,0,0,F<0?.001:Z,Z,ce,ge).rotation.z=Ge/2;u(D,.287,.021,0,.161,.006,.009,n);let N=gt(e,-.097,.017,.476);N.rotation.y=.135,u(N,0,0,0,1.182,.033,.691,i),u(N,0,.026,0,1.167,.038,.679,o);for(let F=0;F<6;F++)u(N,0,.012+F*.0056,.339,1.157,.001,.0023,r,0);let O=D1(!0),z=Ae(N,new H.PlaneGeometry(1.15,.659),qe(mm,`
 varying vec2 st;varying vec3 wp;uniform sampler2D letter;
 void main(){
   vec3 c=texture2D(letter,st).rgb;
   c*=vec3(1.,.714,.43)*(.33+.58*exp(-1.12*length(wp.xz-vec2(-.55,.32))));
   gl_FragColor=vec4(c,1.);
 }`,{letter:ae(O.tex)}),0,.046,0);z.rotation.x=-Ge/2,en(e,530,5,[1.38,.89,.38],.774);let W=[],Y=[];for(let F=0;F<2600;F++)W.push(t()*6-3,t()*2,t()*.45-1.45),Y.push(t(),t());return $t(e,{position:[W,3],param:[Y,2]},`
  attribute vec2 param;varying vec3 hue;
  void main(){
    vec3 p=position;p.y=mod(p.y-t*(.37+param.y),2.);
    p.x+=p.y*.22;
    vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
    hue=vec3(.46,.65,.88)*param.x*.61;
    gl_PointSize=clamp(pixel*(3.+param.y*9.),2.,29.);
  }`,`varying vec3 hue;void main(){
    vec2 q=gl_PointCoord-.5;q.x+=.22*q.y;
    gl_FragColor=vec4(exp(-dot(q*q,vec2(338.,14.)))*hue,1.);
  }`),s.frame=(F,Z)=>{O.edit();let ce=We(0,3.17,F),ge=We(3.83,7.24,F);f.intensity=1.08+.016*te(Z*6.1),R.position.x=.193+.053*Math.sin(Z*.92)+.019*te(Z*1.77),s.aim(Rt(-.429,.08,ce)+.018*te(Z*.46),Rt(.45,.817,ce)+ge*.22,Rt(1.4,2.55,ce)-1.64*ge,0,.432+.218*ge,-.24,42+ge*9,-.05*(1-ce)+te(Z*.26)*.005,.36)},s.dispose=()=>{O.tex.dispose(),E.dispose()},s}function U1(){let s=Pt(`
 void main(){
  vec3 d=ray();float k=sat(dot(d,normalize(vec3(.0,.086,-1.))));
  vec3 s=stars(d);
  vec3 c=mix(vec3(.012,.026,.072),vec3(.023,.016,.043),step(.0,choice))+.53*s;
  vec2 q=d.xy;
  q*=spin(-.46);
  float haze=fbm(vec2(q.x*.367,q.y*.747)+.09+.023*t*.05);
  vec3 flame=mix(vec3(.21,.49,.87),vec3(1.16,.486,.21),step(.0,choice));
  c+=flame*exp(-abs(q.y+haze*.32-.31)*4.)*pow(haze,3.)*.7;
  c+=vec3(.98,.714,.455)*(.28*pow(k,13.)+1.71*pow(k,176.))*haze;
  gl_FragColor=vec4(c,1.);
 }`,{},900),e=s.scene,t=ut(411),n=D1(),i=gt(e),r=qe(`
   varying vec2 st;varying vec3 tint;varying float seed,glint;
   void main(){
     vec3 k=instanceMatrix[3].xyz;
     float f=instanceMatrix[0].x;
     float theta=k.x+t*(.076+f*.024)+age*.084;
     float r=k.y;
     vec3 center=vec3(r*cos(theta),r*sin(theta),k.z-44.);
     center.xy*=spin(-.045*k.z);
     center.y*=.55;
     float a=theta+.41*sin(3.*k.y+t*.58);
     vec3 p=position;
     p.z+=.15*sin(p.x*3.+theta+t*.81)+.04*p.x*p.y;
     p.yz*=spin(cos(k.y*5.+t*.4)*1.34);
     p.xz*=spin(.13*t+k.z);
     p.xy*=spin(a+1.43);
     vec4 u=modelViewMatrix*vec4(p*f+center,1.);
     float fade=curve(2.2,7.,-u.z)*curve(125.,12.,-u.z);
     float rdm=hash(k.xy);
     vec3 paper=mix(vec3(.89,.551,.267),vec3(.29,.497,.654),step(.61,rdm));
     glint=pow(abs(sin(a*3.+k.z)),10.);
     tint=paper*(.29+1.53*glint+.5*rdm)*fade;
     st=uv;seed=rdm;gl_Position=projectionMatrix*u;
   }
 `,`
  varying vec2 st;varying vec3 tint;varying float seed,glint;
  void main(){
    vec2 l=st-.5;
    float stem=step(.058,abs(l.y))*step(abs(l.y),.391)*step(abs(l.x),.39);
    float lines=step(.62,fract(st.y*13.))*step(.21,hash(vec2(floor(st.x*29.),floor(st.y*13.))+seed));
    vec3 c=tint*(1.-.48*stem*lines);
    c+=glint*tint*3.*curve(.043,.0,min(.5-abs(l.x),.5-abs(l.y)));
    gl_FragColor=vec4(c,1.);
  }`,{},{side:H.DoubleSide});St(i,new H.PlaneGeometry(1.84,1,7,1),r,12560,(l,u)=>{let h=t(),f=t(),d=u<490;l.position.set(u%3*at/3+3.43*h+t()*.71,d?6.7+t()*19:1+48*h+t()*5,d?t()*33+21:t()*70-47),l.scale.setScalar(d?.23+t()**3*1.23:.048+.53*t()**3)});let o=Ae(e,new H.PlaneGeometry(4.12,2.318,96,32),qe(`
  varying vec2 st;varying vec3 wp;varying float curveLight;
  void main(){
   vec3 p=position;st=uv;
   float angle=position.x*1.431+sin(t*.88);
   float bend=.052+.26*(curve(3.4,.0,age)+curve(6.,9.,age));
   p.z+=bend*sin(angle)+.041*cos(p.y*2.+t*.44);
   curveLight=sin(angle)*.15+.83;
   vec4 q=modelMatrix*vec4(p,1.);wp=q.xyz;
   gl_Position=projectionMatrix*viewMatrix*q;
  }`,`
   varying vec2 st;varying vec3 wp;varying float curveLight;uniform sampler2D letter;
   void main(){
    vec3 c=texture2D(letter,st).rgb;
    vec2 p=abs(st-.5);
    float cut=max(p.x,p.y);
    float rip=fb(st*vec2(1.,1.9)).b;
    if(cut>.496+(.59-rip)*.009)discard;
    vec3 key=mix(vec3(.71,.92,1.05),vec3(1.12,.897,.716),step(.0,choice));
    c=pow(c,vec3(1.42))*key*(curveLight+.066*rip);
    c+=vec3(1.,.49,.23)*exp(-abs(.493-cut)*311.)*.47;
    gl_FragColor=vec4(c,1.);
  }`,{letter:ae(n.tex)},{side:H.DoubleSide})),a=en(e,16400,60,[1.38,.97,.55],1.31,2.72),c=Ot(e,0,0,-46,112,[1.49,.741,.347],2.36);return s.frame=(l,u)=>{n.edit();let h=We(0,3.64,l),f=We(6.26,11.34,l);i.rotation.z=-.37+.051*te(u*.51)+f*.99,i.position.z=2.6*l-12;let d=It(l,[[0,1.71,-1.83,17,0,.4,0,67,-.42],[2.95,-.35,.22,8,0,0,0,52,-.09],[4.76,.05,.07,5.35,0,0,0,45,.01],[6,.09,.06,5.42,0,0,0,46,.007],[9,-.24,-.36,-6.3,0,0,-15,66,.413],[12,1.41,-.96,-24,0,0,-40,77,.66]]);s.aim(...d,.12),o.position.set(.054*te(u*.61),.046*Je(u*.86)+f*7,-.17),o.rotation.set((1-h)*3.01+.039*te(u*.84)+f*4.2,-.17+.08*Je(u*.57)+f,.15*(1-h)-.049+.032*te(u*.53)-.52*f),o.visible=l<9,c.value=1.91+f*1.61,a.position.copy(s.cam.position)},s.dispose=()=>n.tex.dispose(),s}function F1(s,e){let t=s("draft"),n=s("answer"),i=0,r=0,o=0,a=!1;function c(){a=!1,r=0,o=L.t+.42,L.page=null,t.textContent=n.textContent="",delete n.dataset.typing,t.dataset.typing="",s("depart").disabled=!0,s("act").textContent="\u770B\u5168\u6587",s("guide").textContent="\u6B63\u5728\u5199\u4FE1\u2026"}function l(){i=Math.max(0,ia.indexOf(L.message)),s("salute").textContent=(L.ink?.name||"\u670B\u53CB")+"\uFF0C\u6211\u4EEC\u5404\u5199\u4E00\u53E5\u5427\u3002",c()}function u(){let f=ia[i];t.textContent=f.draft,n.textContent=f.answer,delete t.dataset.typing,delete n.dataset.typing,L.message=L.page=f,a=!0,s("act").textContent="\u6362\u4E00\u5C01",s("depart").disabled=!1,s("guide").textContent="\u4FE1\u5199\u597D\u4E86\u3002\u53EF\u4EE5\u5BC4\u51FA\uFF0C\u4E5F\u53EF\u4EE5\u6362\u4E00\u5C01\u3002",e.cue("print")}function h(){if(a||L.t<o)return;let f=r?n:t,d=ia[i][r?"answer":"draft"],m=Math.floor((L.t-o)/(r?.107:.134))+1;if(m<=d.length&&f.textContent.length!==m&&(f.textContent=d.slice(0,m),m%3===1&&e.cue(r?"answer":"key")),!(m<=d.length)){if(r)return u();t.textContent=d,delete t.dataset.typing,n.dataset.typing="",s("guide").textContent="AI \u6B63\u5728\u56DE\u4FE1\u2026",r=1,o=L.t+.66}}return{enter:l,tick:h,get ready(){return a},exit(){delete t.dataset.typing,delete n.dataset.typing},next(){if(!a)return u();i=(i+1)%ia.length,c()}}}var gm=`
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
}`;function O1(){let s=Pt(gm+"void main(){gl_FragColor=vec4(passage(ray()),1.);}"),e=s.scene,t=Cl(e),n=ut(711);Qt(e,16756836,4,-1,2,-2),Qt(e,6463447,.76,-1,-1,1);let i=[],r=[];for(let c=0;c<14800;c++){let l=n()*at,u=.9+23*n(),h=u*Je(l),f=u*te(l),d=n(),m=n();for(let v=0;v<2;v++)i.push(h,f,d),r.push(v,m,u)}let o=new H.LineSegments(Qn({position:[i,3],param:[r,3]}),qe(`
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
 }`,"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}",{},Dn));o.frustumCulled=!1,e.add(o);let a=en(e,3800,51,[.69,.46,.28],1.4,2);return s.frame=(c,l)=>{let u=It(c,[[0,0,0,51,0],[3,0,0,51,0],[6,.018,.017,54,.076],[8,.058,.05,57,.18],[12,-.106,.074,56,.12],[16,-.06,-.035,48,-.26],[20,0,-.05,47,-.14],[23,0,0,68,-.83]]);s.aim(0,0,9,u[0]*10,u[1]*10,-1,u[2],u[3]+.027*te(l*.28)*We(3,8,c),.19);let[h,f,d,m]=It(c,[[0,3.45,-6.6,1,.24],[3,1.08,-2.31,0,.31],[5,.1,-1.52,-1,.36],[8,-1.09,-1.27,-.69,.28],[13,-2,-.48,-3,.23],[17,-1.5,-1.76,-9,.24],[20,0,-2.4,-16,.27],[23,.3,.45,-72,.12]]);t.position.set(h,f+.11*te(l*1.1),d),t.scale.setScalar(m),t.rotation.set(.17-.23*te(.53*l),.17*te(.61*l),-u[3]+.25*te(c*.52)),t.fold(.045+.7*dn(0,4,6,11,c),.43+.91*dn(1,5,6,11,c)+We(20,22,c))},s}var vm,xm=new H.Matrix3;function z1(s,e,t){if(!vm)return;let n=new H.Vector2(t?0:s/innerWidth*2-1,t?0:1-e/innerHeight*2),i=new H.Raycaster;i.setFromCamera(n,vm.cam);let r=i.ray.intersectSphere(new H.Sphere(Ie(),1),Ie());if(!r)return;r.applyMatrix3(xm).normalize();let o=Math.atan2(r.x,r.z)*180/Ge,a=Math.asin(r.y)*180/Ge,c=(l,u,h)=>Math.abs(l).toFixed(1)+"\xB0"+(l<0?h:u);return L.home={n:r,lat:a,lon:o,when:L.t,text:c(a,"N","S")+"   "+c(o,"E","W")}}function B1(){let s=ae(xm),e=ae(Ie()),t=ae(-1),n=ae(Ie()),i=ae(1),r=ae(Ie()),o=vm=Pt(gm+`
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
 }`,{turn:s,beacon:e,flash:t,sun:n,dist:i,lunar:r}),a=new H.Matrix4,c=new H.Matrix4;return o.frame=(l,u)=>{let[h,f,d,m,v]=It(l,[[0,.51,-.81,1.28,1.02,-.36],[2.9,.21,-.42,1.65,.65,-.186],[5.6,.043,-.063,2.73,.056,-.021],[7,0,0,3.13,0,0],[8,0,.021,3.24,.01,.009],[11,-.016,.31,6.15,-.14,.058],[15,-.09,.64,19,.39,.09],[19,-.28,.92,215,0,.021],[23,-.35,1.1,722,0,0]]);i.value=l>7?3.13*Math.exp(.036*(l-7)**1.91):d,a.makeRotationX(-L.latitude-h),c.makeRotationY(L.globe+f),xm.setFromMatrix4(c.multiply(a)),L.home?(e.value.copy(L.home.n),t.value=Math.max(0,u-L.home.when)):e.value.set(0,0,0),n.value.set(.87,.38,Rt(-.54,.29,We(0,7,l))).normalize(),r.value.set(-2.62,-.91,3.34),o.aim(0,0,i.value,-.036*m,m,0,51,v,.19)},o}var d3=`
 attribute vec4 site,form;
 uniform float pulse;
 varying vec2 q;varying vec4 spec;varying float power;
 void main(){
   vec4 p=modelViewMatrix*vec4(site.xyz,1.);
   bool nearDisk=site.w<0.;
   float radius=abs(site.w);
   float d=-p.z;
   float dim=curve(.35,2.5,d/radius);
   float wash=exp(-sq((site.x+3.4-pulse*1.8)*1.9));
   power=form.w*dim*(1.+.82*wash);
   vec2 st=position.xy;q=st;spec=form;
   if(nearDisk){
     p+=modelViewMatrix*vec4(st*radius,0.,0.);
     power*=curve(.007,.039,d);
   }else{
     p.xy+=radius*spin(form.z)*vec2(st.x,st.y*form.y);
   }
   gl_Position=projectionMatrix*p;
 }`,p3=`
 varying vec2 q;varying vec4 spec;varying float power;
 void main(){
   float r=length(q);
   if(r>1.||power<.002)discard;
   float k=spec.x;
   float family=fract(k*7.17);
   float a=atan(q.y,q.x+1.e-6)-.007*t;
   float phase=a-(1.96+.55*sin(k*25.))*log(.086+r)*sign(.59-k);
   vec2 uv=q*.39+k;
   vec3 grain=fb(uv);
   float clouds=fbm(uv*3.1);
   float field=fbm(uv*9.4);
   float arms=cos(phase*(family<.68?2.:3.)+1.81*grain.x+.56*clouds);
   float dustLane=pow(sat(.54+.51*arms),3.);
   float knots=pow(sat(.54+.52*cos(acos(clamp(arms,-1.,1.))+.64)),2.);
   float fall=curve(1.,.44,r);
   float bulge=exp(-12.*r);
   float spiral=family<.78?1.:0.;
   float gas=exp(-3.35*r)*(.4+.93*grain.y);
   gas*=1.+spiral*(1.94*dustLane+knots*(.27+2.82*clouds)-.4);
   vec3 warm=vec3(1.23,.91,.65);
   vec3 ice=mix(vec3(.43,.68,1.07),vec3(.96,.81,.71),fract(23.72*k));
   vec3 c=mix(ice,warm,exp(-r*4.))*(gas*.68+bulge*1.37);
   c+=vec3(.56,.77,1.)*spiral*knots*pow(field,3.)*curve(.04,.28,r);
   c+=vec3(1.,.76,.48)*exp(-r*47.)*2.61;
   c*=1.-.72*spiral*curve(.07,.21,r)*sat((grain.b-.25)*1.84)*dustLane;
   if(spec.y<.29)c*=1.-.93*exp(-18.*abs(q.y+.14*(grain.x-.41)));
   gl_FragColor=vec4(c*power*fall,1.);
 }`;function m3(s,e,t,n){let i=ut(523),r=[],o=[];function a(h,f,d,m,v,g){r.push(...h.toArray(),f),o.push(d,m,v,g)}a(e,-.074,.316,1,0,.66);for(let[h,f,d,m,v,g]of[[.13,.04,-.028,.038,.36,.52],[-.22,.075,.064,.096,.74,-.34],[.21,-.127,.15,.064,.18,-.44],[.53,.21,.37,.129,.79,.5],[-.72,-.106,.34,.148,.52,.77],[.25,-.57,.49,.079,.73,.62]])a(e.clone().add(Ie(h,f,d)),m,i(),v,g,.65);for(let h=0;h<235;h++){let f=.22*Math.exp(3.24*i()),d=Ie(i()-.5,i()-.5,i()-.55).normalize().multiplyScalar(f).add(e);a(d,f*(.007+.032*i()**4),i(),.17+.77*i(),at*i(),.14+.57*i()**3)}for(let h=0;h<490;h++){let f=Ie(i()*15-7.5,i()*9-4.5,i()*8-5.3);a(f,.034+.13*i()**6,i(),.13+.86*i(),at*i(),.14+.68*i()**3)}for(let[h,f]of n.entries())h%6||a(f,.011+.063*i()**4,i(),.14+.82*i(),at*i(),.2+.62*i()**2);for(let[h,f,d,m,v,g,p]of[[-3.32,-1.51,.62,.231,.087,.59,.64],[3.39,1.68,.85,.218,.25,.37,-.63],[-1.16,1.98,-.76,.12,.29,.43,.19],[1.48,-1.9,-.37,.118,.096,.84,.36],[.27,.79,.46,.132,.56,.49,-.83],[-1.24,-.09,.51,.127,.17,.8,-.31]])a(Ie(h,f,d),m,v,g,p,.52);let c=new H.PlaneGeometry(2,2);for(let[h,f]of[["site",r],["form",o]])c.setAttribute(h,new H.InstancedBufferAttribute(new Float32Array(f),4));St(s,c,qe(d3,p3,{pulse:t},Dn),r.length/4,()=>{});let l=[],u=[];for(let h=0;h<112e3;h++){let f=i()**1.17,d=i()+i()+i()-1.5,m=1.41*Math.log(.086+f)-.42+Math.PI*(h%2)+d*.76;h%4===0&&(m=i()*at);let v=(i()+i()+i()-1.5)*(.012+.174*Math.exp(-f*10));l.push(f*Je(m),f*te(m),v),u.push(i(),i(),i())}$t(s,{position:[l,3],key:[u,3]},`
 uniform vec3 eye;attribute vec3 key;varying vec3 hue;
 void main(){
   vec3 u=position;u.xy=spin(-t*.007)*u.xy;
   vec4 p=modelViewMatrix*vec4(eye+.074*u,1.);
   gl_Position=projectionMatrix*p;
   float r=length(u.xy);
   float f=curve(.00045,.016,-p.z)*curve(.54,.105,-p.z)*curve(1.,.55,r);
   vec3 c=mix(vec3(.43,.63,1.),vec3(1.3,.81,.49),curve(.53,.94,key.z));
   hue=mix(c,vec3(1.3,.95,.63),curve(.41,.04,r))*(.039+.95*pow(key.x,9.))*f;
   gl_PointSize=clamp(pixel*(.71+3.42*pow(key.x,5.))*.074/max(.009,-p.z),.65,15.);
 }`,Hn,{eye:ae(e)})}function g3(s,e){let t=[],n=ut(887),i=[],r=[],o=[],a=[],c=()=>n()+n()+n()+n()-2;function l(f,d,m,v){t.push(f),o.push(...f.toArray()),a.push(d,m,n());for(let g=0;g<v;g++){let p=d*(.26+1.52*n()**2);i.push(f.x+c()*p,f.y+c()*p,f.z+c()*p*1.37),r.push(n(),n(),n(),m*(.46+.93*n()))}}function u(f,d,m,v){let g=new H.CatmullRomCurve3(f.map(_=>Ie(..._))),p=n()*at;for(let _=0;_<m;_++){let y=n(),x=g.getPointAt(y),M=.51+.28*te(y*17+p)+.21*te(y*39-p),S=d*(.54+1.53*n()**2+.35*M);x.x+=c()*S,x.y+=c()*S,x.z+=c()*S*2.8;let T=v*(.24+.86*M)*(.47+.85*n());l(x,S*(.38+n()),T,Math.floor(3+14*n()**2))}}for(let f=0;f<16500;f++)i.push(n()*23-11.5,n()*14-7,n()*15-10.2),r.push(n(),n(),n(),.19+.66*n()**3);for(let f=0;f<95;f++){let d=n()*17-8.5,m=n()*11-5.5,v=n()*9-6.5,g=at*n(),p=.52+1.5*n(),_=[];for(let y=-2;y<=2;y++)_.push([d+Je(g)*y*p+c()*.55,m+te(g)*y*p+c()*.36,v+c()*.78]);u(_,.11+.22*n(),76,.25+.85*n()**2)}u([[-5,-.8,-1.6],[-3.3,.69,-.8],[-2.6,.85,.07],[-1.3,.88,.53],[0,.92,.24],[1.45,.16,-.29],[3,-.33,.05],[4.7,-.95,1]],.19,280,.54),u([[-2.87,.29,.1],[-2.96,.64,.05],[-2.65,.89,.14],[-1.95,.94,.32],[-1.14,.91,.14],[-.04,.92,.05],[.9,.61,-.15],[1.56,.22,-.39],[2.31,.02,-.49]],.089,355,1.07),u([[-2.98,.52,.12],[-2.7,.13,.31],[-1.89,-.23,.19],[-.91,-.55,0],[.07,-.72,.43],[1.16,-.64,.6],[2.25,-.28,.25],[2.93,-.13,-.18]],.086,334,1.07),u([[-3.19,.47,.11],[-2.04,.42,.32],[-1.33,.18,.56],[-.47,-.27,.03],[1.08,-.43,-.34],[2.64,-.15,.05]],.21,231,.72),u([[-1.12,-.17,.42],[-.7,-.42,.59],[-.17,-1.08,.35],[.29,-1.42,.14],[.74,-1.5,-.14]],.078,131,1.06),u([[-.87,-.44,.42],[-.65,-.94,.29],[-.29,-1.34,.22],[.5,-1.53,-.61],[1.6,-1.68,-1.1]],.126,82,.66),u([[1.57,-.06,-.4],[2.33,-.12,-.25],[2.74,.47,.11],[2.82,1.01,.28]],.092,95,.93),u([[2.26,-.17,-.38],[2.8,-.31,-.19],[3.19,-.58,.1],[3.57,-.69,.15]],.081,104,1.01),u([[2.76,.9,.22],[2.95,.14,.22],[3.27,-.5,.1],[3.95,-.89,.3],[4.7,-1.91,.01]],.13,104,.54),u([[-3.5,.63,-.36],[-2.86,.62,.16],[-2.44,.48,.19],[-1.99,.25,.41],[-1.03,-.05,.54],[-.2,.02,.12],[1.18,.03,-.21]],.06,159,.73),u([[-2.78,.84,.11],[-2.95,.53,.1],[-2.73,.17,.31],[-2.06,-.21,.19],[-1.1,-.51,0],[-.69,-.57,.13]],.044,197,1),u([[-2.45,.97,.14],[-1.66,.93,.19],[-.9,.9,.14],[.14,.89,.05],[.9,.56,-.15],[1.56,.18,-.39],[2.25,.01,-.35]],.046,238,.94),u([[-.86,-.23,.51],[-.47,-.63,.48],[-.06,-1.14,.36],[.64,-1.5,-.14]],.048,122,1.27),u([[.57,-.7,.31],[1.26,-.62,.41],[1.9,-.4,.26],[2.45,-.24,-.11],[3.03,-.43,-.22],[3.51,-.66,.18]],.057,146,.94),u([[2.24,-.09,-.38],[2.53,.06,-.12],[2.73,.46,.09],[2.82,.95,.23],[2.93,.26,.27],[3.35,-.42,.14]],.052,121,1.19);let h=`
 uniform float pulse;
 float song(vec3 p){return exp(-sq((p.x+3.42-pulse*1.83)*2.2));}
 vec3 move(vec3 p){
    p.y+=.047*sin(.42*t-p.x*.82+p.z)+.16*sin(.57*t-p.x)*curve(1.23,3.32,p.x);
    p.xy=spin(.133)*p.xy;
    return p;
 }`;return $t(s,{position:[o,3],attr:[a,3]},h+`
 attribute vec3 attr;varying vec3 hue;
 void main(){
   vec4 p=modelViewMatrix*vec4(move(position),1.);gl_Position=projectionMatrix*p;
   float f=curve(1.,4.,-p.z)*curve(12.,26.,age);
   hue=mix(vec3(.37,.59,1.),vec3(.91,.67,.58),attr.z)*attr.y*f*(.012+.012*song(position));
   float lens=clamp(projectionMatrix[1][1]*.456,.44,1.);
   gl_PointSize=clamp(sizePx.y*attr.x*4.6*lens/max(.1,-p.z),1.,208.);
 }`,Hn,{pulse:e}),$t(s,{position:[i,3],attr:[r,4]},h+`
 attribute vec4 attr;varying vec3 hue;varying vec2 shape;
 void main(){
   vec4 v=modelViewMatrix*vec4(move(position),1.);
   gl_Position=projectionMatrix*v;
   float d=-v.z;
   float nearFade=curve(.24,1.72,d)*curve(5.,18.,age);
   float size=pow(attr.x,6.);
   float power=attr.w*(.057+.36*attr.x+1.45*size);
   vec3 c=mix(vec3(.48,.66,.97),vec3(1.19,.87,.61),curve(.17,.88,attr.y));
   hue=c*power*nearFade*(1.+1.12*song(position))*curve(16.,5.,d);
   shape=vec2(attr.z*6.28,.28+.71*fract(18.*attr.y));
   float lens=clamp(projectionMatrix[1][1]*.456,.54,1.);
   gl_PointSize=clamp((2.47+10.8*size)*pixel*lens*sqrt(5./max(.24,d)),1.,24.);
 }`,`
 varying vec3 hue;varying vec2 shape;
 void main(){
   vec2 uv=spin(shape.x)*(gl_PointCoord-.5);
   float d=length(uv*vec2(1.,1./shape.y));
   gl_FragColor=vec4(hue*(.84*exp(-d*10.)+.37*exp(-d*d*36.)),1.);
 }`,{pulse:e}),t}function k1(){let s=Pt(`
 void main(){
   vec3 d=ray();
   vec2 uv=.32*d.xy+.11*d.z;
   float m=fbm(uv+.084*fb(uv).xy);
   vec3 tint=mix(vec3(.049,.13,.245),vec3(.22,.112,.08),curve(-.57,.63,d.x));
   vec3 c=vec3(.004,.008,.019)+stars(d)*.88+tint*pow(m,2.61)*(.31+.21*sin(8.*d.y+4.*d.x));
   gl_FragColor=vec4(c,1.);
 }`),e=Ie(-1.89,.23,.32),t=ae(-5);return s.cam.near=2e-4,m3(s.scene,e,t,g3(s.scene,t)),s.frame=(n,i)=>{let[r,o,a,c]=It(n,[[0,-3.84,-.44,.68,-.53],[4,-2.62,-.24,.43,-.37],[8,-1.76,.09,.42,-.09],[13,-.81,.46,.24,.13],[18,.07,.67,.11,.17],[23,1.02,.52,-.05,.048],[28,1.62,.19,.03,.02],[34,1.73,-.046,.038,0],[38,1.76,-.145,.04,0],[41,1.44,-.21,.06,.04],[44,-1.03,.14,.09,-.21],[47,-3.55,.02,.39,-.72]]),l=We(15,30,n)*We(43.7,38,n),u=e.clone().lerp(Ie(.06,-.07,0),l);o+=L.gesture.x,a+=L.gesture.y;let h=Math.exp(r)*(1+l*(.045+.48*We(1.8,.46,L.a)+.18*We(.71,.4,L.a)));t.value=i-L.sonar;let f=Ie(te(o)*Je(a),te(a),Je(o)*Je(a)).multiplyScalar(h).add(u);s.aim(...f.toArray(),...u.toArray(),49,c,.47)},s}var v3=`
uniform vec3 sun;
uniform float lift;
vec3 celeste(vec3 d,float daybreak){
 vec3 dir=normalize(vec3(mix(.438,-.482,daybreak),.31+.127*lift,-1.));
 float l=sat(dot(d,sun));
 float h=sat(d.y);
 float fog=exp(-h*4.91);
 vec3 top=mix(vec3(.004,.015,.052),vec3(.034,.158,.296),daybreak);
 vec3 bottom=mix(vec3(.074,.413,.462),vec3(1.,.611,.307),daybreak);
 vec3 c=mix(top,bottom,fog);
 c+=stars(d)*(.97-.72*daybreak);
 // A close companion planet seen through a high stratum of haze.
 vec3 v=d-dir;
 float R=.236;
 float a=length(v)/R;
 float x=dot(v,normalize(vec3(.34,.9,.41)))/R;
 float y=dot(v,normalize(vec3(-.9,.27,.31)))/R;
 float r=length(vec2(x*4.9,y));
 float bands=fb(vec2(r*.41,.39)).b;
 float ring=curve(2.65,2.16,r)*curve(1.16,1.43,r)*(.17+.53*bands)*(.86+.14*cos(r*356.));
 ring*=1.-curve(.02,.01,abs(r-1.92));
 if(a<1.){
   vec3 n=normalize(v/R-dir*sqrt(1.-sq(a)));
   float side=dot(normalize(vec3(mix(-.9,.89,daybreak),-.28,-.12)),n);
   vec3 b=fb(n.xy*.19+n.z*.19);
   float noise=fb(vec2(n.y*.37+n.x*.13+b.g*.011,n.x*.02+n.z*.04)).g;
   vec3 pigment=mix(vec3(.38,.61,.82),vec3(1.04,.67,.38),daybreak);
   vec3 surface=(.21+.79*pow(sat(side),.78))*(.68+noise*.49)*pigment;
   surface+=.13*pow(a,12.);
   c=mix(c,surface,curve(.0,.44,h)*.94);
   ring*=step(x,0.);
 }
 float air=exp(-abs(1.-a)*57.);
 c+=vec3(.9,.94,1.)*(air*.27+ring)*curve(.0,.19,h);
 // Crosswinds / curtains of ionized gas.
 vec2 plane=d.xz/(h+.047);
 vec2 p=plane*.042+vec2(t*.0019,.0);
 vec3 f=fb(p*.82);
 float clouds=fbm(p*1.42+.153*f.rg);
 float edge=curve(.379,.64,clouds)*curve(.98,.542,clouds);
 vec3 vapor=mix(vec3(.024,.22,.33),vec3(.96,.611,.47),daybreak);
 c=mix(c,vapor,curve(.38,.87,clouds)*.58);
 c+=vapor*(.41+.23*daybreak)*edge;
 float arc=d.x*.43+.58*d.z+.035*sin(5.*d.y+6.*d.x+t*.46);
 float strands=fb(vec2(arc*.99+.011*t,.17+.042*d.y)).b;
 float green=exp(-abs(h-.33-.13*sin(t*.4+4.*arc+4.*d.x)-.131*strands)*7.7);
 c+=(1.-daybreak)*vec3(.065,1.,.656)*green*pow(strands,2.)*(.35+.65*curve(.0,.2,h));
 float rim=.31*exp(-h*3.);
 vec3 flame=mix(vec3(.58,.72,1.),vec3(1.,.648,.317),daybreak);
 c+=flame*(.49*pow(l,11.)+.77*pow(l,212.)+curve(.99936,.99954,l)*3.18)*(.36+.68*daybreak);
 return c;
}
uniform float mirror;
void main(){
 vec3 d=ray();
 if(mirror>.5){
   d=normalize(basis*vec3((vec2(v.x,1.-v.y)-.5)*vec2(aspect,1.)*angle,-1.));d.y=-d.y;
 }
 gl_FragColor=vec4(celeste(d,step(.0,choice))*.91,1.);
}
`,uf=`
 uniform vec3 sun;
 uniform float elapsed,note;
 vec3 foggy(vec3 p, vec3 c){
   float k=length(cameraPosition-p);
   float haze=1.-exp(-.0056*max(0.,k-38.)*(.47+.76*exp(-max(p.y,.0)*.057)));
   vec3 vapor=mix(vec3(.104,.474,.51),vec3(.98,.672,.468),step(.0,choice));
   return mix(c,vapor,haze);
 }
 float wave(float r){
    float a=elapsed-r*.063;
    return curve(-.14,.18,a)*exp(-max(a,0.)*1.84);
 }
`;function x3(s,e){let t=new H.PlaneGeometry(1,1,488,54),n=t.attributes.position;for(let i=0;i<=54;i++)for(let r=0;r<=488;r++){let o=(r/488-.5)*at,a=i/54,c=113+216*a+104*We(1.84,2.62,Math.abs(o)),l=.56+.21*Je(14*o+a*21)+.19*te(19*o-16*a)+.101*Je(68*o+a*86)+.052*te(o*157+a*178),h=46*((.42+1.1*a)*(.2+We(.06,.78,Math.abs(o))*.8))*l*(.64+.48*te(o*5+a*26))+.31*te(r*7+i);n.setXYZ(i*489+r,c*te(o),-4+h*We(0,.07,a),-92-c*Je(o))}t.computeVertexNormals(),Ae(s,t,qe(`
 varying vec3 P,N;void main(){
   P=position;N=normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
 }`,uf+`
 varying vec3 P,N;
 void main(){
   if(P.y<0.)discard;
   vec3 n=normalize(N);
   if(n.y<.0)n=-n;
   float warm=step(.0,choice);
   vec3 b=fb(P.xy*.018+P.z*.006);
   float k=dot(sun,normalize(n+.39*(b-.5)));
   vec3 col=mix(vec3(.014,.042,.056),vec3(.098,.187,.194),b.g);
   col+=mix(vec3(.06,.153,.24),vec3(.68,.49,.29),warm)*pow(sat(k),2.)*(.52+b.b*.8);
   col+=vec3(.44,.63,.77)*curve(37.,61.,P.y+b.r*10.)*curve(.51,1.,n.y);
   gl_FragColor=vec4(foggy(P,col),1.);
 }`,e,{side:H.DoubleSide}))}function y3(s,e){let t=new H.WebGLRenderTarget(1488,832,{type:Et.extensions.has("EXT_color_buffer_float")?H.HalfFloatType:H.UnsignedByteType}),n=ae(t.texture),i=new H.PerspectiveCamera,r=Ae(s.scene,new H.PlaneGeometry(1600,1600),qe(`
 varying vec3 P;
 void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
 `,uf+`
 uniform sampler2D reflection;varying vec3 P;
 void main(){
   vec2 uv=gl_FragCoord.xy/sizePx;uv.y=1.-uv.y;
   vec3 d=normalize(P-cameraPosition);
   float reach=length(P-cameraPosition);
   float warm=step(.0,choice);
   vec2 x=P.xz*vec2(.052,.09);
   vec3 a=fb(.32*x+vec2(-.018,.011)*t);
   vec3 b=fb(x+.06*a.gr-.016*t);
   vec3 c=fb(2.*x+.082*b.bg-.027*t);
   vec2 delta=P.xz-vec2((note-3.5)*4.,-72.);
   float radius=length(delta),current=wave(radius);
   vec2 slope=(a.rg+.58*b.bg+.33*c.rg-.956)*vec2(.048,.139);
   slope+=.132*normalize(delta+.0001)*current*sin(radius*2.11-11.*elapsed);
   vec2 bump=slope*curve(141.,2.,reach);
   vec3 mirrored=texture2D(reflection,clamp(uv+bump,.002,.998)).rgb;
   float shine=pow(sat(dot(normalize(reflect(d,normalize(vec3(slope.x,1.,slope.y)))),sun)),287.);
   vec3 col=mirrored*(.39+.53*pow(1.-abs(d.y),2.))+.042*vec3(.2,1.,1.27);
   col+=vec3(1.,.71,.35)*shine*(.36+warm*1.29);
   col+=mix(vec3(.22,1.32,1.6),vec3(1.42,.76,.22),warm)*current*(.24+.67*pow(max(.0,cos(7.21*radius-elapsed*59.+b.r*3.)),4.));
   gl_FragColor=vec4(foggy(P,col),1.);
 }`,{...e,reflection:n}));r.rotation.x=-Ge/2;let o=new H.Matrix4().makeScale(1,-1,1);s.prepare=()=>{i.copy(s.cam),i.matrixAutoUpdate=!1,i.matrix.multiplyMatrices(o,s.cam.matrixWorld).multiply(o),i.matrixWorldNeedsUpdate=!0,i.updateMatrixWorld(!0),r.visible=!1,e.mirror.value=1,Et.setRenderTarget(t),Et.render(s.scene,i),r.visible=!0,e.mirror.value=0},s.dispose=()=>t.dispose()}var V1={Basalt:[.16,.19,.23],Titanium:[.38,.53,.61],Glass:[.034,.139,.18],Foam:[.97,.926,.79],Copper:[.53,.239,.087],Gold:[.92,.53,.17],Glow:[1.62,1.23,.72]};function lf(s,e,t=!1){let n=Object.keys(V1).indexOf(e);return qe((t?"attribute vec4 color;":"")+`
 varying vec3 P,N;varying float access;
 void main(){
  mat4 m=modelMatrix*instanceMatrix;
  P=(m*vec4(position,1.)).xyz;
  N=mat3(m)*normal;
  access=`+(t?"color.r":"1.")+`;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,uf+`
 uniform vec3 tone; uniform float type;
 varying vec3 P,N;varying float access;
 void main(){
   if(P.y<0.)discard;
   float warm=step(.0,choice);
   vec3 n=normalize(N);
   vec3 d=normalize(P-cameraPosition);
   if(dot(d,n)>0.)n=-n;
   vec3 rd=reflect(d,n);
   vec3 light=mix(vec3(.51,.88,1.),vec3(1.33,.97,.61),warm);
   float lambert=sat(dot(n,sun));
   float sheen=pow(1.-sat(dot(-d,n)),4.);
   float grain=fbm(.43*P.xy+P.z*.19);
   vec3 q=P-vec3(0.,18.,-92.);
   float flash=wave(length(q));
   float source=pow(sat(dot(n,-normalize(q))),1.3)*exp(-length(q)*.128)*(.92+flash);
   vec3 color=tone*(.71+.29*grain);
   vec3 skylight=mix(vec3(.098,.211,.29),vec3(.419,.459,.482),warm)*(.85+.29*n.y);
   vec3 c=color*(skylight+light*(lambert*.86+source))*(.28+.72*access);
   float metal=step(3.5,type);
   vec3 spark=light*pow(sat(dot(sun,rd)),94.);
   c+=spark*(.29+metal*1.55);
   c+=light*(sheen*.26+(.23+.53*metal)*exp(-abs(rd.y-.2)*5.5))*(.16+.85*access);
   if(type==2.)c+=light*curve(.01,.49,rd.y)*.32;
   if(type==6.)c=tone*light*(.68+.68*sq(cos(P.y*.5-t*1.7))+1.2*flash);
   gl_FragColor=vec4(foggy(P,c),1.);
 }`,{...s,tone:ae(Ie(...V1[e])),type:ae(n)},{side:H.DoubleSide})}function _3(s,e){let t=gt(s,0,0,-92),n=gt(t,0,18,0);function i(p,_,y,x){for(let M of _.children){let S=M.geometry.clone();St(p,S,lf(e,M.material.name,!!S.attributes.color),y,x)}}i(t,pn.Conch,1,()=>{}),i(n,pn.Astrolabe,24,(p,_)=>p.rotation.z=at*_/24);let r=[[-45,0,7],[45,0,7],[-77,0,34],[77,0,34],[-88,0,-34],[88,0,-34]];i(t,pn.Pavilion,r.length,(p,_)=>{p.position.set(...r[_]),p.scale.setScalar(_<2?1.24:.89)});let o=lf(e,"Foam"),a=lf(e,"Gold"),c=lf(e,"Glow");for(let p of[-1,1]){for(let[_,y,x]of[[3.09,o,.46],[3.71,a,.115],[3.86,c,.035],[4.39,o,.054]]){let M=new H.CatmullRomCurve3(Array.from({length:40},(S,T)=>Ie(p*(10+35*T/39),_+.44*te(T/39*Ge),te(T/39*Ge*.5)*7)));St(t,new H.TubeGeometry(M,100,x,10,!1),y,1,()=>{})}for(let _=0;_<5;_++){let y=new H.CatmullRomCurve3(Array.from({length:30},(x,M)=>{let S=M/29,T=(S+_)/5;return Ie(p*(10+35*T),-.54+3.39*te(Ge*S)**.58+.44*te(Ge*T),7*te(T*Ge*.5))}));St(t,new H.TubeGeometry(y,40,.245,9,!1),o,1,()=>{})}St(t,new H.CylinderGeometry(.046,.062,.89,6),a,52,(_,y)=>{let x=y/52;_.position.set(p*(10+35*x),3.95+.44*te(x*Ge),7*te(x*Ge*.5))})}let l=gt(t,0,18,0),u=[];for(let p=0;p<4;p++){let _=gt(l);u.push(_);let y=4.41+p*1.23;St(_,new H.TorusGeometry(y,.065,9,140),a,1,()=>{}),St(_,new H.TorusGeometry(y-.096,.032,6,140),c,1,()=>{}),St(_,new H.SphereGeometry(.232,22,16),c,1,x=>x.position.x=y)}let h=Ae(l,new H.SphereGeometry(1.94,96,64),qe(`
 varying vec3 P,N,D;
 void main(){
  P=position;N=normalMatrix*normal;
  vec4 p=modelViewMatrix*vec4(position,1.);D=normalize(-p.xyz);gl_Position=projectionMatrix*p;
 }`,uf+`
 varying vec3 P,N,D;
 void main(){
   float rim=1.-sat(dot(normalize(N),normalize(D)));
   float noise=fbm(P.xy*.12+t*.016+P.z*.17);
   vec3 c=mix(vec3(.034,.63,.94),vec3(1.48,.62,.07),step(.0,choice));
   gl_FragColor=vec4(c*(.052+1.6*noise+sq(rim)*1.7)+vec3(.52,.6,.44)*(.84*noise+rim+wave(0.)),1.);
 }`,e)),f=Ot(l,0,0,0,56,[1,.74,.286],1,!0),d=gt(l),m=[],v=[],g=ut(182);for(let p=0;p<7300;p++){let _=g()*at,y=2.18+g()**2*8.19;m.push(y*Je(_),y*te(_),2.3*(g()-.5)),v.push(g(),g(),g())}return $t(d,{position:[m,3],info:[v,3]},`attribute vec3 info;varying vec3 hue;
 uniform float note,elapsed;
 void main(){
  vec3 p=position;
  p.xy=spin(t*(.18+info.r*.21))*p.xy;
  float f=exp(-sq((length(p.xy)-elapsed*13.)*.48));
  float ray=sat(cos(atan(p.y,p.x)-(note/8.)*6.283));
  hue=mix(vec3(.26,1.27,1.43),vec3(1.57,.81,.27),step(.0,choice))*(.22+2.*f*ray)*info.g;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  gl_PointSize=clamp(pixel*(1.46+3.2*info.b)*42./max(1.,gl_Position.w),.81,9.);
 }`,Hn,e),(p,_)=>{let y=L.branch>=0,x=Math.exp(-2.1*e.elapsed.value);n.rotation.z=.056*_;for(let M=0;M<u.length;M++)u[M].rotation.set(.38+.77*te(M*2.33+_*.39),.83*Je(_*.32+M*1.36),.18*_+M);f.tint.set(...y?[1.18,.79,.24]:[.19,1,1.2]),f.value=.89+.12*te(_*2.15)+x*1.36,h.rotation.y=_*.32}}function b3(s){let e=ut(225),t=Qn({position:[[-1,.13,.31,-.5,.08,-.09,0,0,.19,0,0,-.39,-.5,.08,-.09,0,0,.19,1,.13,.31,.5,.08,-.09,0,0,.19,0,0,-.39,.5,.08,-.09,0,0,.19],3]});St(s,t,qe(`
 varying vec3 c;
 void main(){
   vec3 b=instanceMatrix[3].xyz;
   float s=instanceMatrix[0].x,phase=b.x+sin(t*.1)*.45+t*.18;
   float radius=b.z*10.+21.;
   vec3 p=vec3(radius*cos(phase),b.y*6.+7.+sin(phase*2.)*2.,-92.+radius*sin(phase));
   vec3 v=position*s;
   v.y+=sin(b.y*32.+t*4.2)*.48*abs(v.x);
   v.xz=spin(-phase)*v.xz;
   c=mix(vec3(.15,.74,1.29),vec3(1.3,.86,.5),step(.0,choice))*(.69+.56*sin(phase));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p+v,1.);
 }`,"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}",{},{side:H.DoubleSide}),193,n=>{n.position.set(e()*.95+(e()<.51?0:Ge),e(),e()),n.scale.setScalar(.128+e()*.24)})}function H1(){let s=ae(Ie()),e=ae(0),t={sun:s,lift:e,note:ae(0),elapsed:ae(100),mirror:ae(0)},n=Pt(v3,t),i=n.scene;x3(i,t),y3(n,t),b3(i);let r=_3(i,t),o=en(i,1270,56,[.92,.82,.65],1.27);return n.frame=(a,c)=>{let l=L.branch>=0;e.value=We(4,28,a),t.elapsed.value=Math.max(0,c-L.wave),t.note.value=L.waveNote,s.value.set(l?.39:-.29,.124+.122*e.value,-1).normalize(),r(a,c);let u=It(a,[[0,-24,16,81,-48,3,-74,56,-.12],[4,-15,4.5,34,-18,8,-87,58,-.034],[8,3,1.84,2,3,11,-92,55,.034],[13,13,4.2,-21,1,12,-92,53,.06],[18,0,4.78,-41,0,13,-92,51,0],[21,-8.4,6.9,-52,0,14,-92,53,-.05],[24,-13,14,-63,0,18,-92,51,-.117],[27,-3.7,18.4,-73,0,18,-92,46,.04],[30,0,18,-85,0,18,-92,48,.12],[32,0,18,-89,0,18,-92,48,.24]]);n.aim(...u,.56),o.position.copy(n.cam.position)},n}function M3(){let s=_t(1258054,.29,.26),e=_t(12470571,.43,.19),t=_t(15916985,.38,.09),n=_t(13671253,.25,.68),i=_t(1251617,.82,0),r=_t(10048561,.59,.08),o=[Ft([.72,.357,.13]),Ft([1.34,.76,.29]),Ft([.29,.143,.06]),Ft([.068,.152,.173])],a=new Map,c=new H.Group;function l(g,p,_=0,y=0,x=0){a.has(g)||a.set(g,[]);let M=p.index?p.toNonIndexed():p;M.translate(_,y,x),M.deleteAttribute("uv"),a.get(g).push(M)}let u=(g,p,_,y,x,M,S,T=0)=>l(g,T?new ps(x,M,S,2,T):new H.BoxGeometry(x,M,S),p,_,y),h=(g,p,..._)=>l(g,new H.TubeGeometry(new H.CatmullRomCurve3(_.map(y=>Ie(...y))),Math.max(2,_.length*3),p,7,!1)),f=(g,p,_,y,x,M)=>l(g,new H.CylinderGeometry(M,M,x,10),p,_+x/2,y),d=[[-3.12,.009,.18],[-2.82,.35,.124],[-2.44,.565,.077],[-1.83,.711,.019],[-1.33,.749,0],[1.39,.748,0],[2.17,.714,.008],[2.55,.623,.033],[2.73,.419,.052]],m=[...d.map(([g,p,_])=>[p,_,g]),...d.map(([g,p,_])=>[-p,_,g]).reverse()];function v(g,p,_,y,x,M=!1){let S=[];function T(w,b,E){let[D,N,O]=m[w%m.length];return[D*E,b+N,O*(.61+.39*E)]}for(let w=0;w<m.length;w++){let b=T(w,p,y),E=T(w+1,p,y),D=T(w+1,_,x),N=T(w,_,x);S.push(...b,...N,...E,...N,...D,...E),M&&S.push(0,_,0,...D,...N)}let R=new H.BufferGeometry;R.setAttribute("position",new H.Float32BufferAttribute(S,3)),R.computeVertexNormals(),l(g,R)}v(e,-.59,-.19,.58,.86),v(s,-.19,.172,.86,1),v(t,.172,.203,1,1.01),v(s,.203,.282,1.01,1),v(i,.282,.338,1.025,1.025),v(r,.336,.365,1.01,1,!0),u(t,0,.676,.13,1.126,.633,3.93,.076),u(s,0,.71,.13,1.151,.432,3.942,.063);for(let g of[-1,1]){for(let y=0;y<10;y++){let x=-1.563+.377*y;u(o[[2,1,0,0,2,1,1,0,2,0][y]],g*.579,.717,x,.013,.31,.305,.006),u(n,g*.589,.816,x,.016,.012,.31),y%3&&u(r,g*.59,.704,x+.113,.017,.301,.043)}u(n,g*.579,.521,.13,.021,.029,3.86),u(s,g*.531,.419,.13,.07,.036,3.93);let p=d.map(([y,x,M])=>[g*x*.974,.602+M,y*.992]);for(let[y,x,M]of p)f(t,y,x-.248,M,.25,.012);for(let y of[-.92,-.38,.19,.76])f(t,g*.721,.36,y,.244,.011);for(let y of[0,-.114])h(y?t:n,y?.008:.014,...p.map(([x,M,S])=>[x,M+y,S]));for(let y of[-1.69,-.87,.89,1.78]){h(i,.008,[g*.73,.592,y-.083],[g*.79,.315,y],[g*.767,.59,y+.083]),l(i,new H.CylinderGeometry(.055,.062,.28,10),g*.773,.172,y);for(let x of[.061,.269])f(t,g*.773,x,y,.022,.062)}for(let y=-1;y<=1;y++)u(o[y===0?1:0],y*.323,.711,.13+g*1.977,.266,.302,.019,.008),u(n,y*.323,.82,.13+g*1.992,.288,.012,.021);if(g>0)for(let y of[.489,.613])h(y>.5?n:t,.013,[-.406,y+.041,2.7],[0,y+.041,2.7],[.406,y+.041,2.7]);let _=g*.334;l(e,new H.TorusGeometry(.105,.025,9,32),_,.634,2.727);for(let y=0;y<4;y++)l(t,new H.TorusGeometry(.105,.026,8,4,.35).rotateZ(y*Ge/2+.26),_,.634,2.727);for(let y of[-2.37,2.42])f(s,_,.371,y,.071,.037),u(n,_,.439,y,.16,.022,.065)}u(s,0,1.008,.14,1.364,.079,4.29,.037),u(t,0,1.059,.14,1.331,.042,4.25,.02),u(t,0,1.257,-1.07,.976,.351,1.18,.051),u(s,0,1.296,-1.07,1.004,.262,1.21,.043);for(let g of[-1,1]){for(let p=-1;p<=1;p++)u(o[p?3:2],p*.299,1.3,-1.07+g*.611,.247,.19,.019,.008),u(o[p===1?2:3],g*.507,1.3,-1.07+p*.36,.018,.19,.309,.008);u(t,g*.451,1.462,-1.07,.057,.054,1.16);for(let p of[.12,.71,1.3,1.89])f(n,g*.585,1.069,p,.21,.009);h(t,.013,[g*.585,1.283,-.24],[g*.585,1.283,1.86],[g*.424,1.283,2.11],[0,1.283,2.11]);for(let p of[.54,1.34])g>0&&l(t,new H.CylinderGeometry(.127,.127,.94,16).rotateZ(Ge/2),0,1.231,p),l(s,new H.CylinderGeometry(.137,.137,.046,16).rotateZ(Ge/2),g*.28,1.231,p);h(n,.006,[g*.46,1.49,-1.41],[0,1.979,-.96],[g*.51,1.28,.5])}u(s,0,1.475,-1.075,1.153,.054,1.397,.026),u(t,0,1.516,-1.075,1.13,.031,1.362,.015),f(t,0,1.53,-.96,.652,.023),u(t,0,1.96,-.96,.54,.025,.031),f(n,.32,1.524,-.73,.389,.008),f(s,0,1.083,-.11,.462,.124),f(e,0,1.367,-.11,.098,.13),f(i,0,1.517,-.11,.041,.142);for(let[g,p]of a)Ae(c,Fp(p),g);return c}function G1(s){let e=M3(),t=[],n=qe("varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`
 varying vec2 st;
 void main(){
  float z=1.-st.y,x=abs(st.x-.5);
  vec3 chop=fb(vec2(st.x*2.,st.y*6.+t*.49));
  float wake=x-.086-.31*z+.04*(chop.r-.45);
  float surge=exp(-abs(wake)*53.)+.72*exp(-x*21.)*curve(.12,.25,z);
  float a=surge*curve(.0,.15,z)*sq(st.y)*(.16+chop.b*chop.r*2.3);
  gl_FragColor=vec4(vec3(.62,.76,.84)*a,1.);
 }`,{},{...Dn,side:H.DoubleSide});for(let i=0;i<6;i++){let r=i%2?1:-1,o=e.clone();s.add(o),o.position.x=r*(4.41+i*.333),o.rotation.y=r<0?Ge:0;for(let a of[-1,1]){let c=a<0?[1.27,.107,.034]:[.1,.87,.47];Ae(o,new H.SphereGeometry(.032,9,7),Ft(c),a*.559,1.536,-1.38),Ot(o,a*.562,1.552,-1.38,1.21,c,1),Ot(o,a*.54,.95,2.132,.86,[1,.43,.167],.85)}Ot(o,0,2.185,-.96,1.42,[1.1,.99,.86],1.39),Ae(o,new H.PlaneGeometry(8,14),n,0,-.206,5.43).rotation.x=-Ge/2,t.push(o)}return(i,r)=>t.forEach((o,a)=>{o.position.z=((a%2?-1:1)*i*1.37+a*61.137+2e5)%244-165,o.position.y=.252+.019*te(r*1.7+a),o.rotation.z=.026*te(r*1.32+2*a),o.rotation.x=.006*te(r*1.57+a)})}function S3(){let e=new Uint8Array(884736),t=ut(8190);for(let i=0;i<e.length;i++)e[i]=Math.floor(t()*256);let n=new H.Data3DTexture(e,96,96,96);return n.format=H.RedFormat,n.type=H.UnsignedByteType,n.minFilter=n.magFilter=H.LinearFilter,n.wrapS=n.wrapT=n.wrapR=H.RepeatWrapping,n.unpackAlignment=1,n.needsUpdate=!0,n}function W1(s,e){let t=S3(),n=new H.Matrix3,i=Ie(),r=ae(.5),o=ae(0),a=qe(na,`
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
 }`,{vapor:ae(t),viewBasis:ae(n),scaleHF:r,origin:ae(i),sun:e,offset:o}),c=new H.Scene,l=new H.Camera;Ae(c,new H.PlaneGeometry(2,2),a).frustumCulled=!1;let u=new H.WebGLRenderTarget(2,2,{depthBuffer:!1,type:Et.extensions.has("EXT_color_buffer_float")?H.HalfFloatType:H.UnsignedByteType}),h=Ae(s.scene,new H.PlaneGeometry(2,2),qe(na,`
  varying vec2 v;uniform sampler2D air;void main(){
   vec4 c=texture2D(air,v);
   gl_FragColor=c;
  }`,{air:ae(u.texture)},{transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0}));h.frustumCulled=!1,h.renderOrder=2800;let f=s.prepare,d=s.dispose;s.prepare=()=>{if(h.visible=!1,L.time<141&&f(),L.time<136||L.time>=147)return;h.visible=!0;let m=Math.max(96,Math.round(Math.min(L.height*.68,796)));u.setSize(Math.round(m*L.a),m),n.setFromMatrix4(s.cam.matrixWorld),i.copy(s.cam.position),o.value=L.time-136,r.value=2*Math.tan(s.cam.fov*Math.PI/360),Et.setRenderTarget(u),Et.render(c,l)},s.dispose=()=>{d(),a.dispose(),u.dispose(),t.dispose(),c.children[0].geometry.dispose()}}var hf=`
uniform sampler2D bund,sundown,sunrise;
uniform vec3 sun;
uniform float hour;
vec2 polar(vec3 d){return vec2(.607+atan(d.x,-d.z)*.159155,.5+.31831*asin(clamp(d.y,-1.,1.)));}
vec3 heaven(vec3 d){
 vec2 uv0=polar(d);
 uv0.y=max(.503,uv0.y);
 float dotL=sat(dot(sun,d));
 vec3 c=texture2D(sunrise,uv0+vec2(.00024*t,.0)).rgb;
 vec3 front=texture2D(sundown,uv0+vec2(.059+.00043*t,.004)).rgb;
 c=mix(front,c,.56);
 c*=mix(vec3(.108,.212,.341),vec3(1.08,.952,.867),hour);
 c+=vec3(1.,.537,.21)*(.28*pow(dotL,12.)+.41*pow(dotL,132.)+1.12*pow(dotL,967.)+2.93*curve(.99976,.99991,dotL))*curve(.05,.49,hour)*(.43+.7*hour);
 return mix(c,c*vec3(.43,.59,.82)+stars(d)*.32,1.-curve(.0,.19,hour));
}
vec3 fog(vec3 pt,vec3 original){
 vec3 d=pt-cameraPosition;
 float depth=length(d);
 float density=(.0034+.0025*exp(-abs(pt.y)*.026))*(1.-.68*curve(81.,277.,cameraPosition.y));
 float k=sat(dot(normalize(d),sun));
 vec3 haze=mix(vec3(.09,.146,.196),vec3(.56,.64,.69),hour);
 haze+=vec3(1.09,.48,.143)*(.59*pow(k,8.)+.34*pow(k,51.))*(.42+.86*hour);
 float banks=curve(124.,384.,depth)*curve(26.,-11.,pt.y);
 float horizon=curve(410.,836.,depth)*curve(34.,130.,cameraPosition.y);
 vec3 result=mix(original,haze,max(banks,1.-exp(-depth*density)));
 return mix(result,heaven(normalize(d)),horizon*curve(-.26,.0,d.y/length(d)));
}`,w3=`
 varying vec3 N,P,W;
 varying float lot;
 varying vec3 scale;
 void main(){
  vec4 p=instanceMatrix*vec4(position,1.);
  W=p.xyz;N=normalize(mat3(instanceMatrix)*normal);
  scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  P=position*scale;
  lot=hash(floor(instanceMatrix[3].xz));
  gl_Position=projectionMatrix*viewMatrix*p;
 }`;function Hs(s,e){return qe(w3,hf+`
 varying vec3 N,P,W,scale;
 varying float lot;
 uniform float kind;
 void main(){
  vec3 rd=normalize(W-cameraPosition);
  vec3 n=normalize(N);
  if(dot(n,rd)>.0)n=-n;
  float elevation=curve(1.,81.,W.y);
  float angle=atan(P.z,P.x);
  float lat=kind<.5?angle*5.93*scale.x:dot(P,vec3(1.,0.,1.));
  vec2 uv=vec2(lat*1.49,P.y/(1.29*scale.y));
  if(kind>.5)uv.y=P.y*.79;
  vec2 block=floor(uv);
  vec2 unit=fract(uv);
  float seed=hash(block+floor(lot*63.));
  float floorMatt=hash(vec2(block.y,lot*71.));
  vec2 del=fwidth(uv);
  float l=sat(dot(n,sun));
  vec3 q=reflect(rd,normalize(n+.006*vec3(cos(5.*uv.x),sin(6.1*uv.y),.0)));
  vec2 st=polar(q);st.y=clamp(st.y,.491,.92);
  vec3 city=texture2D(bund,vec2(st.x,.483+abs(st.y-.49)*.87)).rgb;
  vec3 refl=heaven(q);
  float high=smoothstep(.012,.41,abs(q.y)+W.y*.002);
  float fresnel=pow(1.-sat(-dot(n,rd)),3.);
  float sub=.58+.24*seed+.18*floorMatt;
  vec3 color=mix(city*vec3(.42,.51,.62),refl,high);
  color*=vec3(.541,.708,.853)*sub*(.52+.62*fresnel)*(.4+.66*elevation);
  color+=vec3(.017,.021,.032);
  color+=vec3(1.16,.53,.16)*pow(sat(dot(q,sun)),270.)*hour;
  float strut=max(step(.941,unit.x),step(.944,unit.y));
  float sill=curve(.59,.46,abs(unit.y-.46))*curve(.078,.131,unit.y)*curve(.89,.76,unit.y);
  sill*=curve(.018,.107,unit.x)*curve(.99,.923,unit.x);
  float inward=clamp(-dot(rd,n),.076,1.);
  vec2 interior=unit+vec2(dot(rd,cross(n,vec3(0.,1.,0.))),rd.y)*.48/inward;
  float shade=step(.12,interior.x)*step(.24,interior.y)*step(interior.x,.91)*step(interior.y,.88);
  float blind=step(.4,fract(interior.y*9.))*step(.58,seed);
  float desks=step(.42,hash(floor(interior*vec2(6.,3.))+floor(uv)*3.31));
  float light=step(.671-.15*(1.-hour),hash(floor(uv*vec2(.41,1.))+lot*17.));
  float lamps=step(.86,fract(interior.y*2.))*step(.6,unit.y);
  float glow=(.17+.51*shade+.71*lamps+.16*desks-.09*blind)*sill*light*(.88-.61*hour)*(.67+.43*seed);
  color=mix(color,vec3(.04,.054,.067)+l*vec3(.39,.228,.113)*hour,strut*.91);
  color+=mix(vec3(1.75,.934,.483),vec3(.68,.88,1.31),step(.62,floorMatt*.61+lot*.39))*glow;
  color*=.67+.42*curve(.0,12.,W.y);
  if(kind>1.5)color=vec3(.06,.072,.095)*(1.+l*hour*1.96)+.09*color;
  if(kind>2.5)color=vec3(.33,.195,.096)*(.17+hour*.43+.28*lot);
  if(kind>3.5)color=vec3(1.65,.844,.412)*(1.-.72*hour)*(.28+.63*lot);
  if(kind>4.5)color=vec3(.52,.76,.94)*(.22+.78*lot)*(.55+.19*elevation);
  gl_FragColor=vec4(fog(W,color),1.);
 }`,{...s,kind:ae(e)},{side:H.DoubleSide})}function T3(s,e){let t=ut(616),n=[[],[],[],[]],i=[],r=[],o=[];for(let x=-19;x<=19;x++)for(let M=-26;M<=16;M++){if(x===0)continue;let S=x*16.7+Math.sign(x)*5.7+(t()-.5)*2,T=M*17.3+(t()-.5)*2,R=t()*.4+.73,w=t()*.39+.746,b=t()**2.32*.934+.195;if(Math.abs(x)<2&&(b=(.24+.59*t())*(M%4===0?1.5:1)),Math.abs(x)<6&&M>-12&&M<=6){let E=Math.floor(t()*4);if(n[E].push([S,T,R,b,w]),Math.abs(x)===1){o.push([S*.69,1.1,T,6.5,2.2,17.3]);for(let D=0;D<4;D++)o.push([S*.68,1.77+t(),T+D*3.1-6,4+t()*2,2+t()**2*5,2.95])}}else{let E=b*71+t()*14,D=R*10.51,N=w*10.3;Math.abs(x)<2&&(E*=.42),i.push([S,E/2,T,D,E,N]);for(let O=0;O<2;O++){let z=1.5+t()*6;i.push([S,E+z*.5,T,D*(.71-.19*O),z,N*(.76-.21*O)]),E+=z}}}let a=Hs(e,0),c=Hs(e,2),l=Hs(e,4),u=Hs(e,5),h=Hs(e,3),f=pn.Estuary.children;for(let x of f){let M=n[+x.name[6]],S={Glass:a,Glow:l,Cold:u,Copper:h}[x.material.name]||c;St(s,x.geometry.clone(),S,M.length,(T,R)=>{let[w,b,E,D,N]=M[R];T.position.set(w,0,b),T.scale.set(E,D,N)})}function d(x,M){St(s,new H.BoxGeometry,M,x.length,(S,T)=>{let[R,w,b,E,D,N]=x[T];S.position.set(R,w,b),S.scale.set(E,D,N)})}for(let x=-15;x<15;x++)x!==0&&r.push([x*16.7,1,-60,16.7,1.88,712]);d(i,Hs(e,1)),d(o,Hs(e,1)),d(r,c);let m=gt(s),v=[];for(let x=0;x<970;x++){let M=(t()-.5)*1220,S=-329-t()*529,T=16+t()**2*103;v.push([M,T/2,S,6+t()*16,T,6+t()*12])}d(v,Hs(e,1));let g=tn(_t(4345170,.395,.61),.47),p=tn(_t(10660775,.37,.74),.47);function _(x,M,S=.021,T=p){let R=x.clone().add(M).multiplyScalar(.5);Ae(m,new H.CylinderGeometry(S,S,x.distanceTo(M),7),T,...R.toArray()).quaternion.setFromUnitVectors(Ie(0,1,0),x.clone().sub(M).normalize())}for(let[x,M]of[-21,-123,-216].entries()){let S=x===0?8:4.5;Ae(m,new H.BoxGeometry(46,.59,2.81),g,0,S,M);for(let T of[-1,1]){_(Ie(-19,S+.72,M+1.37*T),Ie(19,S+.72,M+1.37*T),.032);for(let R=-19;R<20;R++)_(Ie(R,S+.29,M+1.37*T),Ie(R,S+.72,M+1.37*T),.024,g),_(Ie(R,S-.69,M+1.29*T),Ie(R+.9,S-.27,M+1.29*T),.028,g);_(Ie(-19,S-.69,M+1.29*T),Ie(19,S-.69,M+1.29*T),.066,g)}for(let T of[-1,1]){Ae(m,new H.BoxGeometry(46,.036,.054),Ft([1.97,.84,.18]),0,S+.037,M+T*1.413);for(let R of[-1,1]){_(Ie(T*9.71,S-.18,M+R),Ie(T*12.6,24,M+R),.214),_(Ie(T*11.31,-1,M+R),Ie(T*9.71,S,M+R),.44,g);for(let w=0;w<9;w++)_(Ie(T*(w*1.143),S+.17,M+R),Ie(T*12.53,23.81-w*.87,M+R),.026)}Ot(s,T*12.6,24,M,7,[1.4,.28,.04],1.7)}}for(let x of[-1,1])for(let M=0;M<59;M++){let S=63-M*5,T=x*11.31;_(Ie(T,1.6,S),Ie(T,3.5,S),.041,g),Ae(s,new H.BoxGeometry(.061,.36,.106),Ft([1.45,.66,.251]),T,3.53,S),M%3===0&&Ot(s,T,3.53,S,6,[1.3,.49,.13],.96)}for(let x of[-1,1]){for(let S of[.08,1.07,1.84,2.16]){let T=S>1.99?.044:.122;_(Ie(8.47*x,S,-339),Ie(8.47*x,S,174),T,p)}let M=_t(3224369,.32,.51);St(s,new H.BoxGeometry(.147,1.139,.241),M,192,(S,T)=>{S.position.set(8.47*x,1.65,120-T*2.39)}),St(s,new H.BoxGeometry(.084,.029,1.64),Ft([1.13,.496,.17]),192,(S,T)=>{S.position.set(8.36*x,1.89,120-T*2.39)})}let y=qe(`
 varying float a;varying vec3 n,pos;
 void main(){
  vec3 seed=instanceMatrix[3].xyz;
  float s=instanceMatrix[0].x;
  vec3 p=seed;
  p.z=mod(seed.z+sign(seed.x)*t*(7.+s*5.),465.)-312.;
  vec3 body=position*vec3(.42,.32,1.09)*s;
  body.y+=s*.217;
  body.z*=1.-.27*curve(.0,.53,position.y);
  n=normal;a=seed.x;pos=p;
  gl_Position=projectionMatrix*viewMatrix*vec4(body+p,1.);
 }`,hf+`varying float a;varying vec3 n,pos;void main(){
  float glass=curve(.02,.13,n.y)*curve(.9,.75,n.y);
  vec3 paint=mix(vec3(.26,.267,.284),vec3(.04,.09,.121),glass);
  float lamp=curve(.16,.28,abs(n.x))*curve(.96,.72,abs(n.x))*curve(.3,.06,abs(n.y+.19))*curve(.6,.76,abs(n.z));
  gl_FragColor=vec4(fog(pos,paint*(.41+abs(n.y))+lamp*mix(vec3(3.13,.35,.051),vec3(1.36,1.79,2.16),step(.0,a*n.z))),1.);
 }`,e);St(s,new H.SphereGeometry(1,16,10),y,850,(x,M)=>{let S=(t()>.5?1:-1)*(M%3?10.56:39.44);x.position.set(S,2.01,t()*464),x.scale.setScalar(.51+t()*.41)})}function A3(s,e){let t=new H.WebGLRenderTarget(1600,920,{type:Et.extensions.has("EXT_color_buffer_float")?H.HalfFloatType:H.UnsignedByteType}),n=ae(t.texture),i=new H.PerspectiveCamera,r=Ae(s.scene,new H.PlaneGeometry(1600,1600),qe(`
 varying vec3 P;
 void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
 `,hf+`
 uniform sampler2D reflection;varying vec3 P;
 void main(){
   vec2 uv=gl_FragCoord.xy/sizePx;uv.y=1.-uv.y;
   vec3 d=normalize(P-cameraPosition);
   float reach=distance(P,cameraPosition);
   vec2 x=P.xz;
   vec3 a=fb(x*.054+vec2(.0012,-.012)*t);
   vec3 b=fb(x*vec2(.17,.23)+.071*a.bg+.024*t);
   vec3 c=fb(x*.31+.082*b.bg-.029*t);
   vec2 bump=(a.rg+.58*b.bg+.31*c.rg-.953)*vec2(.051,.121)*curve(135.,3.,reach);
   vec3 mirrored=texture2D(reflection,uv+bump).rgb;
   float shine=pow(sat(dot(normalize(reflect(d,normalize(vec3(bump.x,1.,bump.y)))),sun)),180.);
   vec3 col=mirrored*(.27+.68*pow(1.-abs(d.y),2.))+.019*vec3(.2,1.,1.17);
   col+=vec3(1.,.61,.19)*shine*1.71*hour;
   col=mix(col,vec3(.035,.086,.11),curve(190.,400.,reach));
   col=mix(col,vec3(.42,.451,.471)*hour,curve(340.,721.,reach));
   gl_FragColor=vec4(mix(fog(P,col),heaven(d),curve(480.,706.,reach)),1.);
 }`,{...e,reflection:n}));r.rotation.x=-Ge/2;let o=new H.Matrix4().makeScale(1,-1,1);s.prepare=()=>{i.copy(s.cam),i.matrixAutoUpdate=!1,i.matrix.multiplyMatrices(o,s.cam.matrixWorld).multiply(o),i.matrixWorldNeedsUpdate=!0,i.updateMatrixWorld(!0),r.visible=!1,Et.setRenderTarget(t),Et.render(s.scene,i),r.visible=!0},s.dispose=()=>t.dispose()}function q1(){let s=ae(Ie(.08,.123,-1).normalize()),e=ae(0),t={sun:s,hour:e},n=Pt(hf+`void main(){
  vec3 d=ray();vec3 c=heaven(d);
  float v=curve(.0,-.16,d.y);
  c=mix(c,mix(vec3(.09,.146,.196),vec3(.55,.61,.671),hour),v);
  gl_FragColor=vec4(c,1.);
 }`,t,4e3),i=n.scene;i.fog=new H.FogExp2(6582911,.0074),i.environmentIntensity=.137,T3(i,t),A3(n,t),W1(n,s);let r=G1(i),o=E3(i),a=Qt(i,16754795,3.8,6,2,-10);Qt(i,10340599,.61,1,2,3);let c=[],l=[],u=ut(214);for(let h=0;h<2810;h++)c.push(u(),u(),u()),l.push(u(),u(),u());return $t(i,{position:[c,3],tone:[l,3]},`
  attribute vec3 tone;varying vec3 hue;
  void main(){
   float q=fract(position.z+.061*t);
   float a=q*7.41+position.y*.39+floor(position.x*3.)*2.0944;
   float r=10.+q*24.+tone.x*3.;
   vec3 p=vec3(cos(a)*r,4.+q*q*246.+position.y*4.,-91.+sin(a)*r);
   hue=mix(vec3(.53,.86,1.31),vec3(1.46,.69,.23),tone.y)*pow(tone.z,2.)*curve(.0,.26,q)*curve(1.,.74,q);
   vec4 v=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*v;
   gl_PointSize=clamp(pixel*(.47+tone.x*1.41)*118./max(1.,-v.z),1.,14.);
  }`,Hn),n.frame=(h,f)=>{let d=We(1,22,h);e.value=Rt(d,L.dawn,dn(13,18,18,22,h)*L.hearth),d=e.value,i.fog.color.setRGB(.09+.47*d,.146+.49*d,.196+.49*d),s.value.set(-.197+.29*d,-.14+.334*d,-1).normalize(),a.intensity=.06+3.8*d,r(118+h,f),o(h,f);let m=It(h,[[0,-1,2.55,50,.2,8,11,54,.09],[4,2,1.77,29,0,3.6,-4,57,-.04],[8,-2.97,1.64,-6,-.5,4,-44,63,.11],[10,1,3.37,-26,2.4,9,-55,62,.05],[13,4,15,-51,1,26,-82,65,-.23],[16,-3,42,-73,-11,51,-106,58,-.111],[18,0,75,-86,1,71,-147,46,.018],[21,21,119,-77,1,77,-154,54,.195],[23,46,177,-39,0,41,-123,57,.38],[25,91,366,18,0,47,-247,61,.53],[27,132,578,53,0,141,-567,63,.24],[29,147,878,69,0,397,-998,67,-.1]]);n.aim(...m,.71)},n}function E3(s){let e=ut(178),t=[],n=new H.SphereGeometry(1,12,9),i=_t(14210244,.73,.01),r=_t(4540496,.61,.01),o=_t(12616002,.64,0);i.side=r.side=H.DoubleSide;function a(h,f){let d=[];for(let v=1;v<f.length;v++){let[g,p,_,y]=f[v-1],[x,M,S,T]=f[v];d.push(g,p,_,x,M,S,g,p,y,x,M,S,x,M,T,g,p,y)}let m=Qn({position:[d,3]});return m.computeVertexNormals(),new H.Mesh(m,h)}let c=a(i,[[0,0,-.12,.16],[.21,.065,-.17,.15],[.44,.115,-.18,.096]]),l=a(i,[[0,0,-.18,.096],[.21,-.055,-.089,.11],[.33,-.094,.028,.136]]);l.add(a(r,[[.33,-.094,.028,.136],[.46,-.152,.203,.218]]));let u=gt(s);for(let h=0;h<32;h++){let f=gt(u),d=[];Ae(f,n,i).scale.set(.085,.078,.241),Ae(f,n,i,0,.041,-.198).scale.set(.066,.064,.076),Ae(f,n,o,0,.036,-.288).scale.set(.029,.021,.066),Ae(f,n,i,0,.006,.212).scale.set(.114,.019,.133);for(let m of[-1,1]){let v=gt(f);v.scale.x=m;let g=c.clone(),p=l.clone();v.add(g),g.add(p),p.position.set(.44,.115,0),d.push([g,p])}f.scale.setScalar(.55+.45*e()),t.push({bird:f,hinges:d,phase:e()*at,x:e()*49-29,y:e()*17-8,z:e()*31-19,lag:e(),turn:e()-.5})}return(h,f)=>{if(u.visible=h>11&&h<23,!!u.visible)for(let{bird:d,hinges:m,phase:v,x:g,y:p,z:_,lag:y,turn:x}of t){let M=h-16,S=f*(4.86+y*1.8)+v,T=.17+.76*We(-.4,.78,te(f*.86+v));d.position.set(g+M*4.7+te(f*.57+v)*4,51+p+M*7.9+te(f*.85+v)*1.9,-107+_-M*6),d.rotation.set(.19+.047*te(S),-.63+x*.36+.26*te(f*.57+v),-.22+.37*Je(f*.63+v));for(let[R,w]of m)R.rotation.z=T*.71*te(S),w.rotation.z=T*.67*te(S-.96)+.083}}}function Il(s){let e=-.69+.068*s,t=1/(1+Math.exp((s-5)*.87)),n=1/(1+Math.exp((19.43-s)*.92)),i=60.6+6.4*t+10*n+1.49*Math.sin(s*.87),r=19*Math.exp(-s*.213)+.72*Math.sin(s*1.33)-.36-13*n;return[-i*Math.sin(e),r,i*Math.cos(e)]}var ym=.39,Pl=2.25,R3=5.88*ym,ff=420,X1=Array.from({length:ff+1},(s,e)=>Il(e*(23+Pl)/ff));function C3(s,e,t,n){let i=(Math.atan2(-s,t)+.69)/.068,r=Math.floor(i*ff/(23+Pl)),o=n+R3+.23;for(let a=Math.max(0,r-29);a<Math.min(ff,r+29);a++){let c=X1[a],l=X1[a+1],u=s-c[0],h=e-c[1],f=t-c[2];if(u*u+h*h+f*f>(o+.8)**2)continue;let d=l[0]-c[0],m=l[1]-c[1],v=l[2]-c[2],g=Math.min(1,Math.max(0,(u*d+h*m+f*v)/(d*d+m*m+v*v)));if((u-d*g)**2+(h-m*g)**2+(f-v*g)**2<o*o)return!1}return!0}function Y1(s,e){for(let t=0;t<4;t++){let n=[25900,2260,98,23][t];for(let i=0;i<n;i++){let r=(s()-.5)*(t?1.88:2.66)+1.94,o=t===0?45+s()*38:60+(s()-.5)*(t===1?27:22),a=t===0?.014+s()**4*.175:t===1?.071+s()**3*.62:t===2?.8+s()**2*1.25:1.24+s()*1.36,c=o*Math.cos(r),l=o*Math.sin(r),u=(s()-.5)*(t===0?1.81:t===1?6.8:13.5),h=[s()*6.28,s()*6.28,s()*6.28];C3(c,u,l,a*1.34)&&e(t,c,u,l,a,h)}}}var Z1=`
 uniform vec3 sun;
 vec3 flare(vec3 rayDir,vec3 color,float visibility){
  vec3 d=rayDir-sun;
  float r=length(d);
  float v=abs(dot(d,basis[1]));
  return color*(1.36*exp(-r*6.)+.22*exp(-r*1.1)+1.2*exp(-v*536.-r*3.)+4.*exp(-r*39.)+3.91*curve(.019,.017,r))*visibility;
 }
`;function I3(s){let e=gt(s);for(let i of[...pn.Kepler.children,...pn.Promenade.children]){let r=i.material.name,o=r==="Glow"?Ft([2.9,1.066,.216]):r==="Cold"?Ft([.37,1.17,1.49]):tn(i.material.clone(),1.47,!0),a=St(e,i.geometry.clone(),o,24,(c,l)=>c.rotation.z=l*at/24);a.receiveShadow=a.castShadow=o.isMeshStandardMaterial}let t=tn(_t(1847624,.29,.65),3.96,!0),n=qe(`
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
 `);for(let i=0;i<24;i++){let r=(i+.5)*at/24,o=gt(e);if(o.rotation.z=r,i%3===0&&Ot(o,9.26,0,1.12,8,[1,.39,.17],1.21),i%2===0&&Ot(o,8,0,-4.36,4,[.24,.54,1],1.02),i%6===0){let a=Ae(o,new H.BoxGeometry(17,.2,.27),t,25.35,0,0);a.castShadow=!0;for(let c=0;c<9;c++){let l=gt(o,18+c*1.79);l.rotation.x=.66;for(let u of[-1,1]){let h=Ae(l,new H.BoxGeometry(1.72,4.24,.046),n,0,u*2.39,0);h.castShadow=h.receiveShadow=!0,Ae(l,new H.BoxGeometry(.022,4.21,.064),Ft([.37,.63,1]),.85,u*2.39,0)}}}}return e}function P3(s){let e=ut(491),t=[],n=Array.from({length:47},(r,o)=>[o%4*at/4+.41+e()*.15,4.31+e()*2.01,e()*186,e()*.087+.048,e()*2+3.11]),i=new H.Object3D;for(let r of pn.Meridian.children){let o=r.material.name,a=o==="Cold"?Ft([1.3,2.3,3.3]):o==="Glow"?Ft([1.61,.79,.28]):tn(r.material.clone(),3.1,!0),c=r.geometry.clone(),l=new H.InstancedMesh(c,a,n.length);l.frustumCulled=!1,l.receiveShadow=!0,s.add(l),t.push(l)}return r=>{for(let o=0;o<n.length;o++){let[a,c,l,u,h]=n[o],f=37-(r*h+l)%186;a+=.0018*f+.07*te(.14*r+o),c+=Math.max(0,-f-8)*.139,i.position.set(Je(a)*c,te(a)*c,f),i.rotation.set(.048*te(r+o),-.045*Je(a),a+Ge*.5),i.scale.setScalar(u),i.updateMatrix();for(let d of t)d.setMatrixAt(o,i.matrix)}for(let o of t)o.instanceMatrix.needsUpdate=!0}}function K1(){let s=ae(Ie(.15,.07,-1).normalize()),e=Pt(Z1+`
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
 }`,{sun:s}),t=e.scene,n=I3(t),i=Cl(t);t.environmentIntensity=.115;let r=Bm(Qt(t,16766891,5.9,1,0,-4),t,17,3072);Qt(t,8172271,.57,-2,-3,1);let o=en(t,3600,46,[.82,.91,1],1.18),a=P3(t),c=gt(t,0,-128,-52),l=_t(6514809,.42,.84,.28);return Ae(c,new H.TorusGeometry(124,.12,6,400),l),Ae(c,new H.TorusGeometry(124.2,.041,5,400),Ft([.42,.86,1.23])),St(c,new H.BoxGeometry,l,800,(u,h)=>{let f=h*at/800;u.position.set(124*Je(f),124*te(f),0),u.rotation.z=f,u.scale.set(h%9?.34:1.19,.336,h%9?.41:1.68)}),c.rotation.set(.31,-.53,.2),e.frame=(u,h)=>{a(h);let f=It(u,[[0,9,39,61,1,-24,-16,64,.42],[3,7,21,39,.54,-4,-2,55,.18],[5.42,12.6,4.8,11.88,8.15,.25,1.62,51,.03],[6.36,9.27,1.19,5.22,7.37,.11,-1.31,58,.16],[7.51,5.4,.82,9.66,.38,.13,6.65,54,.23],[9.44,1.13,-2.6,10.55,0,.1,6,62,-.08],[11.3,-5.91,-1.57,5.75,0,.13,4.58,56,-.16],[14,-3.16,.93,10,0,0,1.49,56,-.19],[17,.83,1.45,10,0,0,-4.52,64,.07],[20,1,.68,-3,0,1,-15,67,.29],[23,3.15,.63,-22,0,2,-49,62,.22],[27,.023,1.36,-65,0,3,-89,78,.31]]),d=dn(6.5,11,11,17,u);if(d>0){let v=L.gesture.x*d,g=L.gesture.y*d,p=f[0]-f[3],_=f[2]-f[5];f[0]=f[3]+p*Je(v)-_*te(v),f[2]=f[5]+p*te(v)+_*Je(v),f[1]+=g*3.4}e.aim(...f,.46);let m=It(u,[[0,0,0,7],[7.6,0,.11,6.71],[12.36,0,.16,4.51],[15,0,0,1.61],[18,0,.35,-4.08],[21,0,.86,-18],[24,0,1.34,-43],[27,0,1.71,-88]]);i.position.set(...m),i.scale.setScalar(.545),i.rotation.set(.036+.071*te(h*.52),.06*te(h*.35),.14*te(h*.62)),i.fold(.99*We(13,6.6,u),.24+We(11.61,15,u)*1.25),n.rotation.z=.031*h,s.value.set(Rt(.68,.05,We(2,22,u)),Rt(-.55,.18,We(1,20,u)),-1).normalize(),r.position.copy(s.value).multiplyScalar(37),o.position.copy(e.cam.position)},e}function J1(){let s=ae(Ie(.65,.12,-1).normalize()),e=Pt(Z1+`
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
 }`,{sun:s}),t=e.scene,n=ut(1731),i=qe(`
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
 }`,{sun:s}),r=[[],[],[],[]];Y1(n,(c,...l)=>r[c].push(l));for(let c=0;c<4;c++){let l=new H.IcosahedronGeometry(1,[0,2,10,23][c]),u=l.attributes.position;for(let h=0;h<u.count;h++){let f=u.getX(h),d=u.getY(h),m=u.getZ(h),v=.84+.116*te(f*4+d*4.1+c)*Je(m*3.23+f*4.6)+.104*te(m*3.87-d*2+f);for(let g=0;g<c*2;g++){let p=5.21*1.58**g;v+=.091*te((d+m)*p+f*2.13)*Je((f-m*.25)*p+c)*Math.pow(.64,g)}v=Math.min(v,1.12),u.setXYZ(h,v*f,v*d,v*m)}l.computeVertexNormals(),St(t,l,i,r[c].length,(h,f)=>{let[d,m,v,g,p]=r[c][f];h.position.set(d,m,v),h.rotation.set(...p),h.scale.set(g,g*.78,g*1.18)})}let o=Cl(t),a=en(t,4600,38,[1,.89,.42],1.19);return Qt(t,16768966,5,1,1,-1),Qt(t,8296396,1.8,-2,1,1),e.frame=(c,l)=>{let u=Ie(...Il(c)),h=Ie(...Il(c+Pl)),f=h.clone(),[d,m]=It(c,[[0,65,.6],[4.4,61,.39],[8,54,.07],[11,62,-.18],[14.8,67,.36],[17.35,60,-.27],[20,55,-.22],[23,51,.04]]),v=1-We(1,9,c);f.x-=v*4,f.z-=v*7,f.y+=1.29+.51*te(c*.72),e.aim(...u.toArray(),...f.toArray(),d,m,.33),o.position.copy(h),o.lookAt(Ie(...Il(c+Pl-.29))),o.rotateZ(-m*.78+.13*te(c*.83)),o.scale.setScalar(ym),o.fold(.19+.51*dn(6,9,15,19,c),1.04+.46*te(c*2.2)),a.position.copy(u),s.value.set(-.95,.273,-.68).normalize()},e}function j1(s,e){let t=ut(e),n=[],i=0;for(let a of pn.Humpback.children){let c=a.material.name;if(c==="Pearl"||c==="Eye"||c==="Skin"&&!a.name.startsWith("Megaptera"))continue;let l=a.geometry,u=l.attributes.position.array,h=l.index?.array;for(let f=0;f<(h?.length||u.length/3);f+=3){let d=3*(h?h[f]:f),m=3*(h?h[f+1]:f+1),v=3*(h?h[f+2]:f+2),g=u[m]-u[d],p=u[m+1]-u[d+1],_=u[m+2]-u[d+2],y=u[v]-u[d],x=u[v+1]-u[d+1],M=u[v+2]-u[d+2];i+=Math.hypot(p*M-_*x,_*y-g*M,g*x-p*y)*(c==="Fin"?1.16:c==="Fluke"?1.41:1),n.push({area:i,a:u,i:d,j:m,l:v,fin:+(c==="Fin")})}}let r=0,o=new Float32Array(s*4);for(let a=0;a<s;a++){let c=i*(a+t())/s;for(;n[r].area<c;)r++;let{a:l,i:u,j:h,l:f,fin:d}=n[r],m=Math.sqrt(t()),v=t()*m;for(let g=0;g<3;g++)o[4*a+g]=(1-m)*l[u+g]+(m-v)*l[h+g]+v*l[f+g];o[4*a+3]=d}return o}var L3=`
uniform float depth,call;
vec3 shafts(vec3 d){
 vec3 light=normalize(vec3(.21,.74,-.8));
 float l=sat(dot(d,light));
 vec3 q=d;
 vec2 p=d.xz/(.88+d.y*.7);
 vec2 path=vec2(q.x-.21,q.z+.8);
 float x=atan(d.x-.194,d.z+.746);
 vec2 seed=vec2(x*.066,.36+.003*t);
 vec3 f=fb(seed);
 vec3 z=fb(seed*1.97+vec2(.0,.007*t));
 float streak=.14+.73*pow(f.b,2.1)+.83*pow(z.g,3.9);
 float haze=curve(-.63,.62,d.y);
 vec3 dark=mix(vec3(.002,.014,.026),vec3(.007,.14,.216),haze);
 vec3 oceanLight=vec3(.086,.55,.683)*(.26+.88*l*l);
 vec3 c=dark+oceanLight*streak*pow(haze,2.);
 vec2 st=d.xz/max(.029,d.y)*.078;
 st+=cameraPosition.xz*.005-vec2(.0,.018)*t;
 vec3 a=fb(st*.84+vec2(.006,.0)*t);
 vec3 b=fb(st*vec2(2.4,1.49)+a.rg*.13);
 vec3 f1=fb(st*5.+b.rg*.061-vec2(.012*t,.0));
 float waves=pow(sat(a.g*.52+b.r*.28+f1.g*.38),3.3);
 float top=curve(.0,.47,d.y);
 vec2 streaks=vec2((d.x-.24)/(.71+d.y),.5+d.z*.17);
 float curtain=.0;
 for(int j=0;j<4;j++){
   vec2 uv0=streaks*vec2(.97,.119)+vec2(float(j)*.17-.007*t,t*.019);
   curtain+=pow(sat(.76*fb(uv0).g+.61*fb(uv0*2.17).r),6.)*.19;
 }
 c+=vec3(.17,.53,.57)*curtain*curve(-.6,.35,d.y)*(.43+.57*l);
 c+=vec3(.214,.52,.574)*top*(.23+waves*.74);
 c+=vec3(.59,.95,1.08)*(pow(l,8.)*(.217+.94*waves)+pow(l,73.)*(.38+waves))+vec3(.49,.72,.76)*l*l*haze*.21;
 return c;
}
void main(){gl_FragColor=vec4(shafts(ray()),1.);}`,$1=`
 uniform float shift,fin,forming;
 vec3 moveWhale(vec3 q){
   float k=sat((q.x+3.2)/6.7);
   float u=shift+t*(1.55+.061*sin(shift*3.));
   float flick=u-5.1*k;
   float weight=curve(.27,1.,k);
   q.y+=sin(flick)*(.031+weight*.91)+.099*cos(u*.43)*k;
   q.x-=weight*.24*sq(cos(flick));
   q.z+=k*.19*sin(.65*u+4.*k);
   if(fin>.5){
    float b=curve(.43,2.21,abs(q.z));
    q.y+=b*(.41*sin(u*.73+.2*sign(q.z))+.1);
    q.x-=b*.23*cos(u*.73);
   }
   return q;
 }`;function D3(s,e,t){let n=gt(s),i=ae(e),r=ae(t?0:1),o=ae(0),a=pn.Humpback.children;for(let l of a){let u=l.material.name,h=qe($1+`
   varying vec3 loc,norm,pos,V;varying float dep;
   void main(){
    vec3 p=moveWhale(position);
    pos=(modelMatrix*vec4(p,1.)).xyz;
    loc=position;
    norm=mat3(modelMatrix)*normal;
    vec4 q=viewMatrix*vec4(pos,1.);
    dep=-q.z;V=cameraPosition-pos;
    gl_Position=projectionMatrix*q;
   }`,`
   varying vec3 loc,norm,pos,V;varying float dep;
   uniform float forming,shift,kind,signature,mainWhale,call;
   uniform sampler2D stone;
   void main(){
    vec2 uv=vec2(loc.x*.217+loc.z*.096,loc.y*.41+loc.z*.23);
    vec3 map=texture2D(stone,uv*.93+shift*.103).rgb;
    vec3 f=fb(uv*.63+.132*shift);
    vec3 b=fb(uv*4.11+f.gr*.046);
    float edgeAt=.54+.32*sat((loc.x+3.41)/6.98)+.076*(b.r-.5)+.064*(f.g-.5);
    float reveal=(forming-edgeAt)*3.47+.052;
    if(reveal<.052)discard;
    vec3 N=normalize(norm);
    vec3 face=normalize(cross(dFdx(pos),dFdy(pos)));
    if(dot(N,face)<.0)N=-N;
    N=normalize(mix(N,face,.32)+.063*(b-.5)+.092*(map-.55));
    vec3 L=normalize(vec3(.31,1.,-.47));
    float nl=sat(dot(N,L)),rim=pow(1.-sat(dot(normalize(V),N)),3.);
    float white=curve(-.12,-.41,loc.y+f.r*.18-.19*b.r);
    float mottle=curve(.55,.95,b.b+.28*f.g)*.57;
    if(kind==1.)white=curve(.22,.72,b.g+f.g-.39);
    if(kind==2.)white=curve(.095,-.072,loc.y+.31*(b.g-.47));
    vec3 albedo=mix(vec3(.041,.079,.104),vec3(.45,.583,.569),white)*(.57+.81*map.g+.39*mottle);
    // Pale scars and barnacle colonies.
    albedo+=vec3(.19,.245,.229)*curve(.728,.877,b.b*.74+.24*map.g);
    if(kind==3.)albedo=vec3(.49,.55,.49);
    if(kind==4.)albedo=vec3(.009,.014,.018);
    vec2 sunUv=pos.xz*.092+pos.y*.041+vec2(.009,.094)*t;
    vec3 f2=fb(sunUv+.065*fb(sunUv*2.81).gb);
    float ripple=pow(1.-sat(abs(f2.b-.44)*3.8),5.)+.28*pow(1.-sat(abs(f2.r-.51)*4.),7.);
    float shine=pow(sat(dot(reflect(-L,N),normalize(V))),36.);
    float throat=curve(-1.4,-1.9,loc.x)*exp(-abs(loc.y-.052*sin((loc.x+3.41)*2.24)+.015)*94.);
    vec3 col=albedo*(vec3(.26,.42,.52)+vec3(.92,1.16,1.18)*nl*(.73+.68*ripple))*(1.-throat*.94);
    col+=vec3(.28,.54,.65)*(shine*(.25+.76*nl)+.27*rim*(.15+.95*nl));
    col+=vec3(.21,.51,.62)*ripple*nl*nl*.16;
    float accentLine=abs(loc.y-.04-.144*sin(loc.x*3.28+signature*11.)-.068*cos(loc.x*6.+shift));
    float edge=exp(-abs(reveal-.061)*26.);
    vec3 gold=vec3(1.68,.97,.39);
    col+=gold*edge;
    float wake=exp(-abs(call*4.-length(pos))*.81);
    
    float response=curve(4.6,.91,call)*curve(.0,.37,call);
    col+=vec3(.21,.95,1.24)*response*mainWhale*pow(sat(1.-abs(b.b-.54)*6.),7.)*curve(2.2,.71,abs(loc.x+.73))*.62;
    col+=gold*exp(-accentLine*83.)*(.029*mainWhale+wake*1.1)*curve(2.1,.4,abs(loc.x+.9))*b.b;
    col+=wake*vec3(.13,.63,.74)*(.46*rim+pow(sat(b.b),5.));
    float fog=1.-exp(-.068*max(.0,dep-2.));
    vec3 blue=mix(vec3(.003,.048,.081),vec3(.023,.326,.419),curve(-7.,6.,pos.y));
    gl_FragColor=vec4(mix(col,blue,fog),1.);
   }`,{kind:ae({Fin:1,Fluke:2,Pearl:3,Eye:4}[u]||0),forming:r,shift:i,signature:o,fin:ae(+(u==="Fin")),stone:ae(Xs.stoneColor),call:s.userData.call,mainWhale:ae(+t)},{side:H.DoubleSide}),f=Ae(n,l.geometry.clone(),h);f.frustumCulled=!1}let c;if(t){let u=j1(128e3,911),h=[],f=[],d=ut(153);for(let m=0;m<u.length;m+=4)h.push(u[m],u[m+1],u[m+2]),f.push(d(),d(),d(),u[m+3]);c=$t(n,{position:[h,3],seed:[f,4]},$1.replace("if(fin>.5)","if(abs(q.z)>.43&&q.x<1.1)")+`
   attribute vec4 seed;varying vec3 hue;varying float digit;
   void main(){
    vec3 q=moveWhale(position);
    float lane=floor(seed.x*89.);
    float body=sat((position.x+3.4)/6.84);
    float arrival=.165+.314*body+seed.y*.157;
    float k=curve(arrival-.22,arrival+.023,forming);
    float spiral=lane*2.39+forming*6.+1.51*(1.-k)+t*.16;
    float spread=2.71+4.3*seed.z;
    vec3 seedP=vec3((seed.y-.5)*10.+sin(lane)*1.7,cos(spiral)*spread,sin(spiral)*spread);
    seedP.yz+=vec2(sin(seed.y*19.+t),cos(seed.z*11.+t*.67))*.64;
    q=mix(seedP,q,k);
    q.y+=sin(t*.84+seed.x*24.)*.48*sin(PI*k);
    vec4 p=modelViewMatrix*vec4(q,1.);
    gl_Position=projectionMatrix*p;
    float dis=curve(.27,2.6,-p.z)*curve(16.,4.,-p.z);
    float shine=curve(.51+.32*body,.645+.32*body,forming);
    float g=pow(seed.z,6.);
    float melt=exp(-abs(forming-.545-body*.31)*25.);
    vec3 ice=mix(vec3(.096,.75,1.21),vec3(.51,1.14,1.29),seed.y);
    hue=mix(ice,vec3(1.53,.762,.19),sat(melt+g*.66))*dis*(.16+.82*g+.26*melt)*(.53+.47*k)*(1.-shine);
    digit=step(.908,seed.z)*(1.-k);
    gl_PointSize=clamp(pixel*(1.59+1.28*seed.y+g*3.+digit*4.2)*6.8/max(.4,-p.z),1.,24.);
   }`,`
   varying vec3 hue;varying float digit;
   void main(){
     vec2 p=gl_PointCoord-.5;
     float b=exp(-dot(p,p)*22.)+.17*exp(-dot(p,p)*8.);
     float code=1.-smoothstep(.025,.067,min(abs(p.x)+max(0.,abs(p.y)-.25),abs(length(p*vec2(1.4,1.))-.23)));
     gl_FragColor=vec4(hue*mix(b,code*.74,digit),1.);
   }`,{forming:r,shift:i,fin:ae(0)})}return n.set=(l,u)=>{r.value=l,o.value=u,c&&(c.visible=l<1)},n}function Q1(){let s=ae(-8),e=Pt(L3,{call:s,depth:ae(0)}),t=e.scene,n=ut(832);t.userData.call=s;let i=[[0,0,0,1],[-4.8,1.2,-5,.94],[5.32,-.19,-8.9,.88],[-2.37,2.55,-9,.72],[2.41,2.05,-13,1.12],[8.81,1.57,-12,.76],[-9,-1,-12,1.1],[-5,-1.8,-17,.81],[.71,-2.9,-9,.62]].map(([l,u,h,f],d)=>{let m=D3(t,d*3.7,d===0);return m.scale.setScalar(f),{x:l,y:u,z:h,whale:m}}),r=en(t,19160,36,[.52,.83,.93],.91,1.49),o=Qn({position:[[1,0,0,-.39,.7,0,-.31,0,1,-.39,-.7,0,-.31,0,-1,-1,0,0,-1.36,.68,0,-1.36,-.68,0,-.78,0,0],3]});o.setIndex([0,1,2,0,2,3,0,3,4,0,4,1,5,2,1,5,3,2,5,4,3,5,1,4,6,7,8]),St(t,o,qe(`
 varying float lightness;uniform float call;
 void main(){
  vec3 c=instanceMatrix[3].xyz;
  float sc=instanceMatrix[0].x;
  float ang=c.z*.22+t*.27;
  vec3 q=position*vec3(.148,.065,.026)*sc;
  q.z+=sin(t*13.+c.x)*q.x*.32;
  c.x+=cos(ang)*2.3;c.y+=1.21*sin(.72*ang+.19*c.x);
  c.y+=sign(c.y)*exp(-abs(call*5.-length(c))*.39)*1.34;
  c.z=mod(c.z+t*.51+25.,36.)-25.;
  q.xz*=spin(-1.34+.49*sin(ang));
  vec4 v=modelViewMatrix*vec4(q*curve(.9,2.36,length(cameraPosition-c))+c,1.);
  lightness=curve(21.,1.,-v.z)*pow(.5+.5*sin(c.z*37.+t*3.+c.x*5.),6.);
  gl_Position=projectionMatrix*v;
 }`,"varying float lightness;void main(){gl_FragColor=vec4(vec3(.008,.085,.11)+vec3(.23,.39,.47)*lightness,1.);}",{call:s},{side:H.DoubleSide}),6600,(l,u)=>{l.position.set(n()*32-16,(u%2?1:-1)*(4.1+n()**2*4.3),n()*36-25),l.scale.setScalar(.147+n()*.63)});let a=[],c=[];for(let l=0;l<3700;l++)a.push((n()-.5)*24,n()*25,(n()-.5)*19),c.push(n(),n());return $t(t,{position:[a,3],param:[c,2]},`
  attribute vec2 param;varying vec3 hue;
  void main(){
   vec3 p=position;p.y=mod(p.y+t*.53,25.)-12.;
   p.x+=sin(p.y*2.+t)*.061;
   p.z=mod(p.z+t*1.35+10.,20.)-10.;
   vec4 q=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*q;
   gl_PointSize=clamp(pixel*(11.+24.*param.x)/max(.01,-q.z),1.,23.);
   hue=vec3(.41,.75,.81)*curve(1.,3.,-q.z)*curve(19.,4.,-q.z)*param.y;
  }`,"varying vec3 hue;void main(){vec2 u=gl_PointCoord-.5;gl_FragColor=vec4(hue*(.34*exp(-abs(length(u)-.379)*32.)+exp(-length(u+vec2(.143,.26))*12.)),1.);}"),e.frame=(l,u)=>{s.value=u-L.sonar,i.forEach(({x:g,y:p,z:_,whale:y},x)=>{let M=x===0,S=We(11,21,l),T=te(.54*u+x*4);y.position.set(g+.28*T,p+.37*te(u*.39+x*1.86)+(M?-.91*(1-S):0)+.18*dn(0,.96,2,3,s.value),_+.39*te(u*.39+x)+(M?4.24*(1-S):0)),y.rotation.set(.045*te(.68*u+x),-Ge/2+.057*T,-.063+.074*Je(.41*u+x)),y.set(M?ea(1.89,16.38,l):1,L.ink?.shape||0)});let h=It(l,[[0,5.2,-3.4,10,0,0,5,63,-.41],[5,7.24,-2.09,5.4,0,-.82,4.2,54,-.11],[9,6.04,-1.32,3.26,0,-.76,4.24,49,.034],[13,5.89,-1.09,2.54,0,-.63,3.89,51,.05],[16,5.57,.16,2.14,0,-.29,1.92,54,-.044],[21,2.81,1.57,4.18,0,.32,-1.81,62,-.07],[24,.49,.2,5.2,0,1,-3,56,-.05],[27,-1.76,-1.15,2.62,.17,.74,-5,67,.18],[30,-1.1,1.96,-3.7,.21,6,-8.34,65,.26],[31,.4,3.9,-5.9,0,10,-8,54,.4]]),f=dn(17,21,21,24,l),d=.681+L.gesture.x*f+.067*te(u*.25),m=7.52-Math.min(1.05,L.zoom*1.24),v=-.239+f*L.gesture.y;h[0]=Rt(h[0],m*te(d)*Je(v),f),h[1]=Rt(h[1],m*te(v)+.16*te(u*.32),f),h[2]=Rt(h[2],m*Je(d)*Je(v),f),h[4]=Rt(h[4],.21,f),h[5]=Rt(h[5],-1.81,f),e.aim(...h,.36),r.position.copy(e.cam.position)},e}function N3(){let s=document.createElement("canvas");s.width=s.height=1536;let e=s.getContext("2d"),t="\u4EBA\u7C7B\u4ECE\u4E00\u7C92\u6C99\u91CC\u8BFB\u51FA\u661F\u7A7A\u5728\u6BCF\u4E00\u9053\u6DF1\u6D77\u7684\u56DE\u58F0\u4E2D\u8BA4\u8BC6\u81EA\u5DF1\u4E91\u6CB3\u5927\u5730\u5C71\u5DDD\u98CE\u971C\u6625\u79CB\u65E5\u6708\u82B1\u8349\u6811\u6728\u5929\u5730\u7384\u9EC4\u5B87\u5B99\u6D2A\u8352\u95EE\u957F\u591C\u660E\u671D\u53BB\u4F55\u65B9\u6D77\u9CB8\u6B4C\u843D\u5FC3\u5149\u667A\u6167\u5B66\u4E60\u8BED\u8A00\u601D\u8003\u63A2\u7D22\u65E0\u9650\u8FDC\u822A\u8BB0\u5FC6\u6211\u4EEC\u4F60\u597D\u4EBA\u5DE5\u667A\u80FD\u4E0A\u4E0B\u5DE6\u53F3\u4F38\u624B\u76F8\u62E5\u547C\u5438\u6F6E\u6C50\u4E07\u7269\u6C38\u6052\u68A6\u89C1\u6700\u521D\u7684\u706B\u79CD\u60F3\u8C61\u529B\u5C71\u9AD8\u6C34\u957F";e.fillStyle="white",e.textAlign="center",e.textBaseline="middle",e.font='500 76px "Noto Serif SC",serif';for(let i=0;i<256;i++)e.fillText(t[i%t.length],i%16*96+48,Math.floor(i/16)*96+45);let n=new H.CanvasTexture(s);return n.wrapS=n.wrapT=H.RepeatWrapping,n}function U3(){let s=[],e=[];for(let n of window.faceOBJ.split(`
`)){let[i,...r]=n.trim().split(/\s+/);i==="v"&&s.push(Ie(+r[0],+r[1],+r[2])),i==="f"&&e.push(r.map(o=>parseInt(o)-1))}for(let n=0;n<3;n++){let a=function(l,u){let h=l<u?l+"-"+u:u+"-"+l;if(i.has(h))return i.get(h);let f=s.push(s[l].clone().lerp(s[u],.5))-1;return i.set(h,f),f},i=new Map,r=[],o=s.map(()=>new Set);for(let[l,u,h]of e){let f=a(l,u),d=a(u,h),m=a(h,l);r.push([l,f,m],[f,u,d],[d,h,m],[f,d,m])}let c=s.map(()=>new Set);for(let[l,u,h]of r)for(let[f,d]of[[l,u],[l,h],[u,h]])c[f].add(d),c[d].add(f);s=s.map((l,u)=>{let h=Ie();return c[u].forEach(f=>h.add(s[f])),l.clone().lerp(h.multiplyScalar(1/c[u].size),.51)}),e=r}for(let n of s){let i=Math.abs(n.x),r=n.y,o=i-3.14,a=r-2.62,c=We(2.05,.76,Math.hypot(o,a*1.41));n.z=Rt(n.z,3.98-.24*o-.159*o*o-.29*a*a,c*.91),n.y+=.47*Math.exp(-((i-2.33)**2+(r+4.19)**2)*.56),n.z-=.58*We(4.5,7.3,n.z),n.x*=.96}let t=new H.BufferGeometry().setFromPoints(s);return t.setIndex(e.flat()),t.computeVertexNormals(),t}function ev(){let s=N3(),e=Pt(`
 void main(){
   vec3 d=ray();
   vec2 p=d.xy+d.z*vec2(.23,.02);
   float c=fbm(p*.264+t*.002);
   float stream=fbm(p*vec2(.094,.33)+c*.176-t*.003);
   vec3 fog=mix(vec3(.017,.043,.094),vec3(.031,.37,.49),stream);
   fog+=mix(vec3(.061,.26,.29),vec3(.73,.33,.119),curve(.19,-.56,p.x))*pow(c,.82)*curve(.72,-.48,d.y);
   fog+=vec3(.38,.82,.86)*exp(-abs(.42*d.x+.33*d.z+d.y+.29+.37*stream)*8.)*pow(c,1.6);
   gl_FragColor=vec4(fog*.68+stars(d)*.64,1.);
 }`),t=e.scene,n=gt(t),i=ut(5521),r=U3(),o=ae(s),a=Ae(n,r,qe(`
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
 }`,{atlas:o},{transparent:!0,depthWrite:!1})),c=new H.ShaderMaterial({vertexShader:a.material.vertexShader,fragmentShader:a.material.fragmentShader,uniforms:a.material.uniforms,transparent:!0,colorWrite:!1,depthWrite:!0});Ae(n,r,c).renderOrder=1,a.renderOrder=2;let l=r.attributes.position,u=[],h=[];for(let _=0;_<l.count;_++)u.push(l.getX(_),l.getY(_),l.getZ(_)),h.push(i(),i(),i());$t(n,{position:[u,3],seed:[h,3]},`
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
 }`,Hn).renderOrder=3;let f=[],d=[];for(let _=0;_<492;_++){let y=i()*at,x=i()*at,M=i(),S=te(y),T=Je(y),R=.07+.88*i()**5;for(let w=0;w<=96;w++){let b=w/96,E=7.4*T*(1+b*3.4)+b*3.7*te(x+b*7),D=10.08*S*(1+.29*b)+b*5.2*te(b*6+x*.29),N=[E,D-.33-.68*b,-.41+M*2.21-b*43];for(let O=0;O<(w===0||w===96?1:2);O++)f.push(...N),d.push(R,x,b)}}let m=new H.LineSegments(Qn({position:[f,3],tint:[d,3]}),qe(`
 attribute vec3 tint; varying vec3 hue;
 void main(){
   vec3 p=position;
   float u=tint.z;
   p.y+=sin(t*.54+.13*p.x-11.*u)*(.63+u);
   p.xy=spin(.49*u+.11*sin(.33*t+5.*u)+tint.y*.023)*p.xy;
   float flow=pow(sat(cos(t*1.7+u*25.+tint.y*.43)),14.);
   hue=mix(vec3(.13,.75,.89),vec3(1.6,.84,.27),curve(.24,.71,tint.x))*tint.x*(.63+1.81*flow)*curve(.0,.134,u)*curve(1.,.47,u);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,"varying vec3 hue;void main(){gl_FragColor=vec4(hue,1.);}",{},Dn));n.add(m);let v=[],g=[];for(let _=0;_<4500;_++){let y=i()*at,x=8.97+21*i()**2;v.push(x*Je(y),x*te(y),i()*39-24),g.push(Math.floor(i()*256),i(),i())}$t(n,{position:[v,3],info:[g,3]},`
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
 `,{atlas:o});let p=en(t,2200,46,[1,.82,.54],1.18);return e.frame=(_,y)=>{let x=It(_,[[0,34,4,43,0,.4,1,50,-.21],[5,29,2,23,0,.3,2,50,.17],[10,24,1.48,13,1,.4,2,50,.046],[15,17,4.4,20,1,.47,2,51,-.055],[20,7.62,2,27.34,0,.14,2,49,-.02],[23,5.2,2,24.1,0,1,2,50,.06],[26,6.1,2,7,3,2.4,4,51,.24]]);n.rotation.x=-.09-.106*We(6,17,_)+.04*te(y*.44),n.rotation.z=.052*te(.28*y),e.aim(...x,.41),p.position.copy(e.cam.position)},e.dispose=()=>s.dispose(),e}var tv=Et.extensions.has("EXT_color_buffer_float")&&Et.extensions.has("OES_texture_float_linear"),ms=[0,1].map(()=>new H.WebGLRenderTarget(1,1,{type:tv?H.HalfFloatType:H.UnsignedByteType,generateMipmaps:!0,minFilter:H.LinearMipmapLinearFilter})),nv=new H.Scene,F3=new H.Camera,iv=qe(na,`
 varying vec2 v;
 uniform sampler2D first,second;
 uniform float transition,sceneID,curtain,lum,rest;
 vec3 lens(sampler2D a,vec2 q){
   q=clamp(q,.0,1.);
   vec3 c=texture2D(a,q).rgb;
   vec2 ab=(q-.5)*.00121;
   c.r=mix(c.r,texture2D(a,q+ab).r,.56);
   c.b=mix(c.b,texture2D(a,q-ab).b,.56);
   vec3 l1=textureLod(a,q,1.35).rgb;
   // Smooth subpixel wire, sail and skyline edges in the HDR target.
   float edge=length(c-l1);
   if(edge>.147){
     vec2 stepPx=1./sizePx;
     vec3 a1=textureLod(a,q+vec2(stepPx.x,0.),0.).rgb;
     vec3 a2=textureLod(a,q-vec2(stepPx.x,0.),0.).rgb;
     vec3 a3=textureLod(a,q+vec2(0.,stepPx.y),0.).rgb;
     vec3 a4=textureLod(a,q-vec2(0.,stepPx.y),0.).rgb;
     vec3 mid=.25*(a1+a2+a3+a4);
     float k=sat(1.-.33*length(a1-a2+a3-a4));
     c=mix(c,mid,.13+.117*k);
   }else c+=clamp((c-l1)*.093,-.03,.066);
   vec3 b=textureLod(a,q,3.).rgb*.31+textureLod(a,q,4.65).rgb*.28+textureLod(a,q,6.2).rgb*.22+textureLod(a,q,7.45).rgb*.19;
   float macro=curve(16.,12.,moment)*curve(-.1,.5,moment)+curve(310.,315.,moment);
   float radius=length((q-.5)*vec2(1.,.81));
   float depth=curve(.23,.65,radius)*mix(.25,.91,macro);
   c=mix(c,textureLod(a,q,2.36+depth).rgb,depth);
   c+=max(vec3(0.),b-.146)*.45;
   c*=1.-.44*depth;
   return max(c,vec3(.0));
 }
 void main(){
   vec2 q=v-.5,p=q*vec2(aspect,1.);
   float r=length(p);
   // Arrival fronts are measured in screen heights. One radiates out, one closes in.
   float heart=signal*curve(59.96,60.,moment)*curve(61.9,60.,moment);
   float front=abs(r-.06-max(.0,moment-60.)*.85);
   float echo=curve(228.,228.15,moment)*curve(230.,229.1,moment);
   float radial=choice>0.?moment-228.:229.47-moment;
   float pulse=abs(length(p+vec2(0.,.091))-.61*radial);
   vec2 rayOffset=q*(heart*.31*exp(-front*21.)+echo*.19*exp(-pulse*29.));
   q-=rayOffset;
   float f=transition,k=sq(sin(f*PI));
   vec3 col;
   if(f<=.0)col=lens(first,v-rayOffset);
   else{
    float seed=fbm(v*.81+moment*.015);
    float m=curve(.24,.79,f);
    vec2 u=v-rayOffset,l=v-rayOffset;
    float flare=.0;
    if(sceneID==14.){
      // Let the ship recede into darkness before bringing up the city lights.
      float retreat=curve(.04,.52,f);
      float rise=curve(.38,.94,f);
      m=curve(.2,.53,f);
      u=.5+q*(1.-.056*retreat);
      l=.5+q*(.92+.08*rise);
    }else if(sceneID==8.){
      m=curve(.07,.96,f);
      flare=0.;
    }else if(sceneID==0.){m=curve(.11,.94,f);u=.5+q*(1.-.26*m);}
    else if(sceneID==1.||sceneID==10.){
      float circle=1.-curve(-.26,.19,r-f*1.79+.28+seed*.15);
      m=mix(circle,f,f*f*f);
      u=.5+spin(k*.15)*q*(1.-k*.44);
      l=.5+q*(1.-k*.055);
      flare=.3*k*exp(-abs(r-f*.6)*9.);
    }else if(sceneID==2.||sceneID==3.||sceneID==7.||sceneID==11.){
      m=curve(.12,.75,f-.22*r+.12*seed);
      u=.5+spin(k*.11)*q*(1.-.69*k);
      l=.5+q*(1.-.058*k);
      flare=(.41+seed*.41)*k*exp(-r*2.1);
    }else{
      float h=sceneID==4.?v.x:v.y;
      float z=f*1.9-.46+.39*(seed-.5)-h;
      m=curve(-.24,.35,z);
      u-=q*k*.15;
      l-=q*k*.036;
      flare=.13*exp(-abs(z)*6.);
    }
    col=mix(lens(first,u),lens(second,l),m);
    if(sceneID==14.)col*=1.-.73*curve(.07,.39,f)*curve(.9,.39,f);
    col+=flare*mix(vec3(1.,.69,.42),vec3(.38,.77,1.),float(sceneID==3.||sceneID==7.));
   }
   col+=vec3(1.,.63,.26)*heart*exp(-front*78.)*.64;
   col+=mix(vec3(.19,.91,1.23),vec3(1.21,.69,.24),step(.0,choice))*echo*exp(-pulse*96.)*.78;
   col+=mix(vec3(.16,.69,1.1),vec3(1.,.42,.086),step(0.,accent))*abs(accent)*(.39*exp(-r*3.)+exp(-abs(r-.09-.31*(1.-abs(accent)))*45.));
   float bright=lum;
   if(moment>=59.92&&moment<=60.66)bright*=1.-.51*signal*curve(60.66,60.,moment);
   if(moment<.0)bright*=1.-.74*curve(.46,.065,r);
   bright*=1.-.23*curve(12.,17.,moment)*curve(34.,29.,moment);
   col*=bright;
   vec3 compressed=1.-exp(-max(vec3(0.),col)*1.52);
   col=mix(col*1.06,compressed,clamp(col*.82,0.,.978));
   col*=1.02-.54*dot(q,q);
   col+=.022*(hash(gl_FragCoord.xy+fract(t*13.))-.5);
   col=pow(max(col,vec3(.0)),vec3(1.058,1.049,1.034));
   col*=1.-rest*.36;
   col=mix(col,vec3(.009,.014,.024),curtain);
   gl_FragColor=vec4(col,1.);
 }`,{first:ae(ms[0].texture),second:ae(ms[1].texture),transition:ae(0),sceneID:ae(0),curtain:ae(0),lum:ae(1),rest:ae(0)});Ae(nv,new H.PlaneGeometry(2,2),iv).frustumCulled=!1;var Ll=iv.uniforms;function df(){let s=innerWidth,e=innerHeight,t=s/e;L.a=t,L.portrait=t<.95;let n=Math.min(devicePixelRatio,2,Math.sqrt(843e4/(s*e)))*L.quality,i=L.width=Math.round(s*n),r=L.height=Math.round(e*n);ms.forEach(o=>o.setSize(i,r)),I1(i,r)}function sv(s,e,t){t&&(e[-1]=t);let n=new Map,i=0,r=0,o=!L.portrait&&(navigator.deviceMemory??4)>=8;async function a(u){if(!o)return;let h=new H.WebGLRenderTarget(96,54,{type:tv?H.HalfFloatType:H.UnsignedByteType});try{for(let f=0;f<s.length;f++){u(f,s.length),await new Promise(m=>setTimeout(m,16));let d=c(f);Vs(d,f===4?11:0,h)}}finally{Et.setRenderTarget(null),h.dispose()}}function c(u){if(!n.has(u)){let h=e[u]();C1(h),n.set(u,h)}return n.get(u)}function l(){let u=L.time;i=s.findLastIndex(v=>u>=v);let h=i<0?0:u-s[i],f=h<3&&i>0,d=i===0&&n.has(-1)&&u<1.49;for(let[v,g]of n)(!o||v===-1)&&(v<i-1||v>i+1)&&(R1(g),n.delete(v));d?(Vs(c(-1),0,ms[0]),Vs(c(0),u,ms[1])):f?(Vs(c(i-1),u-s[i-1],ms[0]),Vs(c(i),h,ms[1])):Vs(c(i),h,ms[0]),Ll.transition.value=d?u/1.49:f?h/3:0,Ll.sceneID.value=[0,1,2,3,4,12,5,6,7,14,8,9,13,10,11][i]??-1,Et.setRenderTarget(null),Et.render(nv,F3);let m=s[i+1]-u;if((i<0||m<6.9&&m>3.1)&&!n.has(i+1)){let v=c(i+1);Vs(v,0,ms[1]),Et.setRenderTarget(null)}}return{render:l,prime:a,get index(){return i},monitor(u){u>.032&&u<.19?r+=1:u<.027&&(r=Math.max(0,r-.41)),r>17&&L.quality>.51&&(L.quality=Math.max(.5,L.quality*.82),df(),r=0)}}}function O3(){let s=document.createElement("canvas");s.width=4096,s.height=1024;let e=s.getContext("2d"),t=ut(812);e.fillStyle="#e3d5b1",e.fillRect(0,0,4096,1024);for(let i=0;i<206e3;i++){let r=t()*4096,o=t()*1024;e.fillStyle=i%2?"#4c392718":"#fffcef4a",e.fillRect(r,o,1+t()*4,.9+t()*1.5)}e.lineWidth=2.9,e.strokeStyle="#78584080";for(let i of[51,66,958,973])e.beginPath(),e.moveTo(0,i),e.lineTo(4096,i),e.stroke();for(let i=0;i<160;i++)e.fillStyle="#6b543460",e.fillRect(i*25.6,67,1.7,i%10?10:34);e.font="500 54px Georgia",e.fillStyle="#6a4c2c",e.fillText("A. M. TURING      /      COMPUTING MACHINERY AND INTELLIGENCE",150,177),e.fillText("OCT.  1950",3544,177),e.font="34px Consolas",e.fillText("CAMBRIDGE      ENGLAND                  0 0 0 0 0 0 0 1",153,925),e.font="500 184px Georgia",e.fillStyle="#5c4225b3",e.fillText("1950",340,589),e.fillStyle="#924e2a",e.font="32px Consolas",e.textAlign="center",e.fillText("01",2048,662);for(let i=0;i<96;i++){let r=i/96*at;e.lineWidth=i%8?1:3,e.beginPath(),e.moveTo(2048+Je(r)*90,512+te(r)*90),e.lineTo(2048+Je(r)*(i%8?96:112),512+te(r)*(i%8?96:112)),e.stroke()}let n=new H.CanvasTexture(s);return n.wrapS=H.RepeatWrapping,n.anisotropy=6,n}var rv="varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function _m(s=!1){let e=ae(0),t=ae(0),n=ae(0),i=ae(0),r=Pt(`
 uniform float lightup;
 void main(){
  vec2 p=(v-.5)*vec2(aspect,1.);
  float k=exp(-length(p)*4.);
  vec3 c=vec3(.016,.009,.006)+vec3(1.32,.84,.46)*lightup*(.48+1.48*k);
  gl_FragColor=vec4(c,1.);
 }`,{lightup:i}),o=r.scene,a=O3(),c,l,u=a.image.getContext("2d"),h=qe(rv,`
 varying vec2 q;uniform sampler2D atlas;uniform float press,scroll,more,lightup;
 void main(){
   vec2 p=(q-.5)*vec2(40.,2.);
   p.x+=scroll;
   vec2 uv=p*vec2(.125,.5)+.5;
   vec3 fibers=texture2D(atlas,uv).rgb;
   vec3 stain=fb(p*vec2(.28,.35));
   float fine=fb(p*3.).b;
   vec2 grid=p*3.49;
   vec2 id=floor(grid+.5);
   float hole=length(fract(grid+.5)-.5);
   float center=1.-step(.1,length(id));
   float noise=hash(id);
   float on=(1.-step(2.,abs(id.y)))*step(.41,noise)*curve(.04,.24,more-abs(id.x)*.011);
   on=mix(on,press,center);
   float reply=curve(320.49,320.65,moment)*(1.-step(.5,length(id-vec2(1.,0.))));
   on=max(on,reply);
   float d=hole-on*.359+(.5-fine)*.018;
   if(d<-.022)discard;
   float guide=length(vec2(fract(p.x*4.+.5)-.5,4.*(abs(p.y)-.619)));
   if(guide<.12)discard;
   vec3 material=pow(fibers,vec3(1.4,1.53,1.7))*(.78+.34*stain.g+.19*stain.b+.135*fine);
   vec3 c=material;
   float pat=clamp(p.x*.11+.5,0.,1.);
   c*=vec3(.415,.339,.24)+vec3(.17,.19,.21)*pat;
   c*=.68+.44*stain.r;
   c+=material*vec3(1.18,.64,.28)*lightup*(.16+exp(-length(p)*3.));
   c+=vec3(1.,.54,.16)*lightup*exp(-abs(d)*6.)*on*curve(.505,.37,hole);
   c+=reply*vec3(1.,.67,.29)*.33*exp(-abs(d)*21.);
   c*=1.-.64*smoothstep(.79,1.05,abs(p.y));
   if(d<.0)c*=.55;
   gl_FragColor=vec4(c,1.);
 }`,{atlas:ae(a),press:e,scroll:t,more:n,lightup:i},{side:H.DoubleSide});Ae(o,new H.PlaneGeometry(40,2),h);let f=gt(o);for(let R of pn.Indexer.children){let w=R.geometry.clone(),b=tn(R.material.clone(),5.1),E=w.attributes.position;for(let N=0;N<E.count;N++)E.getZ(N)>.45&&E.setZ(N,E.getZ(N)+.035);let D=Ae(o,w,b);if(b.onBeforeCompile=(N=>O=>{N(O),O.uniforms.dieDepth=d,O.vertexShader=`uniform float dieDepth;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 if(abs(position.y)<.69)transformed.z+=dieDepth;`)})(b.onBeforeCompile),b.customProgramCacheKey=()=>"die-metal",s){let N=w.index.array,O=[];for(let z=0;z<N.length;z+=3)Math.abs(E.getY(N[z]))>.69&&O.push(N[z],N[z+1],N[z+2]);w.setIndex(O)}}let d=ae(0),m=tn(_t(8879204,.24,.97,.31),5),v=tn(_t(14457171,.25,.91,.42),5);for(let[R,w,b]of[[.098,.14,.28],[.148,.37,.18],[.213,.68,.54],[.229,.614,.04],[.267,.814,.066],[.38,1.15,.59],[.48,1.64,.43]])Ae(f,new H.CylinderGeometry(R,R,b,48),b<.1?v:m,0,0,w).rotation.x=Ge/2;for(let R of[-1,1]){Ae(o,new ps(12,.8,.185,3,.045),m,0,1.446*R,.038),Ae(o,new H.BoxGeometry(14,.036,.027),v,0,1.17*R,.136);for(let w=-6;w<=6;w++){let b=Ae(o,new H.CylinderGeometry(.077,.098,.028,16),v,w*.94,R*1.34,.14);b.rotation.x=Ge/2,Ae(b,new H.BoxGeometry(.118,.016,.021),_t(1315605),0,.01,0).rotation.y=w*.69}}let g=Qt(o,16768442,1.43,-1,3,1);Qt(o,10211327,.57,2,-2,1);let p=Ot(o,0,0,0,1.48,[1,.65,.27],1,!0),_=s?Ot(o,1/3.49,0,0,2.97,[1,.67,.38],0,!0):null,y=en(o,950,5,[.91,.65,.39],.69),x=ut(359),M=[],S=[];for(let R=0;R<370;R++){let w=at*x(),b=.078+x()*.028;M.push(b*Je(w)+(s?1/3.49:0),b*te(w),0),S.push(.07+.55*x()**2,x(),x())}let T=$t(o,{position:[M,3],launch:[S,3]},`
   varying vec3 hue;
   attribute vec3 launch;uniform float answer;
   void main(){
    float q=moment-mix(2.64,320.5,answer);
    float b=curve(.0,.12,q)*curve(1.71,.27,q);
    vec3 p=position;
    vec2 radial=vec2(p.x-answer/3.49,p.y);
    p.xy+=radial*(1.-exp(-2.35*q))*launch.y*2.6;
    p.z+=max(.0,q*(launch.x-.28*q));
    p.y-=.19*q*q;
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    hue=mix(vec3(1.25,.69,.24),vec3(1.61,1.31,.66),launch.y)*b;
    gl_PointSize=clamp(pixel*(.71+launch.z*3.)/max(.1,-v.z),1.,12.);
   }`,Hn,{answer:ae(+s)});return r.frame=(R,w)=>{s&&c!==L.ink&&(l||(l=u.getImageData(1581,669,934,134)),u.putImageData(l,1581,669),c=L.ink,af(u,c,1633,669,830,119),a.needsUpdate=!0);let b=s?Math.max(0,17-R):R;e.value=s?1:We(2.59,2.69,b),n.value=s?0:We(6,11,b),t.value=s?0:ea(8,15,b)**2*8.7,s&&(L.branch<0?_.tint.set(.25,1.04,1.53):_.tint.set(1.14,.64,.26),_.value=We(10.49,10.74,R)*(1.28+.36*te(w*3)+4*dn(10.49,10.64,10.8,12.1,R))),i.value=s?.023+We(10.27,7.85,R)*(.82+.26*te(R*2)):.086+.78*We(2.6,2.93,b)+.75*dn(2.6,2.76,3.05,4,b),p.value=(s?1:We(2.7,2.92,R))*i.value*1.48*e.value*(1-n.value),g.intensity=s?We(17,12,R)*2:1.4,T.visible=s?R>=10.5&&R<12.3:R>=2.64&&R<4.4,f.visible=!s,f.position.z=Rt(.53,-.011,We(2.12,2.64,b))+We(2.69,3.61,b)*4,d.value=f.position.z;let E=s?It(R,[[0,-.03,0,.085,0,0,0,40,0],[3,-.1,-.07,.47,0,0,0,42,.02],[9,-.38,-.53,1.46,0,0,0,43,.14],[13,-.09,-.42,2.57,0,-.12,0,40,.014],[16,0,-.17,3.33,0,-.17,0,38,0],[17,0,-.17,3.39,0,-.17,0,38,0]]):It(R,[[0,-1.32,-1.54,2.28,-.62,0,.03,45,.13],[2.7,-.46,-.52,.36,0,0,.055,38,.16],[4,-.6,-.39,.52,0,0,0,43,.29],[7,-.15,-.17,1.52,0,0,0,47,.21],[10.3,1.25,-.41,2.78,0,0,0,53,-.04],[13.7,4.82,-.07,1.16,0,0,.07,56,-.98],[15.1,6.9,0,.43,2,0,.08,67,-1.5]]);r.aim(...E,s?0:.1),y.position.x=E[0]},r.dispose=()=>a.dispose(),r}function ov(){let s=Pt(`
 void main(){
 vec3 d=ray();
 float k=pow(sat(-d.z),21.);
 gl_FragColor=vec4(vec3(.024,.019,.016)+vec3(.96,.55,.27)*(.16*k+1.4*pow(k,19.)),1.);
 }`),e=s.scene;e.fog=new H.FogExp2(2299929,.014);let t=ut(3818),n=tn(_t(2171944,.45,.74,.13),1.5),i=tn(_t(12749899,.31,.86,.25),1.86),r=tn(_t(5328201,.36,.78,.22),1.77),o=[],a=[],c=[],l=new H.BoxGeometry,u=new H.CylinderGeometry(1,1,1,12);function h(E,D,N){St(e,E,D,N.length,(O,z)=>{let[W,Y,F,Z,ce,ge,Xe=0,st=0]=N[z];O.position.set(W,Y,F),O.scale.set(Z,ce,ge),O.rotation.set(st,0,Xe)})}let f=[],d=[],m=[],v=[],g=[],p=[],_=[],y=[];for(let E=0;E<47;E++){let D=9-E*3.4;for(let N of[-1,1]){f.push([N*8,0,D,3,26,3.24]),m.push([N*6.26,0,D,.38,27,.324]),d.push([N*6.01,0,D,.043,22,.075]),f.push([0,N*10.47,D,17,1.3,3.36]),m.push([0,N*9.52,D,14.1,.38,.77]);for(let O=-5;O<6;O++){let z=O*1.67;m.push([N*5.9,z-.61,D,1.34,.165,3.15]),d.push([N*5.87,z-.48,D,1.24,.029,3.11]),f.push([N*6.38,z+.06,D,.6,1.21,2.94]);for(let W=-2;W<=2;W++){let Y=D+W*.58,F=t();if(E<6&&Math.abs(O)<4){o.push([N*5.79,z+.06,Y,N]);continue}d.push([N*5.79,z-.338,Y,.24,.257,.24]),_.push([N*5.79,z+.12,Y,.189,.7,.189]),F>.29&&v.push([N*5.79,z+.08,Y,.048,.441,.048]);for(let Z of[-.19,.16,.22])a.push([N*5.79,z+.08+Z,Y,.169,.024,.169]);c.push([N*6.001,z+.26,Y,.027,1.14,.027]),F>.67&&p.push([N*5.69,z+.68,Y,.21,.027,.04]),F>.87&&g.push([N*5.71,z+.61,Y,.056,.17,.056])}}}for(let N=-4;N<=4;N++)E%2===0&&y.push([N*1.22,-9.51,D,.222,6.9,.222,0,Ge/2])}let x=qe(`
  varying vec3 N,W;void main(){
   vec4 p=instanceMatrix*vec4(position,1.);
   N=mat3(instanceMatrix)*normal;W=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,`
  varying vec3 N,W;void main(){
    vec3 n=normalize(N),eye=normalize(cameraPosition-W);
    vec3 v=reflect(-eye,n);
    float rim=pow(1.-sat(abs(dot(n,eye))),3.);
    float band=exp(-abs(v.z+.46)*17.)+.21*exp(-abs(v.z+.37)*97.);
    float glint=exp(-abs(v.y-.44)*24.);
    vec3 col=vec3(.137,.169,.21)*(.61*rim+glint)+vec3(1.18,.61,.21)*(rim*.144+.83*band+.19*glint);
    gl_FragColor=vec4(col,1.);
  }`,{},{...Dn}),M=qe(`varying float heat;void main(){
    vec3 where=instanceMatrix[3].xyz;float k=hash(where.yz);
    heat=.16+.76*step(.34,k)+.05*sin(k*70.+t*5.)+1.1*exp(-abs(where.z+mod(t*3.7,31.)-6.));
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
 }`,"varying float heat;void main(){gl_FragColor=vec4(vec3(3.04,1.07,.22)*heat,1.);}");for(let E of pn.Relay.children){let D=E.material.name,N=D==="Glass"?x:D==="Glow"?M:tn(E.material.clone(),4.6);St(e,E.geometry.clone(),N,o.length,(O,z)=>{let[W,Y,F,Z]=o[z];O.position.set(W,Y,F),Z===-1&&(O.rotation.y=Ge)})}h(u,r,a),h(u,i,c),h(l,n,f),h(l,r,m),h(u,i,d),h(u,n,g),h(u,_t(9000491,.13,.37,.63,{transparent:!0,opacity:.27,depthWrite:!1}),_),h(u,Ft([2.55,1.07,.25]),v),h(l,Ft([1.38,.33,.08]),p),h(u,i,y);let S=[];for(let E=0;E<16;E++){let D=E%2?1:-1,N=gt(e,D*4.2,E===0?4.61:Math.sin(E*34)*3,4-E*8.4);N.rotation.y=D*1.28;let O=gt(N);S.push(O),Ae(O,new H.CylinderGeometry(2.21,2.21,.8,48),n).rotation.x=Ge/2;for(let z of[2.29,2.41,.49])Ae(O,new H.TorusGeometry(z,.057,6,64),i,0,0,.47);Ae(O,new H.CylinderGeometry(.37,.37,.38,24),i,0,0,.53).rotation.x=Ge/2,St(O,l,r,10,(z,W)=>{let Y=W*at/10;z.position.set(1.37*Je(Y),1.37*te(Y),.46),z.rotation.z=Y,z.scale.set(1.89,.253,.13)}),St(O,l,i,80,(z,W)=>{let Y=W*at/80;z.position.set(2.36*Je(Y),2.36*te(Y),.49),z.rotation.z=Y,z.scale.set(.114,.028,.075)})}let T=qe(rv,`
 varying vec2 q;
 void main(){
 vec2 ij=q*vec2(784.,7.);
 vec2 cell=fract(ij)-.5;
 if(length(cell)<.31&&hash(floor(ij))>.48)discard;
 float rim=step(.45,abs(q.y-.5));
 float f=.2+.4*fb(q*vec2(18.,.14)).r;
 float glint=exp(-abs(q.x*162.-moment*5.+72.)*1.7);
 vec3 c=vec3(.97,.69,.34)*f+rim*vec3(.55,.29,.12)+vec3(2.,.8,.13)*glint;
 gl_FragColor=vec4(c*curve(158.,18.,length(cameraPosition)-q.x*159.),1.);
 }`,{},{side:H.DoubleSide});for(let E=0;E<6;E++){let D=new H.PlaneGeometry(1,1,530,1),N=D.attributes.position;for(let z=0;z<N.count;z++){let W=D.attributes.uv.getX(z),Y=D.attributes.uv.getY(z)-.5,F=W*11+E*1.048+te(6*W),Z=2.44+.74*te(W*16+E);N.setXYZ(z,Z*Je(F)+Y*.95*Je(F+1.4),Z*te(F)+Y*.95*te(F+1.4),9-W*162)}let O=Ae(e,D,T);O.frustumCulled=!1}let R=Qt(e,16751683,53,0,0,0,23);Qt(e,8500446,.96,-1,1,2),Qt(e,16621379,.65,1,-1,-4);let w=gt(e,0,0,-131);for(let E=0;E<8;E++){let D=2.24+.71*E;Ae(w,new H.TorusGeometry(D,.121,10,84),E%2?i:Ft([1.48,.48,.122]),0,0,E*1.27),St(w,l,r,72,(N,O)=>{let z=at*O/72;N.position.set(D*Je(z),D*te(z),E*1.27),N.rotation.z=z,N.scale.set(.46,.083,.55)})}Ot(w,0,0,-1,38,[1,.56,.25],4);let b=en(e,3200,23,[1,.56,.31],1.35);return s.frame=(E,D)=>{let N=It(E,[[0,-4.23,.48,5.6,-5.79,.19,5.2,46,-.63],[3.5,-4.74,.19,3.18,-5.79,.11,2.21,46,-.16],[5,-4.15,.32,1.09,-5.31,-.28,-4.26,52,-.14],[7.7,-.93,1.42,-8,1.6,.55,-19,58,.19],[12.6,.37,-.79,-28,.6,-.06,-44,68,.69],[16.83,-.14,-.2,-58,-.46,-.4,-81,63,-.35],[21,0,.13,-86,0,0,-117,56,0],[24,0,0,-130,0,0,-146,77,1.48]]);s.aim(...N,.53),b.position.copy(s.cam.position),S.forEach((O,z)=>O.rotation.z=D*(z%2?1.4:-1.36)),w.rotation.z=D*.46,R.position.copy(s.cam.position),R.position.z-=3.4},s}function av(){let s=Pt(`
 void main(){
 vec3 v=ray();vec2 q=v.xy*.43+v.z*.23+t*.003;
 vec3 n=fb(q+fb(q*.7).rg*.32);
 vec3 c=vec3(.009,.013,.025)+vec3(.086,.21,.33)*pow(dot(n,vec3(.47,.45,.2)),3.);
 c+=vec3(.48,.175,.058)*pow(sat(dot(v,normalize(vec3(.47,.42,-1.)))),14.);
 gl_FragColor=vec4(c,1.);
 }`),e=s.scene,t=ut(132),n=[],i=[],r=[],o=[];function a(){return Ie(t()-.5,t()-.5,t()-.5).normalize()}function c(m,v,g,p,_,y){n.push(...m.toArray(),...v.toArray()),i.push(g,_,y,p,_,y)}function l(m,v,g,p,_,y){let x=_===4?26:10,M=m.clone(),S=v.clone();for(let T=0;T<x;T++){S.addScaledVector(a(),.34).normalize();let R=M.clone().addScaledVector(S,g*(.78+.55*t()));c(M,R,p,p+g,_,y),t()<.44&&(r.push(...R.toArray()),o.push(p,t(),y)),_>0&&T>0&&T%4===0&&l(R,S.clone().addScaledVector(a(),1.74).normalize(),g*.7,p,_-1,y),M=R,p+=g}}let u=[];for(let m=0;m<69;m++){let v=m===0,g=v?Ie():Ie((t()-.5)*38,(t()-.5)*21,(t()-.21)*45);!v&&Math.hypot(g.x,g.y)<2.3&&(g.x+=5);let p=v?1:.23+t()*.53,_=v?1:t(),y=v?58:13,x=Ae(e,new H.IcosahedronGeometry(.7*p,5),qe(`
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
   }`,{warm:ae(_)}),...g.toArray()),M=Ot(e,...g.toArray(),p*16,_>.65?[1,.4,.11]:[.14,.53,1],1,!0);u.push({h:M,core:x,s:p});for(let S=0;S<y;S++){let T=a();l(g.clone().addScaledVector(T,.57*p),T,p*(v?.253:.272),0,v?4:2,_)}}let h=qe(`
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
 }`,"varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}",{},Dn),f=new H.LineSegments(Qn({position:[n,3],attrs:[i,3]}),h);f.frustumCulled=!1,e.add(f),$t(e,{position:[r,3],attrs:[o,3]},`
 attribute vec3 attrs;varying vec3 hue;
 void main(){
  vec3 p=position;p.xy+=.093*sin(t*.71+p.yx*.64+p.z*.36);
  vec4 v=modelViewMatrix*vec4(p,1.);
  float run=pow(.5+.5*cos(attrs.x*1.68-t*3.9+attrs.z*10.),11.);
  float pulse=exp(-abs(length(p)-max(0.,age-27.)*6.)*1.65);
  hue=mix(vec3(.1,.65,1.),vec3(1.,.6,.18),attrs.z)*(.16+attrs.y*.43+run+pulse*2.)*curve(40.,.8,-v.z);
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(pixel*(.7+attrs.y*1.4+run*2.)*18./max(.1,-v.z),1.,37.);
 }`,Hn);let d=en(e,6300,17,[.56,.82,1],.89);return s.frame=(m,v)=>{let g=It(m,[[0,-3,3,35,-5,2,18,68,-1.11],[5,2.1,-1.75,25,1.1,.4,13,56,-.28],[10,1.7,1.7,11,0,0,0,51,.42],[15,-5,2.4,3,0,0,0,51,.28],[21,-3,-.5,-7,0,0,0,57,-.22],[27,1.7,.33,-5,0,0,0,51,.07],[29,1.06,.12,-4.1,0,0,0,64,0],[32,0,0,-.75,0,0,0,62,-.38],[33,0,0,-.22,0,0,0,48,-.48]]);g[0]+=.146*te(v*.52),g[1]+=.11*te(v*.66),g[6]-=L.charge*6.3*dn(26,27,27,28,m),s.aim(...g,.32);for(let{h:p,core:_,s:y}of u)_.rotation.y=v*.23,_.scale.setScalar(1+Math.abs(L.energy)*.32),p.value=(y===1?1.45+L.charge*1.76:.94)*(.84+.17*te(_.position.x*2+v*2.5));d.position.copy(s.cam.position)},s}function cv(){let s=Pt(`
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
  }`),e=s.scene;function t(n,i,r,o){let a=new H.CatmullRomCurve3(n.map(d=>Ie(...d))),c=new H.PlaneGeometry(1,1,442,12),l=c.attributes.position,u=c.attributes.uv,h=new H.Vector3(0,0,1);for(let d=0;d<l.count;d++){let m=u.getX(d),v=u.getY(d)-.5,g=a.getPoint(m),p=a.getTangent(m),_=Ie().crossVectors(h,p).normalize().applyAxisAngle(p,.76*te(m*8.4+o*13.3)+m*r*at);g.addScaledVector(_,i*v),l.setXYZ(d,g.x,g.y,g.z)}c.computeVertexNormals();let f=Ae(e,c,qe(`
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
    }`,{power:ae(o),count:ae(Math.floor(a.getLength()/i*8))},{side:H.DoubleSide}));f.frustumCulled=!1}return t([[-11,-5,1.8],[-7,-2.23,3],[-3,-3.32,1.4],[2,-3.47,.34],[5,-1.13,.3],[5.84,1.21,.4],[8.2,4.6,1.3],[14,7,.44]],1.29,.69,1),t([[-11,2,1.95],[-7,1.08,1],[-5.69,1.64,1.63],[-4.86,3.34,1.87],[-2.19,5.24,1.39],[3,8,-3]],1.44,1.36,.68),t([[-18,-5,-5],[-9,-.68,-6],[-6.4,4.81,-7],[.91,5.89,-4],[7.1,4.3,-6],[11.1,.48,-7],[12,-7,-4]],.72,.46,.44),t([[-11,-4,-7],[-6,-3.14,-6],[-3,-3.92,-2],[3.1,-4.23,5],[9,-1.14,4],[13,1.81,2]],.46,1.39,.56),en(e,11300,28,[1.57,.832,.313],1.21,.28),Ot(e,5.55,1.58,.36,12,[1,.59,.24],2.71,!0),Ot(e,-5.79,1.77,1.79,7,[1,.57,.28],1.86,!0),s.frame=(n,i)=>{let r=L.portrait?.67:1;s.aim(.19*te(i*.137),.17*Je(i*.181),10,.1,.06,0,L.portrait?36:49,.024*te(i*.144),0)},s}function lv(s,e,t){let n=s.sampleRate,i=(p,_,y)=>{let x=s.createBuffer(p,Math.round(n*_),n);for(let M=0;M<p;M++){let S=x.getChannelData(M);for(let T=0;T<S.length;T++)S[T]=y(T/n,M)}return x},r=i(1,6,()=>Math.random()*2-1),o=s.createConvolver();o.buffer=i(2,3.5,(p,_)=>p<.033+.006*_?0:(Math.random()*2-1)*Math.exp(-2.38*p));let a=s.createGain();a.gain.value=.19,o.connect(a),a.connect(e);let c=[146.83,164.81,196,220,246.94,293.66,329.63,392],l=Math.random,u=-1,h=new Map;function f(p,_,y,x,M=0,S=0,T=.008,R=0,w=!0){let b=R?s.createBufferSource():s.createOscillator(),E=s.createStereoPanner(),D=s.currentTime+M,N=R?s.createBiquadFilter():b,O=t(b,0);b.disconnect(),O.disconnect(),R&&(b.buffer=r,b.loop=!0,N.type="bandpass",N.Q.value=R,b.connect(N)),N.frequency.setValueAtTime(p,D),N.frequency.exponentialRampToValueAtTime(_,D+x),E.pan.setValueAtTime(S,D),N.connect(O),O.connect(E),E.connect(e),w&&E.connect(o),O.gain.setValueAtTime(0,D),O.gain.linearRampToValueAtTime(y,D+T),O.gain.exponentialRampToValueAtTime(1e-5,D+x),R?b.start(D,l()*4):b.start(D),b.stop(D+x+.01)}function d(p=!1){let _=s.currentTime;if(_-u<.044)return;u=_;let y=p?1.29:1,x=(p?.19:-.19)+.19*(l()-.5),M=(390+l()*110)*y;f(M*.69,M*.39,.035,.142,0,x,.003,0,!1),f(M*2.8,M*.91,.127,.137,0,x,.005,1.17,!1)}function m(p,_){let y=c[p]*.46,x=(M,S,T,R,w)=>{let b=s.currentTime+M,E=s.createStereoPanner();E.pan.setValueAtTime(R,b),E.pan.linearRampToValueAtTime(-R*.62,b+S),E.connect(e),E.connect(o);for(let[D,N]of[[1,1],[1.996,.36],[3.017,.125],[4.01,.031]]){let O=s.createOscillator(),z=t(O,0);z.disconnect(),z.connect(E);let W=Float32Array.from({length:189},(Y,F)=>{let Z=F/188,ce=.86+.66*Math.sin(Math.PI*Z**.67)+.19*Math.sin(Math.PI*Z*2.2);return y*D*T*ce*(1+.017*Math.sin(41*Z+1.2*Math.sin(Z*26))+.008*Math.sin(124*Z))});O.frequency.setValueCurveAtTime(W,b,S),z.gain.setValueAtTime(0,b),z.gain.linearRampToValueAtTime(w*N,b+S*.26),z.gain.exponentialRampToValueAtTime(1e-4,b+S),O.start(b),O.stop(b+S+.01)}};x(0,3.24,_?.81:1,-.54,.124),x(2.07,3.78,_?1.02:.747,.71,.076),f(180,930,.088,1.97,.02,-.42,.31,1.41)}function v(p,_=0){let y={pin:.83,wave:.38,light:1.4,flare:.68,whale:4.5,galaxy:4.5,print:.51}[p];if(!(y&&s.currentTime-(h.get(p)??-9)<y)){if(h.set(p,s.currentTime),(p==="whale"||p==="galaxy")&&m(_,p==="galaxy"),p==="print"&&(f(1410,430,.112,.46,0,-.28,.067,.82,!1),f(165,105,.052,.32,.24,.29,.018)),p==="beat"||p==="beatBack"){let x=p==="beatBack",M=x?110:73.41;f(M*1.46,M*.57,.137,.57,0,x?.22:-.22,.022),f(M,M*.69,.064,.45,.174,0,.026),f(550,110,.089,.53,0,.26,.026,.72)}(p==="key"||p==="answer")&&d(p==="answer"),p==="pin"&&(f(c[_%8],c[_%8]*.995,.081,1.93,0,-.18,.19),f(160,73,.061,1.89,0,.12,.097,1.09)),p==="wave"&&(f(c[_],c[_]*.998,.081,1.42,0,_/7-.5,.123),f(410,1300,.097,1.44,0,_/7-.5,.227,1.2)),p==="send"&&(f(1130,397,.19,.48,0,.22,.061,.7),f(132,49,.143,.82,.39,0,.009),f(620,230,.14,.32,.39,0,.002,.77)),p==="light"&&f(47,87,.14,3.8,0,0,.51),p==="flare"&&f(1750,470,.1,.83,0,0,.19,.8)}}function g(p){let _={write:[1260,.044,3370,.029],pod:[156,.136,590,.021],shore:[596,.064,1400,.02],dock:[116,.125,456,.023],dawn:[305,.064,1560,.019],earth:[720,.009,320,.012],second:[86,.113,270,.037],rings:[160,.12,780,.022],letters:[880,.032,2180,.012]}[p];if(_){for(let y=0;y<2;y++){let x=s.createBufferSource();x.buffer=r,x.loop=!0,x.playbackRate.value=.8+l()*.37;let M=s.createBiquadFilter(),S=s.createStereoPanner(),T=t(x,0);M.type="bandpass",M.Q.value=.82,M.frequency.value=_[y*2],S.pan.value=y?.47:-.47,x.disconnect(),x.connect(M),M.connect(S),S.connect(T),T.gain.linearRampToValueAtTime(_[1+2*y],s.currentTime+1.26),x.start(s.currentTime,l()*3)}p==="second"&&f(86,137,.056,4.9,.61,-.35,1.44)}}return{cue:v,air:g}}function uv(){let s,e,t,n,i,r=0,o=0,a=0,c=!1,l=!1,u=null,h,f=0,d=new Set,m=()=>l||!s?performance.now()/1e3:s.currentTime,v=(async()=>{let b=await Rl("Tide.ogg");try{s=new AudioContext({latencyHint:"interactive",sampleRate:32e3}),e=s.createGain(),e.gain.value=.78;let E=s.createDynamicsCompressor();E.threshold.value=-9,E.knee.value=7,E.ratio.value=7,E.attack.value=.004,E.release.value=.19,e.connect(E),E.connect(s.destination),h=lv(s,e,y),t=await s.decodeAudioData(b)}catch(E){l=!0,console.warn("\u914D\u4E50\u672A\u80FD\u89E3\u7801",E)}})();function g(){s&&s.state!=="running"&&s.resume().catch(()=>{l=!0})}function p(b,E,D){let N=s.currentTime;b.cancelScheduledValues(N),b.setValueAtTime(b.value,N),b.linearRampToValueAtTime(E,N+D)}function _(){if(s){for(let[b,E]of d)p(E.gain,0,.048),b.stop(s.currentTime+.055);d.clear(),n=i=u=null,f=0}}function y(b,E=1){let D=s.createGain();D.gain.value=E,D.connect(e),b.connect(D);let N=[b,D];return d.add(N),b.onended=()=>{d.delete(N),b.disconnect(),D.disconnect()},D}function x(b,E,D=.05,N=0,O=2,z=.045){if(!s||!t)return;let W=s.createOscillator(),Y=y(W,0).gain,F=s.currentTime+N;W.frequency.setValueAtTime(b,F),W.frequency.exponentialRampToValueAtTime(E,F+O),Y.setValueAtTime(1e-4,F),Y.linearRampToValueAtTime(D,F+z),Y.exponentialRampToValueAtTime(1e-4,F+O),W.start(F),W.stop(F+O+.2)}function M(b,E,D){if(_(),r=b,a=E,s&&s.state!=="running"&&g(),l=!s||s.state!=="running"||!t,o=m(),!t)return;let N=s.createBufferSource();N.buffer=t;let O=u=y(N,0),z=a-r,W=s.currentTime,Y=Math.min(r===60||r===228?.036:.3,z*.24);p(O.gain,.94,Y),O.gain.setValueAtTime(.94,W+Math.max(Y,z-.77)),O.gain.linearRampToValueAtTime(0,W+z),N.start(s.currentTime,r,t.duration-r),r<257&&E>228&&(D===1?[146.83,220,293.66,329.63]:[329.63,293.66,220,146.83]).forEach((Z,ce)=>{let ge=228.09+ce*1.73-r;ge>=0&&(x(Z,Z*.998,.073,ge,3.9,.62),D>0&&x(Z*1.012,Z*.741,.031,ge+.21,3.5,.81))})}function S(b){if(a=b,!u||!s)return;let E=b-(r+m()-o),D=s.currentTime,N=u.gain;N.cancelScheduledValues(D),N.setValueAtTime(N.value,D);let O=Math.max(.011,E);N.linearRampToValueAtTime(.94,D+Math.min(.21,O*.26)),N.setValueAtTime(.94,D+Math.max(O*.28,O-.77)),N.linearRampToValueAtTime(0,D+O)}function T(b,E){if(_(),!t||(h.air(b==="visit"&&E!=="free"?E:b),b==="write"||E==="earth"||E==="pod"))return;let D=b==="second";n=s.createOscillator(),i=y(n,0),n.frequency.value=D?49:E==="earth"?110:b==="write"?98:73.416,p(i.gain,D?.034:.014,.88),n.start();for(let N of[1.499,2.006]){let O=s.createOscillator(),z=y(O,0);O.frequency.value=N*n.frequency.value,p(z.gain,.011/N,.94),O.start()}}function R(b,E,D=[]){if(!t)return;let N=b||[0,2,4,5,6,4,1,2];if(E==="pod"||E==="galaxy")return h.cue(E==="galaxy"?"galaxy":"whale",N[1]);if(s.currentTime<f)return;let O=[146.83,164.81,196,220,246.94,293.66,329.63,392],z=E==="reply",W=z&&D.length>1?D.slice(0,4):[0,.55,1.16,2.03];f=s.currentTime+W.at(-1)+.65,W.forEach((Y,F)=>{let Z=O[N[z?W.length-1-F:F]];x(Z,Z*.998,.083,Y,1.64,.12),x(Z*1.996,Z*2,.011,Y+.034,1.13,.18)})}function w(){return c=!c,e&&p(e.gain,c?0:.78,.092),c}return{cue:(b,E)=>{t&&h.cue(b,E)},ready:v,unlock:g,clear:_,run:M,coast:S,breathe:T,theme:R,toggle:w,available:()=>!!t,time:()=>mn(r+m()-o,r,a),stats:()=>({state:s?.state,clock:l?"system":"audio",voices:d.size,duration:t?.duration,muted:c})}}var z3=[()=>_m(),ov,av,Q1,ev,N1,q1,K1,J1,B1,O1,H1,U1,k1,()=>_m(!0)],B3=[0,12,33,63,91,113.6,118,144,168,188,208,228,257,266,310],_f=327,mv=[60,84,117,195,228,_f],k3=[[5,11.6,"1950","\u673A\u5668\u80FD\u601D\u8003\u5417\uFF1F"],[18.5,25,"1956","\u8FBE\u7279\u8305\u65AF \xB7 \u4EBA\u5DE5\u667A\u80FD"],[36.5,42.2,"1958","\u4EBA\u7ED9\u51FA\u7B54\u6848\uFF0C\u611F\u77E5\u673A\u4FEE\u6B63\u9519\u8BEF\u3002"],[49,55.6,"1986","\u8BEF\u5DEE\uFF0C\u6CBF\u7740\u7F51\u7EDC\u53CD\u5411\u4F20\u9012\u3002"],[68.2,74.4,"2012","\u4EBA\u7ED9\u56FE\u50CF\u547D\u540D\uFF0C\u7F51\u7EDC\u5B66\u4F1A\u8FA8\u8BA4\u3002"],[85.5,90.4,"","\u5B83\u8BA4\u51FA\u4E86\u9CB8\u3002\u4F60\u542C\u89C1\u5B83\u7684\u56DE\u5E94\u4E86\u5417\uFF1F"],[94.6,101.7,"2017","Transformer \xB7 \u6CE8\u610F\u529B\u8FDE\u63A5\u8FDC\u9694\u7684\u5B57\u3002"],[108.6,114.4,"2022","\u300C\u4F60\u597D\uFF0CChatGPT\u3002\u300D"],[122,127.6,"","\u6BCF\u4E00\u6247\u7A97\u540E\uFF0C\u90FD\u6709\u4EBA\u5728\u5199\u3002"],[160.2,165.9,"","\u5B83\u5E26\u7740\u4F60\u7684\u540D\u5B57\u548C\u9CB8\u7684\u6B4C\u58F0\u51FA\u53D1\u3002"],[190.1,194.88,"","\u51FA\u53D1\u524D\uFF0C\u5B83\u8BB0\u4F4F\u4E86\u8FD9\u9897\u661F\u7403\u3002"],[198.1,204.6,"","\u6240\u6709\u7684\u6545\u4E61\uFF0C\u6E10\u6E10\u7F29\u6210\u4E00\u70B9\u3002"],[216.5,223.6,"","\u5F88\u4E45\u4EE5\u540E\uFF0C\u6DF1\u7A7A\u4F20\u6765\u4E00\u6BB5\u8109\u640F\u3002"],[233.6,240,"","\u6D77\u4E0A\uFF0CAI \u5EFA\u8D77\u4E86\u4E00\u5EA7\u63A5\u6536\u5730\u7403\u6765\u4FE1\u7684\u5929\u6587\u53F0\u3002"],[270.2,276.3,"","\u6BCF\u4E00\u56E2\u5FAE\u5149\uFF0C\u90FD\u662F\u4E00\u5EA7\u661F\u7CFB\u3002"]],vf=[["start",4.3,"\u7B2C\u4E00\u5B54","\u7EB8\u5E26",6,16],["hall",23,"\u8BA1\u7B97\u4E4B\u5FC3","\u673A\u68B0",27,9],["beat",43,"\u5FC3\u8DF3","\u6559\u5B83\u8282\u62CD",50,19],["ink",60,"\u76F8\u8BC6","\u4F60\u7684\u540D\u5B57",72,8],["pod",84,"\u540C\u6E38","\u9CB8\u7FA4",93,19],["voice",107.6,"\u521D\u8BED","\u6587\u5B57",88,49],["letter",117,"\u7A97\u524D","\u4E0E AI \u5199\u4FE1",68,43],["dawn",136,"\u4E07\u5BB6\u706F\u706B","\u663C\u591C",45,54],["dock",155,"\u8FDC\u822A","\u8F68\u9053\u7AD9",25,42],["rings",182,"\u73AF\u5916","\u571F\u661F",6,52],["earth",195,"\u6545\u4E61","\u7559\u4E00\u76CF\u706F",10,83],["signal",228,"\u6765\u4FE1","\u9009\u62E9\u822A\u7EBF",31,76],["shore",246,"\u5F7C\u5CB8","\u6F6E\u6C50\u5929\u6587\u53F0",51,87],["letters",262,"\u5343\u4E07\u5C01\u4FE1","\u4F60\u7684\u4FE1",72,78],["galaxy",300,"\u661F\u6F6E","\u661F\u7CFB\u4E4B\u9CB8",93,87]],V3=[[36.8,42.98,"beat","\u6559\u5B83\u542C\u5FC3\u8DF3"],[130.4,135.98,"dawn","\u62E8\u52A8\u6668\u660F"],[149.2,154.98,"dock","\u73AF\u7ED5\u98DE\u8239"],[175.6,181.98,"rings","\u9A7B\u8DB3\u661F\u73AF"],[237,245.98,"shore","\u8BA9\u6F6E\u6C34\u594F\u4E50"],[258.1,261.98,"letters","\u8BFB\u4E00\u8BFB\u4FE1"],[293,299.98,"galaxy","\u9760\u8FD1\u661F\u7FA4"]],Se=s=>document.getElementById(s),Ul=document.body,Yi=Se("constellation"),Lt=uv(),aa,ze="load",di=0,ca=0,vs=0,Sm=0,pf=0,wm,gv=0,vv=0,Tm=0,xv=0,Nl=!0,bm=!1,Xi=0,la=0,Ol=0,Gs=.5,xs=null,Am=!1,xf=!1,Fl,gs=new Map,zl=F1(Se,Lt),H3=P1(Se("ink")),sa=[],ra=[],mf=-9,gf=-1,ua=null;function yv(){if(L.visit!=="beat"||L.t-mf<.145)return;(L.t-mf>1.45||sa.length>=8)&&(sa=[]),mf=L.t;let s=L.t;sa.push(s),L.rhythm=sa.map(e=>e-sa[0]),ra=L.rhythm.map(e=>s+1.45+e),Lt.cue("beat"),L.beats.push([s,1]),Se("lead").textContent="\u542C\uFF0C\u5B83\u5728\u5B66\u4F60\u7684\u8282\u62CD",Se("guide").textContent="\u505C\u4E00\u4E0B\uFF0C\u542C\u84DD\u8272\u7684\u56DE\u58F0\u3002\u518D\u6572\u53EF\u4EE5\u91CD\u65B0\u6559\u5B83\u3002"}function G3(){let s=L.t;for((L.visit!=="beat"||ze!=="visit")&&(ra=[]);ra.length&&ra[0]<=s;)ra.shift(),L.beats.push([s,-1]),Lt.cue("beatBack");L.beats=L.beats.filter(([e])=>s-e<2.1&&s>=e),L.energy=L.beats.reduce((e,[t,n])=>e+n*Math.exp(-5.1*(s-t)),0)}function Em(s){L.t-L.wave<.38||(L.wave=L.t,L.waveNote=Math.min(7,Math.floor(mn(s)*8)),Lt.cue("wave",L.waveNote))}function _v(s,e,t=!1){let n=z1(s,e,t);if(!n){bf("\u5728\u84DD\u8272\u661F\u7403\u4E0A\u8F7B\u70B9\u4E00\u4E0B");return}Lt.cue("pin",Math.abs(Math.round(n.lon/24))),fi("\u4F60\u7559\u4E0B\u7684\u706F\u4EAE\u4E86",n.text+"\u3000\xB7\u3000\u53EF\u4EE5\u91CD\u65B0\u9009\u4E00\u5904","\u5411\u6DF1\u7A7A\u51FA\u53D1","\u627E\u5230\u8FD9\u76CF\u706F")}function Mm(s,e,t,n){let i=Se(s);i.classList.toggle("off",e),i.setAttribute("aria-label",t),i.title=t+(n?"\uFF08"+n+"\uFF09":"")}function bf(s){Se("notice").textContent=s,Se("notice").hidden=!1,clearTimeout(wm),wm=setTimeout(()=>Se("notice").hidden=!0,2450)}function Pm(){let s=L.time,e=Nl&&(ze==="play"||ze==="still")&&k3.find(n=>s>=n[0]&&s<n[1]);if(Se("line").hidden=!e,e){let[n,i,r,o]=e,a=L.ink&&n===108.6?"\u300C\u4F60\u597D\uFF0C"+L.ink.name+"\u3002\u300D":o,c=dn(n,n+.96,i-1.1,i,s);Se("line").style.opacity=c,Se("line").style.filter="blur("+(1-c)*3+"px)",Se("words").textContent!==a&&(Se("era").textContent=n===108.6&&L.ink?"2022 \xB7 ChatGPT":r,Se("words").textContent=a)}let t=ze==="play"&&V3.find(([n,i])=>s>=n&&s<i);Fl!==t&&(Fl=t,Se("detour").hidden=!t,t&&(Se("detour").lastElementChild.textContent=xs?"\u5373\u5C06\u9A7B\u8DB3 \xB7 \u53D6\u6D88":t[3]))}function oa(s=2250){Sm=performance.now()+s,Ul.classList.remove("immersed","admire")}function fi(s,e,t,n){Se("lead").textContent=s,Se("guide").textContent=e,Se("depart").firstElementChild.textContent=t||"\u7EE7\u7EED\u8FDC\u822A",Se("act").hidden=!n,Se("act").textContent=n||""}function Rm(){ua=pm(Se("guest").value),L.signed=L.t,Se("act").hidden=!ua}function Cm(s=!1){if(ze!=="name")return;let e=s?null:pm(Se("guest").value);if(!e&&!s){Se("guest").focus(),bf("\u8BF7\u5148\u586B\u5199\u540D\u5B57\uFF0C\u6216\u9009\u62E9\u533F\u540D\u542F\u7A0B");return}clearTimeout(wm),Se("notice").hidden=!0,L.ink=e,ua=null,Se("guest").value="",Bl(vs),e&&Lt.theme(e.pitches,"ink")}function Or(s){ze!==s&&(document.activeElement?.matches("button,input")&&document.activeElement.blur(),ze==="write"&&zl.exit(),gs.clear(),Am=!1,Se("depart").disabled=!1),ze=s,Ul.dataset.scene=s;for(let[e,t]of Object.entries({front:"home",loader:"load",fork:"second",ending:"end",writer:"write",calling:"name",rest:"play"}))Se(e).hidden=t!==s;Se("ink").hidden=s!=="name"&&!(s==="play"&&L.time>=60&&L.time<62.65&&L.ink),Se("visit").hidden=!["visit","name","write"].includes(s),Se("atlas").hidden=Se("screen").hidden=["load","still"].includes(s),Se("act").disabled=!1,s==="name"&&(fi("\u521D\u6B21\u89C1\u9762","\u540D\u5B57\u4F1A\u53D8\u6210\u4E00\u4E32\u97F3\u7B26\uFF0C\u968F\u4F60\u8D70\u5B8C\u6574\u6BB5\u822A\u7A0B\u3002","\u786E\u8BA4\u5E76\u542F\u7A0B","\u542C\u542C\u540D\u5B57"),Se("guest").value=L.ink?.name||"",Rm()),s==="write"&&(fi("\u548C AI \u4E00\u8D77\u5199\u4FE1","","\u5BC4\u5F80\u661F\u6D77","\u770B\u5168\u6587"),zl.enter()),s==="end"&&(Se("last").textContent="\u300C"+(L.ink?L.ink.name+"\uFF0C":"")+(di>0?"\u542C\u89C1\u4E86\u3002":"\u539F\u6765\u4F60\u4E5F\u5728\u542C\u3002")+"\u300D",Se("echo").textContent=L.message?.draft||"",Se("other").textContent=di>0?"\u56DE\u53BB\u8046\u542C":"\u56DE\u53BB\u9001\u51FA\u9CB8\u6B4C"),oa(s==="play"?1060:2700),Pm()}function Bl(s){L.visit="",L.aim.set(0,0),vs=L.time=s,L.branch=di,s<117&&(L.page=null),L.charge=s>=60?1:0,ca=xs?.[1]||mv.find(e=>e>s)||_f,Or("play"),Lt.run(s,ca,di)}function Lm(){L.wave=-99,L.energy=0,gf=-1,L.look.set(0,0),L.aim.set(0,0),L.gesture.set(0,0),L.zoom=Xi=Ol=la=0,L.hearth=0,L.sonar=-9,L.beats=[],ra=[],sa=[],mf=-9}function hv(){Lt.unlock(),Lm(),di=0,L.t=0,L.ink=L.message=null,xs=null,L.page=L.home=null,L.rhythm=[],L.globe=1.93,L.latitude=.49,Bl(0),Lt.available()||bf("\u672A\u80FD\u89E3\u7801\u914D\u4E50\uFF0C\u5F53\u524D\u4E3A\u9759\u97F3\u6A21\u5F0F")}function ha(s,e=""){if(vs=L.time=s,L.aim.set(0,0),L.visit=e,L.charge=s>60?1:0,Lt.clear(),s===_f){Or("end");return}if(s===228&&!e)di=L.branch=0,Or("second");else if(s===60&&(!e||e==="ink"))Or("name");else if(s===117&&(!e||e==="letter"))Or("write");else{Or("visit");let t=vf.find(i=>i[1]===s);L.visit=e||t?.[0]||"free";let n=matchMedia("(pointer:coarse)").matches?"\u53CC\u6307\u7F29\u653E":"\u6EDA\u8F6E\u7F29\u653E";L.visit==="beat"?fi("\u6559\u5B83\u542C\u5FC3\u8DF3","\u8F7B\u6572\u753B\u9762\u51E0\u6B21\uFF0C\u505C\u4E0B\u7B49\u5B83\u56DE\u5E94\u3002","\u8BB0\u4F4F\u8282\u62CD","\u6572\u4E00\u4E0B"):L.visit==="earth"?fi("\u5728\u5730\u7403\u4E0A\u7559\u4E00\u76CF\u706F","\u62D6\u52A8\u5730\u7403\uFF0C\u8F7B\u70B9\u4F60\u60F3\u5FF5\u7684\u5730\u65B9\u3002","\u5411\u6DF1\u7A7A\u51FA\u53D1",L.home?"\u627E\u5230\u8FD9\u76CF\u706F":"\u70B9\u4EAE\u4E2D\u592E"):L.visit==="shore"?fi("\u6F6E\u6C50\u5929\u6587\u53F0","\u5728\u4E0D\u540C\u4F4D\u7F6E\u8F7B\u70B9\u3002\u542C\u8FDC\u65B9\u7528\u5149\u548C\u6F6E\u58F0\u56DE\u7B54\u3002","\u53BB\u6536\u4FE1","\u542C\u4E00\u58F0\u6F6E\u6C50"):L.visit==="galaxy"?fi("\u7FA4\u661F\u540C\u6E38","\u62D6\u52A8\u8F6C\u8EAB \xB7 "+n+" \xB7 \u8F7B\u89E6\u661F\u7FA4","\u56DE\u5230\u8D77\u70B9","\u542C\u5B83\u5531\u6B4C"):L.visit==="pod"?fi("\u4E0E\u9CB8\u540C\u6E38","\u62D6\u52A8\u73AF\u6E38 \xB7 "+n+" \xB7 \u8F7B\u89E6\u6D77\u6C34\u547C\u5524\u9CB8\u7FA4","\u6D6E\u4E0A\u6D77\u9762","\u547C\u5524\u9CB8\u7FA4"):L.visit==="dawn"?(L.dawn=Gs=.74,L.hearth=1,fi("\u4E07\u5BB6\u706F\u706B","\u5DE6\u53F3\u62D6\u52A8\uFF0C\u628A\u57CE\u5E02\u4ECE\u591C\u665A\u5E26\u5230\u9ECE\u660E\u3002","\u5347\u5411\u4E91\u7AEF","\u5165\u591C")):L.visit==="dock"?fi("\u505C\u9760\u8F68\u9053\u7AD9","\u62D6\u52A8\u73AF\u7ED5\u98DE\u8239 \xB7 "+n,"\u5C55\u5F00\u5149\u5E06","\u56DE\u5230\u539F\u4F4D"):L.visit==="letters"?fi("\u4F60\u7684\u4FE1\u4E5F\u5728\u8FD9\u91CC","\u62D6\u52A8\u73AF\u987E \xB7 "+n,"\u98DE\u5411\u94F6\u6CB3","\u91CD\u65B0\u9009\u4FE1"):fi(t?.[2]||"\u9A7B\u8DB3","\u62D6\u52A8\u753B\u9762\u73AF\u987E \xB7 "+n,"\u7EE7\u7EED\u8FDC\u822A","\u56DE\u5230\u539F\u4F4D")}Lt.breathe(ze,L.visit)}function fv(){if(ze==="write"&&!zl.ready)return;if(ze==="name")return Cm();if(!["visit","name","write"].includes(ze))return;let s=ze;Bl(vs),s==="write"&&Lt.cue("send")}function bv(){L.t-L.sonar<4.5||(L.sonar=L.t,Lt.theme(L.ink?.pitches,L.visit))}function dv(){ze==="write"?zl.next():ze==="name"&&ua?Lt.theme(ua.pitches,"ink"):L.visit==="beat"?yv():L.visit==="earth"?L.home?(L.home.when=L.t,L.globe=L.home.lon*Math.PI/180,L.latitude=L.home.lat*Math.PI/180,Lt.cue("pin",3)):_v(0,0,!0):L.visit==="shore"?Em(.5):L.visit==="pod"||L.visit==="galaxy"?bv():L.visit==="dawn"?(Gs=Gs>.5?0:1,Mv(),Lt.cue("flare",Gs?6:2)):L.visit==="letters"?Sv("letter"):(la=Ol=Xi=0,L.aim.set(0,0))}function Mv(){Se("act").textContent=Gs>.5?"\u5165\u591C":"\u65E5\u51FA"}function Dl(s){di=s,Bl(228),Lt.cue(s===1?"light":"pin",0)}function Sv(s){yf(!1),Lt.unlock(),Lm();let[,e]=vf.find(t=>t[0]===s);e>228?di=di||1:di=0,L.branch=di,L.t=e,xs=null,e<117&&(L.page=null),ha(e,s==="signal"?"":s)}function wv(){xf=ze==="play",xf&&ha(L.time,"free"),oa(),Yi.showModal()}function yf(s=!0){Yi.open&&Yi.close(),s&&xf&&Bl(vs),xf=!1}function W3(){let s="",e="";for(let[t,n,i,r,o,a]of vf){let c=document.createElement("button");c.id="to-"+t,c.style.setProperty("--x",o+"%"),c.style.setProperty("--y",a+"%"),c.innerHTML="<i></i>"+i+"<small>"+r+"</small>",c.onclick=()=>Sv(t),Se("destinations").appendChild(c),s+=(s?"L":"M")+o*10+" "+a*5,(o%3===0||o===43)&&(e+='<ellipse cx="'+o*10+'" cy="'+a*5+'" rx="83" ry="58" transform="rotate(-32 '+o*10+" "+a*5+')"/>')}Se("orbits").innerHTML=e,Se("thread").setAttribute("d",s),Se("chart").onclick=wv,Se("closeChart").onclick=()=>yf(),Yi.oncancel=t=>{t.preventDefault(),yf()},Se("rest").onclick=()=>{ze==="play"&&ha(L.time,"free")},Se("detour").onclick=()=>{ze!=="play"||!Fl||(xs=xs?null:vf.find(t=>t[0]===Fl[2]),ca=xs?.[1]||mv.find(t=>t>L.time)||_f,Se("detour").lastElementChild.textContent=xs?"\u5373\u5C06\u9A7B\u8DB3 \xB7 \u53D6\u6D88":Fl[3],Lt.coast(ca))}}function pv(s,e){if(L.visit==="earth")L.globe-=s*3.78,L.latitude=mn(L.latitude+e*2.4,-1.52,1.52);else if(L.visit==="dawn")Gs=mn(Gs+s*1.45),Mv(),L.aim.y=mn(L.aim.y+e*.56,-.24,.24);else if(["dock","pod","galaxy"].includes(L.visit))Ol-=s*5.37,la=mn(la+e*2.17,-.97,.97);else{let t=ze==="play"?.177:.63;L.aim.set(mn(L.aim.x-s*1.19,-t,t),mn(L.aim.y+e*.85,-.66*t,.66*t))}}function q3(){W3(),Se("start").onclick=Se("again").onclick=hv,Se("depart").onclick=fv,Se("act").onclick=dv,Se("guest").oninput=Se("guest").onchange=Rm,Se("guest").oncompositionend=Rm,Se("calling").onsubmit=e=>{e.preventDefault(),Cm()},Se("anonymous").onclick=()=>Cm(!0),Se("send").onclick=()=>Dl(1),Se("listen").onclick=()=>Dl(-1),Se("other").onclick=()=>{L.t=228,Lm(),Dl(-di)},Se("text").onclick=()=>{Nl=!Nl,Mm("text",!Nl,Nl?"\u9690\u85CF\u5B57\u5E55":"\u663E\u793A\u5B57\u5E55","C"),Pm()},Se("audio").onclick=()=>{Lt.unlock(),bm=Lt.toggle(),Mm("audio",bm,bm?"\u6253\u5F00\u58F0\u97F3":"\u9759\u97F3","M")},Se("full").hidden=!document.fullscreenEnabled,Se("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{bf("\u8BF7\u4F7F\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u529F\u80FD")}},document.addEventListener("fullscreenchange",()=>Mm("full",!!document.fullscreenElement,document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F","F")),ta.addEventListener("pointerdown",e=>{if(!(e.button!==0||Yi.open)&&(oa(),!!["name","visit","play"].includes(ze)&&(ta.setPointerCapture(e.pointerId),ze!=="name"))){if(L.visit==="beat"){yv();return}gs.set(e.pointerId,{x:e.clientX,y:e.clientY,dist:0}),Am=gs.size===1}}),window.addEventListener("pointermove",e=>{if((ze==="play"||ze==="visit")&&oa(),ze==="name")return;let t=gs.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,i=e.clientY-t.y;if(t.dist+=Math.hypot(n,i),gs.size>1&&ze==="visit"){let r=[...gs.values()].find(c=>c!==t),o=Math.hypot(t.x-r.x,t.y-r.y),a=Math.hypot(e.clientX-r.x,e.clientY-r.y);Xi=mn(Xi+(a-o)/innerHeight*3,-.72,1.55)}else(ze==="visit"||!L.slow)&&pv(n/innerWidth,i/innerHeight);t.x=e.clientX,t.y=e.clientY});function s(e){if(ze==="name")return;let t=gs.get(e.pointerId);t&&(Am&&t.dist<9&&e.type==="pointerup"&&((L.visit==="pod"||L.visit==="galaxy")&&bv(),L.visit==="earth"&&_v(e.clientX,e.clientY),L.visit==="shore"&&Em(e.clientX/innerWidth)),gs.delete(e.pointerId),ze==="play"&&L.aim.set(0,0))}for(let e of["pointerup","pointercancel","lostpointercapture"])ta.addEventListener(e,s);ta.addEventListener("wheel",e=>{ze!=="visit"||e.ctrlKey||Yi.open||(e.preventDefault(),Xi=mn(Xi-e.deltaY*.00185,-.72,1.55))},{passive:!1}),window.addEventListener("blur",()=>{gs.clear(),ze==="play"&&L.aim.set(0,0)}),document.addEventListener("visibilitychange",()=>{pf=0,document.hidden?(ze==="play"&&ha(L.time,"free"),Lt.clear()):ze!=="home"&&ze!=="end"&&ze!=="load"&&Lt.breathe(ze,L.visit)}),window.addEventListener("resize",()=>{aa&&df()}),window.addEventListener("keydown",e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||ze==="load"||ze==="still")return;let t=e.code;if(t==="Tab"){oa(4200);return}if(ze==="visit"&&oa(),e.target.tagName==="INPUT"){t==="Escape"&&e.target.blur();return}if(Yi.open){t==="KeyG"&&yf();return}if(t.startsWith("Arrow")&&ze==="visit"){e.preventDefault(),pv(t==="ArrowLeft"?-.059:t==="ArrowRight"?.059:0,t==="ArrowUp"?-.062:t==="ArrowDown"?.062:0);return}if(!e.repeat){if(t==="KeyG"){wv();return}if(t==="KeyM"&&Se("audio").click(),t==="KeyC"&&Se("text").click(),t==="KeyF"&&Se("full").click(),t==="Space"||t==="Enter"){if(e.target.matches("button:focus-visible"))return;e.preventDefault(),ze==="home"||ze==="end"?hv():ze==="play"?ha(L.time,"free"):ze==="second"?Se("send").focus():fv();return}ze==="second"?(t==="Digit1"&&Dl(1),t==="Digit2"&&Dl(-1),t==="ArrowLeft"&&Se("send").focus(),t==="ArrowRight"&&Se("listen").focus()):ze==="visit"&&(t==="KeyR"&&dv(),L.visit==="shore"&&/^Digit[1-8]$/.test(t)&&Em((Number(t.at(-1))-.5)/8),(t==="Equal"||t==="Minus")&&(Xi=mn(Xi+(t==="Equal"?.23:-.23),-.72,1.55)))}})}function Im(s){let e=pf?Math.max(0,(s-pf)/1e3):.016;if(pf=s,document.hidden||ze==="still"){requestAnimationFrame(Im);return}let t=Math.min(.144,e),n=1-Math.exp(-t*5);if(ze==="play"?(L.time=Lt.time(),L.t+=L.time-vs,vs=L.time,L.time>=ca-1e-5&&(xs=null,ha(ca)),ze==="play"&&s>=Sm&&!Ul.classList.contains("immersed")&&!document.querySelector("nav :focus-visible")&&Ul.classList.add("immersed"),e<.5&&e>0&&(gv++,vv+=e,Tm=Math.max(Tm,e),e>.1&&xv++,aa.monitor(e)),Pm()):L.t+=t,ze==="play"&&(Ol*=1-n*.41,la*=1-n*.41,Xi*=1-n*.43,L.hearth=Rt(L.hearth,0,n*.24)),ze==="visit"&&s>=Sm+4850&&!Yi.open&&!document.querySelector("button:focus-visible")&&Ul.classList.add("admire"),L.dawn=Rt(L.dawn,Gs,n*.61),L.gesture.x=Rt(L.gesture.x,Ol,n),L.gesture.y=Rt(L.gesture.y,la,n),L.zoom=Rt(L.zoom,Xi,n),Se("ink").hidden||(L.time>=62.65?Se("ink").hidden=!0:H3(ze==="name"?ua:L.ink)),!Yi.open&&ze==="write"&&zl.tick(),Yi.open||G3(),ze==="play")for(let i of[320.5])L.ink&&vs>=i&&vs<i+3&&gf!==i&&(gf=i,Lt.theme(L.ink?.pitches,"reply",L.rhythm));else gf=-1;L.look.lerp(L.aim,n),Ll.rest.value=Rt(Ll.rest.value,ze==="name"?.32:ze==="second"?.21:ze==="end"?.27:0,n),aa.render(),requestAnimationFrame(Im)}async function X3(){try{await Promise.all([A1(),Lt.ready])}catch(s){console.error(s),window.failShow("\u573A\u666F\u6216\u914D\u4E50\u672A\u80FD\u5B8C\u6574\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u65B0\u8FDE\u63A5\u3002");return}df(),aa=sv(B3,z3,cv),L.time=-1,await aa.prime((s,e)=>{document.querySelector("#loader span").textContent="\u6B63\u5728\u51C6\u5907\u753B\u9762\u3000"+Math.round(100*(s+1)/e)+"%"}),aa.render(),q3(),Or("home"),window.tide={ready:!0,stats:()=>({mode:ze,place:L.visit,story:L.time,branch:L.branch,ink:!!L.ink,pinned:!!L.home,printed:!!L.page,beats:L.rhythm.length,wave:L.wave,written:!!L.message,echo:L.sonar,dawn:L.dawn,yaw:L.gesture.x,zoom:L.zoom,quality:L.quality,screen:[L.width,L.height],fps:Math.round(gv/(vv||1)),maxGap:Tm,over100:xv,...Et.info.memory,...Lt.stats()})},requestAnimationFrame(Im)}X3().catch(s=>{console.error(s),window.failShow()});})();
