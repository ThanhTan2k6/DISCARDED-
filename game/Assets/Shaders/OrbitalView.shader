Shader "Vanguard/OrbitalView" {
 Properties {
   _Primary ("Jupiter",2D)="black"{}
   _Moon ("Survey target",2D)="black"{}
   _Crop ("Disk UV",Vector)=(.5,.5,.49,.49)
   _Transit ("Flight",Float)=0
   _Scan ("Sweep",Float)=-1
   _Clock ("Elapsed",Float)=0
   _Tilt ("Light",Float)=0
 }
 SubShader {
  Tags { "RenderType"="Opaque" }
  Pass {
   CGPROGRAM
   #pragma vertex vert
   #pragma fragment frag
   #pragma target 3.0
   #include "UnityCG.cginc"
   struct Interpolator {float4 pos:SV_POSITION; float2 uv:TEXCOORD0;};
   Interpolator vert(appdata_base v) {
    Interpolator o; o.pos=UnityObjectToClipPos(v.vertex);
    o.uv=(v.texcoord.xy-.5)*float2(3,2); return o;
   }
   sampler2D _Primary,_Moon;
   float4 _Crop;
   float _Transit,_Scan,_Clock,_Tilt;
   float hash(float2 p){
     float3 a=frac(p.xyx*float3(.1031,.1030,.0973));
     a+=dot(a,a.yzx+33.33);return frac((a.x+a.y)*a.z);
   }
   float star(float2 p,float density,float speed){
     float2 q=p*density;
     float2 id=floor(q);
     float h=hash(id);
     float2 v=frac(q)-.14-.72*float2(hash(id+8.2),hash(id+11.7));
     v.x/=1+speed*6;
     return smoothstep(.1,0.,length(v))*step(.82,h)*(.15+.85*hash(id+1.4));
   }
   float4 frag(Interpolator i):SV_Target{
     float2 p=i.uv;
     float speed=sin(_Transit*3.14159);
     float2 sky=p+float2(_Clock*.0007+_Transit*1.2,0);
     float dust=star(sky,68,speed)+star(sky*.72+3,46,speed)*.85+star(sky,27,speed)*.78;
     float3 c=float3(.009,.022,.052)+float3(.65,.85,1)*dust;
     float2 j=(p-float2(-.07-.45*speed,-1.18+.045*sin(_Tilt*2)))/.94;
     float jd=length(j);
     c+=float3(.21,.39,.62)*exp(-29*abs(jd-1));
     if(jd<1){
       float3 n=float3(j,sqrt(saturate(1-dot(j,j))));
       float2 uv=float2(.5+atan2(n.x,n.z)/6.283185+_Clock*.002,.5+asin(clamp(n.y*.84+n.x*.18,-1,1))/3.14159);
       float3 cloud=tex2D(_Primary,uv).rgb;
       c=cloud*float3(1.15,.91,.72)*saturate(dot(n,float3(.74,.45,.32))+.17);
       c+=float3(.34,.55,.84)*pow(1-n.z,4);
     }
     float2 center=float2(.247+.026*cos(_Clock*.13),.058+.012*sin(_Clock*.23));
     float flight=_Transit<.5 ? -_Transit : 1-_Transit;
     center.x+=flight*1.87;
     float2 m=(p-center)/(.265*(1-speed*.83));
     float r=length(m);
     float3 norm=float3(m,sqrt(saturate(1-dot(m,m))));
     float light=saturate(dot(norm,normalize(float3(-.68,.51,.45+_Tilt*.17)))+.17);
     if(r<=1){
       float a=_Tilt*.33+.046*sin(_Clock*.18);
       float2 u=float2(m.x*cos(a)-m.y*sin(a),m.x*sin(a)+m.y*cos(a));
       float3 rock=tex2D(_Moon,saturate(_Crop.xy+u*_Crop.zw)).rgb;
       c=rock*(.048+1.10*light)+float3(.008,.017,.03);
       c+=float3(.18,.39,.57)*pow(1-norm.z,4)*(.30+light);
       if(_Scan>=0){
          float v=m.y-1.1+2.2*_Scan;
          float grid=max(step(.98,frac(m.x*9)),step(.98,frac(m.y*9)));
          c+=float3(.10,.84,.81)*(exp(-abs(v)*96)+step(0,v)*exp(-v*5)*(.24+.4*grid));
       }
     }
     c+=float3(.13,.32,.52)*exp(-50*abs(r-1))*(.16+light);
     return float4(c,1);
   }
   ENDCG
  }
 }
}
