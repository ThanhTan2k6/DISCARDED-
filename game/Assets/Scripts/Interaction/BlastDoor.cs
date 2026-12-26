using UnityEngine;

namespace Discarded.Interaction
{
    public sealed class BlastDoor : MonoBehaviour
    {
        [SerializeField] private Transform shutter;
        [SerializeField] private Collider passageBlocker;
        [SerializeField, Min(.1f)] private float travel = 2.9f;
        [SerializeField, Min(.1f)] private float speed = 2.1f;
        private Vector3 closedPosition;
        private float progress;

        public bool IsOpen => !passageBlocker.enabled;
        public bool HasPower { get; private set; }

        private void Awake()
        {
            closedPosition = shutter.localPosition;
        }

        public void PowerOn()
        {
            HasPower = true;
        }

        public void Advance(float seconds)
        {
            if (!HasPower || IsOpen)
                return;
            progress = Mathf.Min(1, progress + seconds * speed / travel);
            shutter.localPosition = closedPosition + Vector3.up * (travel * Mathf.SmoothStep(0,1,progress));
            if (progress >= 1)
                passageBlocker.enabled = false;
        }

        public void ResetDoor()
        {
            progress = 0;
            HasPower = false;
            shutter.localPosition = closedPosition;
            passageBlocker.enabled = true;
        }
    }
}
