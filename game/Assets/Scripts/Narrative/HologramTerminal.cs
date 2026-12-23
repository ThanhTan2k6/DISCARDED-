using UnityEngine;

namespace Discarded.Narrative
{
    public sealed class HologramTerminal : MonoBehaviour
    {
        [SerializeField] private GameObject projection;
        [SerializeField] private Transform[] podEchoes;
        [SerializeField] private Transform[] destinations;
        [SerializeField, Min(.1f)] private float duration = 4.5f;
        private Vector3[] startPositions;
        private float elapsed;

        public bool Revealed { get; private set; }

        public bool SignalLost => Revealed && elapsed >= duration;

        public string Display
        {
            get
            {
                if (!Revealed)
                    return "AIRLOCK 07\nE   /   PLAY LOG";
                if (!SignalLost)
                    return "PODS 405 - 408\nAUTO EJECT";
                return "NEXT   /   409\nSIGNAL LOST\nN  RADAR    Q  EXIT";
            }
        }

        private void Awake()
        {
            startPositions = new Vector3[podEchoes.Length];
            for (int i = 0; i < podEchoes.Length; i++)
                startPositions[i] = podEchoes[i].position;
        }

        public void Replay()
        {
            Revealed = true;
            elapsed = 0;
            projection.SetActive(true);
            Advance(0);
        }

        public void Advance(float seconds)
        {
            if (!Revealed)
                return;
            elapsed = Mathf.Min(elapsed + seconds, duration);
            for (int i = 0; i < podEchoes.Length; i++)
            {
                float delay = .35f * i / Mathf.Max(1, podEchoes.Length - 1);
                float progress = Mathf.InverseLerp(delay, 1f, elapsed / duration);
                podEchoes[i].position = Vector3.Lerp(startPositions[i], destinations[i].position, progress);
            }
        }

        public void ResetReveal()
        {
            Revealed = false;
            projection.SetActive(false);
        }
    }
}
