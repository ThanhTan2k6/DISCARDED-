import * as T from 'three'
export function orbit(scene,m){
 const material=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{surface:{value:m.earth},clouds:{value:m.cloud},uTime:{value:0}},
 vertexShader:`varying vec3 v;void main(){vec4 w=modelMatrix*vec4(position,1.);v=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`varying vec3 v;uniform float uTime;uniform sampler2D surface,clouds;
 float rnd(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1173,.1327));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float stars(vec2 uv,float k){
  vec2 u=uv*k,c=floor(u);
  float bright=rnd(c);
  return smoothstep(.955,1.,bright)*exp(-length(fract(u)-.5)*16.)*5.;
 }
 void main(){
  vec3 d=normalize(v);
  vec2 uv=d.xy/max(.2,-d.z);
  float t=uTime*.00028;
  vec3 center=normalize(vec3(.76,-.915,-1.));
  float radius=.708;
  float proj=dot(center,d);
  float closest=sqrt(max(.0,1.-proj*proj));float dist=closest-radius;
  vec3 sun=normalize(vec3(-.62,.77,-.12));
  vec3 c=vec3(.0013,.0032,.008)+vec3(.007,.02,.033)*max(0.,.7-uv.y);
  c+=vec3(.56,.77,1.)*(stars(uv,140.)*.55+stars(uv+23.,51.)*1.4);
  float atmosphere=exp(-abs(dist)*46.);
  vec3 halo=vec3(.165,.58,1.42)*(.43+.52*dot(d,vec3(-.3,.4,-.5)));
  c+=halo*(atmosphere+exp(-abs(dist)*11.)*.17);
  if(dist<0.&&proj>0.){
   vec3 n=(d*(proj-sqrt(max(.0,radius*radius-closest*closest)))-center)/radius;
   float L=dot(sun,n);
   float rim=1.-max(0.,dot(n,-d));
   vec2 st=vec2(.5+atan(n.x,n.z)/6.283185+.26+t,.5+asin(clamp(n.y,-1.,1.))/3.14159);
   float cloud=texture2D(clouds,st+vec2(.08+t,.015)).r;
   float shade=texture2D(clouds,st+vec2(.081+t,.016)).r;
   vec3 earth=texture2D(surface,st).rgb;
   vec3 ocean=mix(vec3(.005,.044,.097),earth*vec3(.44,.55,.59),.56);
   c=(ocean*(1.-shade*.67)+vec3(.81,.89,.98)*pow(cloud,1.25))*max(.006,L)*1.34;
   c+=vec3(.006,.031,.062)*smoothstep(-.09,.7,L);
   c+=halo*(pow(rim,3.)*.92+.16*exp(-abs(dist)*24.));
   c+=vec3(.98,1.33,1.63)*pow(rim,14.);
  }
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
 const sky=new T.Mesh(new T.SphereGeometry(412,48,28),material)
 sky.renderOrder=-200;scene.add(sky)
 const junk=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0x2f3c48,roughness:.71}),560)
 scene.add(junk)
 let seed=5012;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const a=new T.Object3D()
 for(let i=0;i<560;i++){
  const k=.014+rand()**9*.27
  a.position.set(rand()*93-20,rand()*24-8,-14-rand()*43)
  a.scale.set(k,k*(.3+rand()*2),.29*k)
  a.rotation.set(rand()*6,rand()*6,rand()*6);a.updateMatrix();junk.setMatrixAt(i,a.matrix)
 }
 return (x,t)=>{sky.position.x=x;material.uniforms.uTime.value=t;junk.visible=x<51;junk.position.x=1.54*Math.sin(t*.076);junk.rotation.z=.07*Math.sin(.084*t)}
}
