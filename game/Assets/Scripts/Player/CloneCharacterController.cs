using UnityEngine;

namespace Discarded.Player
{
    [RequireComponent(typeof(UnityEngine.CharacterController))]
    public sealed class CloneCharacterController : MonoBehaviour
    {
        [SerializeField] private Transform eye;
        [SerializeField, Min(.1f)] private float speed = 3.3f;
        [SerializeField, Min(.1f)] private float jumpSpeed = 4.4f;
        private CharacterController motor;
        private float verticalSpeed;
        private float pitch;

        public Transform Eye => eye;
        public bool Grounded => motor.isGrounded;

        private void Awake()
        {
            motor = GetComponent<CharacterController>();
        }

        public void Look(Vector2 angles)
        {
            transform.Rotate(0, angles.x, 0);
            pitch = Mathf.Clamp(pitch + angles.y, -78f, 78f);
            eye.localRotation = Quaternion.Euler(pitch, 0, 0);
        }

        public void Move(Vector2 direction, bool jump, float seconds)
        {
            if (motor.isGrounded && verticalSpeed <= 0)
                verticalSpeed = jump ? jumpSpeed : -1f;

            direction = Vector2.ClampMagnitude(direction, 1.5f);
            var planar = (transform.right * direction.x + transform.forward * direction.y) * speed;
            verticalSpeed -= 13f * seconds;
            motor.Move((planar + Vector3.up * verticalSpeed) * seconds);
        }

        public void PlaceAt(Transform marker)
        {
            motor.enabled = false;
            transform.SetPositionAndRotation(marker.position, marker.rotation);
            verticalSpeed = 0;
            pitch = 0;
            eye.localRotation = Quaternion.identity;
            motor.enabled = true;
        }
    }
}
