using Discarded.Interaction;
using Discarded.Narrative;
using Discarded.Player;
using UnityEngine;

namespace Discarded.Core
{
    public sealed class VerticalSliceDirector : MonoBehaviour
    {
        [SerializeField] private CloneSpawner spawner;
        [SerializeField] private BlastDoor door;
        [SerializeField] private EnergyCoreSocket core;
        [SerializeField] private HologramTerminal terminal;
        [SerializeField] private Collider hazard;
        [SerializeField] private Transform jaws;
        [SerializeField] private Collider gate;
        [SerializeField] private Camera view;
        [SerializeField] private Light hazardLamp;
        [SerializeField] private Light socketLamp;
        [SerializeField] private AudioSource openingAudio;
        [SerializeField] private AudioClip pressImpact;
        [SerializeField] private AudioClip doorRelease;
        [SerializeField] private AudioClip archiveTone;
        [SerializeField, Min(.1f)] private float interactionRange = 2.2f;
        [SerializeField, Min(.1f)] private float mouseSensitivity = 2.1f;
        [SerializeField] private Color alarm = new Color(1f, .28f, .07f);
        [SerializeField] private Color safe = new Color(.12f, .85f, .76f);

        private Vector3 jawRest;
        private float defaultFov;
        private float clock;
        private Transform inspected;

        public bool ManualInput { get; set; }
        public bool Inspecting => inspected != null;
        public CloneSpawner Spawner => spawner;
        public BlastDoor Door => door;
        public EnergyCoreSocket Core => core;
        public HologramTerminal Terminal => terminal;

        private void Awake()
        {
            jawRest = jaws.localPosition;
            defaultFov = view.fieldOfView;
        }

        private void Start()
        {
            ResetOpening();
            Cursor.lockState = CursorLockMode.Locked;
        }

        private void OnDisable()
        {
            Cursor.lockState = CursorLockMode.None;
        }

        private void Update()
        {
            if (ManualInput)
                return;
            if (Input.GetKeyDown(KeyCode.R))
                ResetOpening();

            if (Input.GetKeyDown(KeyCode.Escape))
            {
                if (Inspecting)
                    inspected = null;
                else
                    Cursor.lockState = CursorLockMode.None;
            }
            bool clicked = Input.GetMouseButtonDown(0);
            if (clicked && Cursor.lockState != CursorLockMode.Locked)
                Cursor.lockState = CursorLockMode.Locked;

            bool locked = Cursor.lockState == CursorLockMode.Locked;
            var move = locked ? new Vector2(Input.GetAxisRaw("Horizontal"), Input.GetAxisRaw("Vertical")) : Vector2.zero;
            var look = locked
                ? new Vector2(Input.GetAxisRaw("Mouse X"), -Input.GetAxisRaw("Mouse Y")) * mouseSensitivity
                : Vector2.zero;
            Step(Time.deltaTime, move, look, locked && Input.GetKeyDown(KeyCode.Space), locked && Input.GetKeyDown(KeyCode.E));
        }

        public void Step(float seconds, Vector2 move, Vector2 look, bool jump, bool use)
        {
            clock += seconds;
            spawner.Advance(seconds);
            door.Advance(seconds);
            terminal.Advance(seconds);

            if (!spawner.Recovering)
            {
                if (!Inspecting)
                {
                    spawner.Clone.Look(look);
                    spawner.Clone.Move(move, jump, seconds);
                    if (spawner.Sacrifices == 0 && hazard.bounds.Contains(spawner.Clone.Eye.position))
                    {
                        FollowEye();
                        if (spawner.Sacrifice())
                            openingAudio.PlayOneShot(pressImpact);
                    }
                }

                if (use && !spawner.Recovering)
                    Interact();
            }

            bool jammed = spawner.Sacrifices > 0;
            jaws.localPosition = jawRest + Vector3.down * (jammed ? .80f : Mathf.PingPong(clock * 1.6f, 1.32f));
            gate.enabled = !jammed;
            hazardLamp.color = jammed ? safe : alarm;
            socketLamp.color = core.State == EnergyCoreSocket.ChargeState.Installed ? safe : alarm;
            if (!spawner.Recovering)
                FollowEye();
        }

        public void ResetOpening()
        {
            clock = 0;
            inspected = null;
            openingAudio.Stop();
            openingAudio.Play();
            spawner.ResetCycle();
            door.ResetDoor();
            core.ResetCharge();
            terminal.ResetReveal();
            gate.enabled = true;
            jaws.localPosition = jawRest;
            hazardLamp.color = alarm;
            socketLamp.color = alarm;
            FollowEye();
        }

        private void Interact()
        {
            if (Inspecting)
            {
                inspected = null;
                return;
            }

            var eye = spawner.Clone.Eye;
            if (!Physics.Raycast(eye.position, eye.forward, out var hit, interactionRange,
                Physics.DefaultRaycastLayers, QueryTriggerInteraction.Collide))
                return;
            if (!hit.collider.TryGetComponent<OpeningInteractable>(out var target))
                return;

            switch (target.Kind)
            {
                case OpeningInteractable.Action.Inspect:
                    inspected = target.transform;
                    break;
                case OpeningInteractable.Action.TakeCore:
                    core.Take();
                    break;
                case OpeningInteractable.Action.InstallCore:
                    if (core.Install())
                        openingAudio.PlayOneShot(doorRelease);
                    break;
                case OpeningInteractable.Action.ReadArchive:
                    terminal.Replay();
                    openingAudio.PlayOneShot(archiveTone);
                    break;
            }
        }

        private void FollowEye()
        {
            var eye = spawner.Clone.Eye;
            view.transform.SetPositionAndRotation(eye.position,
                Inspecting ? Quaternion.LookRotation(inspected.position - eye.position, Vector3.up) : eye.rotation);
            view.fieldOfView = Inspecting ? 43f : defaultFov;
        }
    }
}
