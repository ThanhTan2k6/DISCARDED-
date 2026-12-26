Shader "Discarded/Recovery PBR" {
    Properties {
        _MainTex ("Colour", 2D) = "white" {}
        _Normal ("Normal", 2D) = "bump" {}
        _Surface ("AO roughness metallic", 2D) = "white" {}
        _Glow ("Emission", 2D) = "black" {}
        _Tint ("Tint", Color) = (1,1,1,1)
    }
    SubShader {
        Tags {"RenderType"="Opaque"}
        CGPROGRAM
        #pragma surface surf Standard noforwardadd
        #pragma target 3.0
        sampler2D _MainTex, _Normal, _Surface, _Glow;
        half4 _Tint;
        struct Input { float2 uv_MainTex; };
        void surf(Input i, inout SurfaceOutputStandard o) {
            half2 uv = i.uv_MainTex;
            half3 orm = tex2D(_Surface,uv).rgb;
            half3 albedo = tex2D(_MainTex,uv).rgb * _Tint.rgb;
            o.Albedo = albedo;
            o.Normal = UnpackNormal(tex2D(_Normal,uv));
            o.Occlusion = lerp(.28,1,orm.r);
            o.Metallic = .76*orm.b;
            o.Smoothness = clamp(1-orm.g,.21,.85);
            o.Emission = tex2D(_Glow,uv).rgb * 1.25 + albedo * .057;
        }
        ENDCG
    }
    FallBack "Standard"
}
