Shader "Discarded/Vent" {
    Properties { _Color ("Mist", Color) = (0.34,0.76,1,0.1) }
    SubShader {
        Tags { "Queue"="Transparent+1" "RenderType"="Transparent" "IgnoreProjector"="True" }
        Pass {
            ZWrite Off Cull Off Blend SrcAlpha One
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            fixed4 _Color;
            struct data { float4 pos:SV_POSITION; float2 uv:TEXCOORD0; float3 local:TEXCOORD1; };
            data vert(appdata_base v) {
                data o;
                o.pos=UnityObjectToClipPos(v.vertex);
                o.uv=v.texcoord.xy;
                o.local=v.vertex.xyz;
                return o;
            }
            half4 frag(data i):SV_Target {
                float2 p = 2*i.uv-1;
                float d=dot(p,p);
                float wave=sin(i.local.x*9+_Time.y*.5)*sin(i.local.y*17+_Time.y*.85);
                return half4(_Color.rgb,_Color.a*pow(saturate(1-d),3)*(.94+.06*wave));
            }
            ENDCG
        }
    }
}
