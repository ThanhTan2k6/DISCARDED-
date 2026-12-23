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
            var openPosition = closedPosition + Vector3.up * travel;
            shutter.localPosition = Vector3.MoveTowards(shutter.localPosition, openPosition, seconds * speed);
            if (shutter.localPosition == openPosition)
                passageBlocker.enabled = false;
        }

        public void ResetDoor()
        {
            HasPower = false;
            shutter.localPosition = closedPosition;
            passageBlocker.enabled = true;
        }
    }
}
