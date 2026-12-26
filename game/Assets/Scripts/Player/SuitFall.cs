using UnityEngine;

namespace Discarded.Player
{
    // Only the visual limbs simulate. The authored solid collider and cell socket
    // stay put, so both approaches work even if the frame rate changes.
    public sealed class SuitFall : MonoBehaviour
    {
        public Transform pelvis;
        public Rigidbody[] limbs;
        public Vector3 displacement;
        public Vector3 tilt;
        public float fallDuration = .84f;
        private float elapsed;
        private Quaternion[] rotations;
        private Vector3[] origins;
        private bool returning;
        private bool falling;
        private Vector3 rest;

        private void Awake()
        {
            rest = pelvis.localPosition;
            rotations = new Quaternion[limbs.Length];
            origins = new Vector3[limbs.Length];
        }

        public void Settle()
        {
            falling = false;
            pelvis.SetLocalPositionAndRotation(rest,Quaternion.identity);
            foreach (var limb in limbs)
            {
                limb.isKinematic = true;
                limb.transform.SetLocalPositionAndRotation(Vector3.zero,Quaternion.identity);
            }
        }

        public void Release()
        {
            falling = true;
            returning = false;
            elapsed = 0;
            pelvis.SetLocalPositionAndRotation(rest + displacement,Quaternion.Euler(tilt));
            Physics.SyncTransforms();
            for (int i = 0; i < limbs.Length; i++)
            {
                var limb = limbs[i];
                limb.isKinematic = false;
                limb.angularVelocity = new Vector3(i%2==0 ? 1 : -1,0,-2.2f);
                limb.linearVelocity = Vector3.down;
            }
        }

        public void Advance(float dt)
        {
            if (!falling) return;
            elapsed += dt;
            float t = elapsed / fallDuration;
            if (t >= 1) { Settle(); return; }
            float drop = Mathf.Max(0, 1 - 4 * t * t);
            float bounce = t > .5f ? .06f * Mathf.Sin(Mathf.Clamp01((t-.5f)*5)*Mathf.PI) : 0;
            pelvis.SetLocalPositionAndRotation(rest + displacement * (drop + bounce),Quaternion.Euler(tilt * (drop - bounce)));
            if (t < .6f) return;
            for (int i = 0; i < limbs.Length; i++)
            {
                var limb = limbs[i];
                if (!returning)
                {
                    limb.isKinematic = true;
                    rotations[i] = limb.transform.localRotation;
                    origins[i] = limb.transform.localPosition;
                }
                float blend = Mathf.SmoothStep(0,1,(t-.6f)/.4f);
                limb.transform.SetLocalPositionAndRotation(Vector3.Lerp(origins[i],Vector3.zero,blend),
                    Quaternion.Slerp(rotations[i],Quaternion.identity,blend));
            }
            returning = true;
        }
    }
}

