import * as T from 'three'
export function lens(r,scene,cam){
 if(!r.capabilities.isWebGL2||!r.extensions.has('EXT_color_buffer_float'))return ()=>r.render(scene,cam)
 const rt=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:0})
 const screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const uniforms={img:{value:rt.texture},dep:{value:rt.depthTexture},px:{value:new T.Vector2()},state:{value:new T.Vector4()}}
 const pass=new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,vertexShader:`
 varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 uniform vec4 state;
 uniform sampler2D img,dep;uniform vec2 px;varying vec2 st;
 float luma(vec3 c){return dot(c,vec3(.25,.67,.08));}
 float z(vec2 p){return .085/(1.-texture2D(dep,p).r*.99984259);}
 vec3 spread(vec2 u){
  vec3 c=texture2D(img,u).rgb;return min(c,vec3(4.))*smoothstep(.115,.86,luma(c));
 }
 void main(){
  vec2 q=st-.5;
  float seed=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00583))));
  vec3 c=texture2D(img,st).rgb;
  float d=z(st);
  vec2 ray=vec2(cos(6.28*seed),sin(6.28*seed));
  vec3 glow=vec3(0.);float oc=0.;
  for(int j=0;j<7;j++){
   if(float(j)>=state.z)break;
   float ratio=(float(j)+.72)/state.z;
   float size=ratio*ratio;
   vec2 dp=ray*px*(1.35+size*clamp(301./d,6.,38.));
   vec2 diff=d-vec2(z(st+dp),z(st-dp));
   vec2 dim=smoothstep(vec2(.015),vec2(.094),diff)*(1.-smoothstep(vec2(.26),vec2(.79),diff));
   oc+=dim.x+dim.y;
   vec2 off=ray*px*(2.+36.*size);
   glow+=spread(st+off)+spread(st-off);
   ray=mat2(-.737,.675,-.675,-.737)*ray;
  }
  c*=1.-min(.4,.057*oc*(7./state.z));
  c+=glow*.011*(7./state.z);
  c*=vec3(.945,.995,1.015);
  float lum=luma(c);
  c=mix(c,vec3(lum),.1);
  float chroma=state.y*.0027;
  if(state.y>.02){
   c.r+=.45*(texture2D(img,st+q*chroma).r-texture2D(img,st).r);
   c.b+=.45*(texture2D(img,st-q*chroma).b-texture2D(img,st).b);
   c*=1.+state.y*.14*sin(gl_FragCoord.y*2.3);
  }
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  vec3 rgb=gl_FragColor.rgb;
  rgb*=1.05-dot(q,q)*.79;
  rgb+=vec3(.008,.016,.024)*(1.-smoothstep(.0,.48,luma(rgb)));
  gl_FragColor.rgb=rgb+(seed-.5)*.011;
 }`})
 screen.add(new T.Mesh(new T.PlaneGeometry(2,2),pass))
 return (g,fade,level)=>{
  let {width:w,height:h}=r.domElement
  rt.setSize(w,h);uniforms.px.value.set(1/w,1/h);uniforms.state.value.set(g.time,Math.max(fade,g.log?.36:0),level<.79?2:level<.92?4:7,0)
  r.setRenderTarget(rt);r.render(scene,cam);r.setRenderTarget(null);r.render(screen,ortho)
 }
}
