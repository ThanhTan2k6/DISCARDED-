Shader "Discarded/Orbit"
{
    Properties { _Grain ("Clouds", 2D) = "white" {} }
    SubShader
    {
        Tags { "RenderType"="Opaque" }
        Pass
        {
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            sampler2D _Grain;
            struct Varyings
            {
                float4 pos : SV_POSITION;
                float3 normal : TEXCOORD0;
                float3 view : TEXCOORD1;
            };
            Varyings vert(appdata_base input)
            {
                Varyings o;
                o.pos = UnityObjectToClipPos(input.vertex);
                o.normal = UnityObjectToWorldNormal(input.normal);
                o.view = WorldSpaceViewDir(input.vertex);
                return o;
            }
            half4 frag(Varyings i) : SV_Target
            {
                float3 n = normalize(i.normal);
                float day = saturate(dot(n,normalize(float3(-.85,.62,-.15)))+.13);
                float rim = 1-saturate(dot(n,normalize(i.view)));
                float2 uv = n.xy + n.z*.28;
                float warp = tex2D(_Grain,uv*.63).r;
                float detail = tex2D(_Grain,uv*float2(2,6)+warp*.7).r;
                float clouds = smoothstep(.43,.65,detail+.45*(warp-.48));
                float3 surface = lerp(float3(.036,.17,.29),float3(.74,.81,.83),clouds);
                float3 color = surface*sqrt(day)+float3(.016,.033,.062);
                color += float3(.23,.62,.98)*pow(rim,3.5)*(.21+day);
                return half4(color,1);
            }
            ENDCG
        }
    }
}
