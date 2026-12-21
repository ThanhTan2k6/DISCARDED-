using UnityEngine;

namespace Discarded.Player
{
    [RequireComponent(typeof(UnityEngine.CharacterController))]
    public sealed class CloneCharacterController : MonoBehaviour
    {
        [SerializeField] private Transform suit;
        [SerializeField] private Transform rightLeg;
        [SerializeField] private Transform leftLeg;
        [SerializeField, Min(.1f)] private float speed = 3.3f;
        [SerializeField, Min(.1f)] private float jumpSpeed = 4.4f;
        private CharacterController motor;
        private float verticalSpeed;
        private float stride;

        private void Awake()
        {
            motor = GetComponent<CharacterController>();
        }

        public void Move(float horizontal, bool jump, float seconds)
        {
            if (motor.isGrounded && verticalSpeed <= 0)
                verticalSpeed = jump ? jumpSpeed : -1f;

            verticalSpeed -= 13f * seconds;
            motor.Move(new Vector3(horizontal * speed, verticalSpeed, 0f) * seconds);

            if (Mathf.Abs(horizontal) > .01f)
                suit.localRotation = Quaternion.Euler(0, horizontal > 0 ? -65f : 65f, 0);

            stride += horizontal * seconds * 10f;
            float swing = Mathf.Abs(horizontal) * Mathf.Sin(stride) * 30f;
            rightLeg.localRotation = Quaternion.Euler(swing, 0, 0);
            leftLeg.localRotation = Quaternion.Euler(-swing, 0, 0);
        }

        public void PlaceAt(Transform marker)
        {
            motor.enabled = false;
            transform.SetPositionAndRotation(marker.position, marker.rotation);
            verticalSpeed = 0;
            motor.enabled = true;
        }
    }
}
