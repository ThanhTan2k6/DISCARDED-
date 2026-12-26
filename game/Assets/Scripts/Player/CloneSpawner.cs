using UnityEngine;

namespace Discarded.Player
{
    public sealed class CloneSpawner : MonoBehaviour
    {
        [SerializeField] private CloneCharacterController clone;
        [SerializeField] private Transform podSpawn;
        [SerializeField] private GameObject previousBody;
        [SerializeField, Min(0f)] private float recoveryTime = 1.15f;
        private float remaining;

        public GameObject Remains => previousBody;
        public CloneCharacterController Clone => clone;
        public bool Recovering { get; private set; }
        public int Sacrifices { get; private set; }

        public void ResetCycle()
        {
            previousBody.SetActive(false);
            Recovering = false;
            Sacrifices = 0;
            Spawn();
        }

        public bool Sacrifice()
        {
            if (Recovering || previousBody.activeSelf)
                return false;
            clone.gameObject.SetActive(false);
            previousBody.SetActive(true);
            remaining = recoveryTime;
            Recovering = true;
            Sacrifices++;
            return true;
        }

        public void Advance(float seconds)
        {
            if (!Recovering)
                return;
            remaining -= seconds;
            if (remaining > 0)
                return;
            Recovering = false;
            Spawn();
        }

        private void Spawn()
        {
            clone.gameObject.SetActive(true);
            clone.PlaceAt(podSpawn);
        }
    }
}
