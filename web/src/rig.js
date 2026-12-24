import * as T from 'three'
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
import {clamp} from './physics.mjs'
const V=T.Vector3,Q=T.Quaternion,up=new V(0,1,0),z=new V(0,0,1)
export function createRig(scene,file){
 const root=new T.Group(),base=new T.Group(),body=clone(file.scene),mixer=new T.AnimationMixer(body)
 root.add(base);base.add(body);scene.add(root)
 const bones={}
 body.traverse(o=>{
  if(o.isBone)bones[o.name]=o
  if(o.isSkinnedMesh){
   o.frustumCulled=true;o.boundingSphere=new T.Sphere(new V(),5);o.castShadow=true;o.receiveShadow=true
   const m=o.material
   if(!m.userData.suit){
    m.userData.suit=true;m.color.multiplyScalar(.81);m.envMapIntensity=.38
    if(m.normalMap)m.normalScale.multiplyScalar(1.14)
    for(const a of [m.map,m.normalMap,m.roughnessMap])if(a){a.anisotropy=6;a.needsUpdate=true}
    // Fine textile grain follows the skinned UVs. The seam layer comes from the original normal map.
    m.onBeforeCompile=sh=>{
     sh.vertexShader='varying vec2 clothUV;\n'+sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nclothUV=uv;')
     sh.fragmentShader='varying vec2 clothUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 thread=clothUV*6400.;
      float amp=1.-smoothstep(.4,3.7,length(fwidth(thread)));
      float weave=sin(thread.x+sin(thread.y))*.046+cos(thread.y)*.033;
      diffuseColor.rgb*=vec3(1.03,.998,.944)*(1.+weave*amp);`)
    }
   }
  }
 })
 const find=prefix=>Object.values(bones).find(b=>b.name.startsWith(prefix))
 const center=find('Center'),head=find('head'),spine=find('Spine_1')
 const legs=['L','R'].map(s=>[find(s+'_Thigh'),find(s+'_Knee'),find(s+'_Ankle')])
 const toes=['L','R'].map(s=>[find(s+'_Toe'),find(s+'_Toe_End')])
 const arms=['L','R'].map(s=>[find(s+'_Arm'),find(s+'_Elbow'),find(s+'_Wrist')])
 const action=mixer.clipAction(file.animations[0]);action.play()
 function anchor(x,y){
  base.position.set(0,0,0)
  base.updateMatrixWorld(true)
  const a=center.getWorldPosition(new V())
  base.position.set(x-a.x,y-a.y,-a.z)
  base.updateMatrixWorld(true)
 }
 function aim(a,b,v,w=1){
  const d=b.getWorldPosition(new V()).sub(a.getWorldPosition(new V())).normalize()
  const delta=new Q().setFromUnitVectors(d,v.normalize())
  const q=a.parent.getWorldQuaternion(new Q())
  a.quaternion.premultiply(q.clone().invert().multiply(new Q().slerp(delta,w)).multiply(q))
  a.updateMatrixWorld(true)
 }
 const glow=new T.Mesh(new T.BoxGeometry(.033,.116,.078),new T.MeshBasicMaterial({color:new T.Color(.4,2.8,5)}))
 root.add(glow)
 const visor=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshStandardMaterial({color:0x694127,metalness:.91,roughness:.155,envMapIntensity:1.2}))
 visor.scale.set(.157,.122,.109);root.add(visor)
 function alignGlass(forward,axis){
  const dir=forward.normalize()
  visor.position.copy(world(head)).addScaledVector(axis,.064).addScaledVector(dir,.133)
  visor.quaternion.setFromUnitVectors(new V(0,0,1),dir)
  cuff.position.copy(visor.position).addScaledVector(dir,.043);cuff.quaternion.copy(visor.quaternion)
 }
 let angle=-.158,points=[],links=[],floor=0,age=0,sign=1,settled=false
 const world=(b)=>b.getWorldPosition(new V())
 const lensSurface=scene.userData.horizon
 if(lensSurface){
  visor.material.onBeforeCompile=shader=>{
   shader.uniforms.glassPhoto=lensSurface.photo;shader.uniforms.glassNext=lensSurface.next;shader.uniforms.glassState=lensSurface.state
   shader.fragmentShader='uniform sampler2D glassPhoto,glassNext; uniform vec4 glassState;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 N=normalize(normal);vec3 viewDir=normalize(vViewPosition);vec3 R=reflect(-viewDir,N);
    float fres=pow(1.-abs(dot(N,viewDir)),3.);
    vec2 uvGlass=clamp(vec2(.5,.432)+R.xy*vec2(-.45,.27),.02,.98);
    vec3 reflected=mix(texture2D(glassPhoto,uvGlass).rgb,texture2D(glassNext,uvGlass).rgb,glassState.y);
    outgoingLight=outgoingLight*.24+reflected*vec3(1.15,.69,.325)*(.82+fres)+vec3(.24,.35,.46)*fres;
    #include <opaque_fragment>`)
  }
 }
 const cuff=new T.Mesh(new T.TorusGeometry(.142,.009,8,48),new T.MeshStandardMaterial({color:0x292d30,metalness:.86,roughness:.36}))
 cuff.scale.set(1,.78,1);root.add(cuff)
 let oldSpeed=0,sway=0,phase=0,meters=0,weight=0
 function live(g,dt,detail=0,terrain=null){
  const move=Math.abs(g.vx)
  const breathe=Math.sin(g.time*1.92)
  const rest=detail*(1-clamp(move*.39,0,1))
  sway+=((move-oldSpeed)*.064-sway)*(1-Math.exp(-8*dt));oldSpeed=move
  angle+=((g.face===1?.19-rest*.39:-1.94+rest*.35)-angle)*(1-Math.exp(-16*dt))
  base.rotation.set(0,angle,0)
  const stride=1.8+clamp((move-3.45)*.38,0,.97)
  phase=(phase+Math.max(0,g.dist-meters)/stride)%1;meters=g.dist
  weight+=(clamp(move*.74,0,1)-weight)*(1-Math.exp(-dt*18))
  const swing=g.ground?weight:1
  const yaw=angle+.94,forward=new V(Math.sin(yaw),0,Math.cos(yaw)),outward=new V(Math.cos(yaw),0,-Math.sin(yaw))
  const pose=phase*file.animations[0].duration+1.02
  mixer.setTime(pose%file.animations[0].duration)
  aim(spine,head,new V(g.face*(g.drag?.29:.027+move*.034+g.impact*.42+.012*breathe+sway),1,0),.79)
  const bounce=(-.042*Math.cos(4*Math.PI*phase-2.1)-.036)*weight
  anchor(g.x,g.y+.903-g.impact*.139+.008*breathe+bounce)
  if(g.ground){
   const hips=(world(legs[0][0]).y+world(legs[1][0]).y)*.5
   base.position.y+=g.y+.891-g.impact*.124+.004*breathe+bounce-hips
   base.updateMatrixWorld(true)
  }
  for(let j=0;j<2;j++){
   const [a,b,c]=legs[j],dir=j===0?1:-1
   if(g.ground){
    // Two-link inverse kinematics. The planted boot travels back at terrain speed.
    const f=(phase+j*.5)%1,plant=.42-(stride-1.8)*.12
    const u=Math.max(0,(f-plant)/(1-plant)),lift=Math.sin(Math.PI*u)**2
    const reach=stride*plant*.5
    const step=f<plant?reach-stride*f:-reach*Math.cos(Math.PI*u)
    const hip=world(a),knee=world(b),ankle=world(c)
    const L=hip.distanceTo(knee),R=knee.distanceTo(ankle)
    const goal=hip.clone().addScaledVector(outward,dir*(.041-.015*swing)).addScaledVector(forward,dir*.041*(1-swing)+step*swing)
    let slope=0,under=g.y
    if(terrain){
     let y=terrain(goal.x),diff=terrain(goal.x+.1)-terrain(goal.x-.1)
     if(Math.abs(y-g.y)<.165)under=y
     if(Math.abs(diff)<.068)slope=diff*5
    }
    goal.y=under+.161+lift*swing*(.126+(stride-1.8)*.106)
    const axis=goal.sub(hip),D=Math.min(L+R-.0001,Math.max(.24,axis.length()))
    axis.normalize()
    const along=(L*L-R*R+D*D)/(2*D),bend=Math.sqrt(Math.max(0,L*L-along*along))
    const perp=forward.clone().addScaledVector(axis,-forward.dot(axis)).normalize()
    const thigh=axis.clone().multiplyScalar(along).addScaledVector(perp,bend)
    aim(a,b,thigh.clone());aim(b,c,axis.multiplyScalar(D).sub(thigh))
    const [toe,end]=toes[j]
    const foot=forward.clone().addScaledVector(outward,dir*.084)
    foot.y=slope*forward.x-.714-lift*.48*swing
    aim(c,toe,foot)
    const toeDir=forward.clone();toeDir.y=slope*forward.x-.21*lift*swing;aim(toe,end,toeDir)
   }else{
    aim(a,b,new V(g.face*(j?-.34:1.23),-.82,dir*.1),.94)
    aim(b,c,new V(-g.face*(j?1.31:.37),-1,0),.94)
   }
   const [u,v,w]=arms[j]
   if(g.grab||g.drag||g.hauling||g.reach||(g.cell===1||g.aux===1&&g.upper)&&j===1){
    const sy=g.grab?1:g.drag||g.hauling?-.76:g.cell===1||g.aux===1?-.43:.15
    aim(u,v,new V(g.face,sy,dir*.13),.89)
    aim(v,w,new V(g.face,g.grab?.52:g.drag?-.24:.35,0),.91)
   }else if(g.coil&&!g.complete&&j===0){aim(u,v,new V(g.face*.25,-1,.2),.95);aim(v,w,new V(g.face,-.22,.22),.9)}
   else if(!g.ground)aim(u,v,new V(g.face*dir*.67,-.4,-dir*g.face*.63),.8)
   else{
    const turn=-Math.cos(phase*Math.PI*2+j*Math.PI)*swing
    const elbow=forward.clone().multiplyScalar(turn*.76-.225+.02*breathe).addScaledVector(outward,dir*.224)
    elbow.y=-1
    const palm=forward.clone().multiplyScalar(.263+turn*.72+.023*breathe).addScaledVector(outward,dir*.054)
    palm.y=-1
    aim(u,v,elbow);aim(v,w,palm)
   }
  }
  glow.position.copy(world(head)).addScaledVector(forward,.277).addScaledVector(up,-.322)
  glow.rotation.y=yaw
  glow.scale.set(1,.21,.26)
  alignGlass(new V(Math.sin(angle+.94),-.037+.018*breathe,Math.cos(angle+.94)),up)
 }
 function drop(x,y,s){
  floor=y;sign=s;age=0;glow.visible=false
  base.rotation.set(0,s===1?.67:-2.47,0);mixer.setTime(.88)
  anchor(x,y+.92)
  const list=[center,head,...legs.flat(),...arms.flat()]
  points=list.map((b,i)=>{
   const p=world(b);let prev=p.clone()
   prev.x-=s*(i===1?.045:i===0?.003:.002)
   return {p,prev,r:i===1?.224:i===0?.215:.106}
  })
  for(const [i,j] of [[0,1],[0,2],[2,3],[3,4],[0,5],[5,6],[6,7],[1,8],[1,11],[0,8],[0,11],[8,9],[9,10],[11,12],[12,13],[8,11],[2,5],[1,3],[1,6]]){
   links.push([i,j,points[i].p.distanceTo(points[j].p)])
  }
 }
 function solve(h){
  if(age>2.63)return
  age+=h
  for(let i=0;i<points.length;i++){
   const {p,prev,r}=points[i],delta=p.clone().sub(prev).multiplyScalar(.984)
   prev.copy(p);p.add(delta);p.y-=14.8*h*h
   if(p.y<floor+r){p.y=floor+r;prev.x+=(p.x-prev.x)*.42;prev.z+=(p.z-prev.z)*.42}
   if(age<.37&&[1,4,7].includes(i))p.x+=(i===1?1:-1)*sign*h*1.31
  }
  for(let n=0;n<7;n++){
   for(const [i,j,d] of links){
    let a=points[i].p,b=points[j].p,v=b.clone().sub(a)
    v.multiplyScalar((1-d/Math.max(.001,v.length()))*.48)
    a.add(v);b.sub(v)
   }
   for(const q of points)q.p.y=Math.max(q.p.y,floor+q.r)
  }
 }
 function pose(){
  if(settled)return
  root.position.y=0;root.updateMatrixWorld(true)
  const v=(i,j)=>points[j].p.clone().sub(points[i].p)
  const hip=points[0].p
  base.rotation.set(0,sign===1?.67:-2.47,0)
  base.quaternion.premultiply(new Q().setFromUnitVectors(up,v(0,1).normalize()))
  mixer.setTime(.88)
  anchor(hip.x,hip.y)
  const axis=v(0,1).normalize()
  alignGlass(new V(axis.y*sign,-axis.x*sign,.34),axis)
  for(let j=0;j<2;j++){
   for(let [part,a] of [[legs[j],2+3*j],[arms[j],8+3*j]]){
    aim(part[0],part[1],v(a,a+1));aim(part[1],part[2],v(a+1,a+2))
   }
  }
  if(age>2.63)settled=true
 }
 return {live,drop,solve,pose,lift(y){root.position.y=y},offset(x,y){root.position.set(x,y,0)},remove(){root.removeFromParent();glow.geometry.dispose();glow.material.dispose();cuff.geometry.dispose();cuff.material.dispose();visor.geometry.dispose();visor.material.dispose();root.traverse(v=>{if(v.isSkinnedMesh)v.skeleton.dispose()})}}
}
