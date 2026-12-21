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
                float progress = Mathf.Clamp01(elapsed / duration - i * .095f);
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
