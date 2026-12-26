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
            float4 _Lens;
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
                half2 edge = (uv-.5)*2;
                half r = dot(edge,edge);
                half blink = _Lens.y;
                half frost = smoothstep(.36,1.65,r)*_Lens.x;
                float2 pixel = abs(_MainTex_TexelSize.xy);
                float depth = depthAt(uv);
                float2 scale = float2(pixel.x / pixel.y, 1);
                half3 color = tex2D(_MainTex, uv).rgb;
                half3 halo = 0;
                half occlusion = 0;
                [unroll] for (int i = 0; i < 6; ++i)
                {
                    float angle = i * 2.39996;
                    float2 axis = float2(cos(angle), sin(angle)) * scale;
                    float2 offset = axis * min(.046, .075 / max(depth, .1)) * ((i+1)/6.);
                    float a = depth - depthAt(uv + offset);
                    float b = depth - depthAt(uv - offset);
                    occlusion += saturate((a+b-.004)*24) * saturate(1-max(abs(a),abs(b))*3);
                    half3 light = tex2D(_MainTex,uv+axis*(.002+.0018*i)).rgb;
                    halo += min(max(light-.66,0),1.25);
                }
                color *= 1-occlusion*.091;
                color = max(0,(color-.168)*1.12+.139);
                half lum = dot(color,half3(.2126,.7152,.0722));
                color *= lerp(half3(.85,.98,1.04),half3(1.04,1.012,.967),saturate(lum*1.38));
                color += halo*.082;
                // Depth haze masks the short sightline through successive closed compartments.
                half air = smoothstep(2,19,depth);
                color = lerp(color,half3(.155,.231,.279),air*.39);
                color = lerp(color,half3(.088,.15,.205),smoothstep(.66,.99,depth/_ProjectionParams.z)*step(_ProjectionParams.z,25));
                color = lerp(color,half3(.46,.7,.8),frost*.66);
                color *= 1-(.164+_Lens.w*.027)*r;
                half flash=smoothstep(.87,1,blink);
                color = lerp(color,half3(.74,.89,1),flash*.88);
                color *= 1-.986*smoothstep(.015,.46,blink)*(1-smoothstep(.58,.92,blink));
                half3 bright=max(0,color-.67);
                color=min(.67,color)+bright/(1+bright*2.18);
                return half4(color,1);
            }
            ENDCG
        }
    }
}
