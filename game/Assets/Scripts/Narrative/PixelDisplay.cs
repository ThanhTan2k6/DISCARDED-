using UnityEngine;

namespace Discarded.Narrative
{
    [RequireComponent(typeof(MeshRenderer))]
    public sealed class PixelDisplay : MonoBehaviour
    {
        public enum Mode { Continuous, ScanOnce, Archive, SignalLost }
        public Mode mode;
        [Min(1)] public int columns, rows, frames;
        [Min(1)] public float fps = 30;
        private static readonly int Atlas = Shader.PropertyToID("_MainTex_ST");
        private MeshRenderer surface;
        private MaterialPropertyBlock properties;
        private float time;
        private int previous;

        private void Awake()
        {
            surface = GetComponent<MeshRenderer>();
            properties = new MaterialPropertyBlock();
        }

        private void OnEnable()
        {
            time = 0;
            previous = -1;
            Advance(0, false);
        }

        public void Advance(float seconds, bool signalLost)
        {
            if (!isActiveAndEnabled) return;
            if ((mode == Mode.Archive && signalLost) || (mode == Mode.SignalLost && !signalLost))
            {
                surface.enabled = false;
                time = 0;
                return;
            }

            time += seconds;
            float duration = frames / fps;
            if (mode == Mode.ScanOnce && time >= duration)
            {
                surface.enabled = false;
                return;
            }

            time %= duration;
            int frame = Mathf.Min(frames - 1, (int)(time * fps));
            surface.enabled = true;
            if (frame == previous) return;
            previous = frame;
            // PixelFX starts in the upper left. Unity UVs start at the bottom.
            properties.SetVector(Atlas, new Vector4(1f / columns, 1f / rows,
                (frame % columns) / (float)columns, (rows - 1 - frame / columns) / (float)rows));
            surface.SetPropertyBlock(properties);
        }
    }
}
