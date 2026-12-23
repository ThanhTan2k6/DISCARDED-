Shader "Discarded/Worn hull"
{
    Properties
    {
        _Color ("Paint", Color) = (1,1,1,1)
        _Metallic ("Metal", Range(0,1)) = .2
        _Glossiness ("Finish", Range(0,1)) = .4
        _Grain ("Wear", 2D) = "white" {}
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" }
        CGPROGRAM
        #pragma surface surf Standard fullforwardshadows
        #pragma target 3.0
        sampler2D _Grain;
        fixed4 _Color;
        half _Metallic, _Glossiness;
        struct Input { float3 worldPos; float3 worldNormal; };
        void surf(Input IN, inout SurfaceOutputStandard o)
        {
            float3 p = (IN.worldPos - unity_ObjectToWorld._m03_m13_m23) * .62;
            float3 w = pow(abs(IN.worldNormal), 4);
            w /= max(.001, w.x + w.y + w.z);
            half4 n = tex2D(_Grain,p.zy)*w.x + tex2D(_Grain,p.xz)*w.y + tex2D(_Grain,p.xy)*w.z;
            half stain = saturate((.47 - n.r)*4 + (.5 - n.b)*.51);
            half scratch = (1-n.a)*.53;
            half grit = .94 + (n.g-.5)*.18;
            half3 base = _Color.rgb * grit * (1-.32*stain);
            o.Albedo = lerp(base,half3(.54,.48,.42),scratch);
            o.Metallic = saturate(_Metallic + scratch);
            o.Smoothness = saturate(_Glossiness + (n.b-.5)*.29 - stain*.22);
            o.Occlusion = .97 - stain*.17;
        }
        ENDCG
    }
    FallBack "Standard"
}
