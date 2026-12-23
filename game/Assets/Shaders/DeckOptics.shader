Shader "Hidden/Discarded/DeckOptics"
{
    Properties { _MainTex ("Scene", 2D) = "white" {} }
    SubShader
    {
        Cull Off ZWrite Off ZTest Always
        Pass
        {
            CGPROGRAM
            #pragma vertex vert_img
            #pragma fragment frag
            #pragma target 3.0
            #include "UnityCG.cginc"

            sampler2D _MainTex;
            float4 _MainTex_TexelSize;
            UNITY_DECLARE_DEPTH_TEXTURE(_CameraDepthTexture);

            float depthAt(float2 uv)
            {
                #if UNITY_UV_STARTS_AT_TOP
                if (_MainTex_TexelSize.y < 0) uv.y = 1 - uv.y;
                #endif
                return LinearEyeDepth(SAMPLE_DEPTH_TEXTURE(_CameraDepthTexture, uv));
            }

            half4 frag(v2f_img input) : SV_Target
            {
                float2 uv = input.uv;
                float2 pixel = abs(_MainTex_TexelSize.xy);
                float depth = depthAt(uv);
                float2 scale = float2(pixel.x / pixel.y, 1);
                half3 color = tex2D(_MainTex, uv).rgb;
                half3 halo = 0;
                half occlusion = 0;
                // Opposing pairs cancel the slope on flat surfaces.
                for (int i = 0; i < 8; ++i)
                {
                    float angle = i * 2.39996;
                    float2 axis = float2(cos(angle), sin(angle)) * scale;
                    float2 offset = axis * min(.055, .093 / max(depth, .1)) * ((i+1)*.125);
                    float a = depth - depthAt(uv + offset);
                    float b = depth - depthAt(uv - offset);
                    occlusion += saturate((a+b-.004)*22) * saturate(1 - max(abs(a),abs(b))*2.7);
                    half3 light = tex2D(_MainTex, uv + axis * (.001 + .00094*i)).rgb;
                    halo += max(light - .69, 0);
                }
                color *= 1 - occlusion * .079;
                color = max(0, (color - .17) * 1.12 + .158);
                color += halo * .052;
                float2 edge = uv - .5;
                color *= 1 - .61 * dot(edge, edge);
                return half4(color, 1);
            }
            ENDCG
        }
    }
}
