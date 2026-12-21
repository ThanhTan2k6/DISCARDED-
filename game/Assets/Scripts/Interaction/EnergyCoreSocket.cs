using UnityEngine;

namespace Discarded.Interaction
{
    public sealed class EnergyCoreSocket : MonoBehaviour
    {
        public enum ChargeState { OnBody, Carried, Installed }

        [SerializeField] private Transform core;
        [SerializeField] private Transform bodyMount;
        [SerializeField] private Transform carryMount;
        [SerializeField] private Transform socketMount;
        [SerializeField] private BlastDoor door;

        public ChargeState State { get; private set; }
        public Transform PickupPoint => bodyMount;
        public Transform InstallPoint => socketMount;

        public bool Take()
        {
            if (State != ChargeState.OnBody)
                return false;
            State = ChargeState.Carried;
            Place(carryMount);
            return true;
        }

        public bool Install()
        {
            if (State != ChargeState.Carried)
                return false;
            State = ChargeState.Installed;
            Place(socketMount);
            door.PowerOn();
            return true;
        }

        public void ResetCharge()
        {
            State = ChargeState.OnBody;
            Place(bodyMount);
        }

        private void Place(Transform mount)
        {
            core.SetParent(mount, false);
            core.SetLocalPositionAndRotation(Vector3.zero, Quaternion.identity);
        }
    }
}
