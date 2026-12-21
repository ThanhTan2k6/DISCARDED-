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
        [SerializeField] private Transform hazardStart;
        [SerializeField] private Transform hazardFocus;
        [SerializeField] private Transform jaws;
        [SerializeField] private Collider gate;
        [SerializeField] private Transform cluePoint;
        [SerializeField] private Transform terminalPoint;
        [SerializeField] private Transform cameraMinimum;
        [SerializeField] private Transform cameraMaximum;
        [SerializeField] private Camera view;
        [SerializeField] private Light hazardLamp;
        [SerializeField] private Light socketLamp;
        [SerializeField] private AudioSource openingAudio;
        [SerializeField] private AudioClip pressImpact;
        [SerializeField] private AudioClip doorRelease;
        [SerializeField] private AudioClip archiveTone;
        [SerializeField] private Color alarm = new Color(1f, .28f, .07f);
        [SerializeField] private Color safe = new Color(.12f, .85f, .76f);

        private Vector3 jawRest;
        private Vector3 cameraOffset;
        private float initialLens;
        private float clock;

        public bool ManualInput { get; set; }
        public bool Inspecting { get; private set; }
        public CloneSpawner Spawner => spawner;
        public BlastDoor Door => door;
        public EnergyCoreSocket Core => core;
        public HologramTerminal Terminal => terminal;

        private void Awake()
        {
            jawRest = jaws.localPosition;
            cameraOffset = view.transform.position - spawner.Clone.transform.position;
            initialLens = view.orthographicSize;
        }

        private void Start()
        {
            ResetOpening();
        }

        private void Update()
        {
            if (ManualInput)
                return;
            if (Input.GetKeyDown(KeyCode.R))
            {
                ResetOpening();
                return;
            }
            float left = Input.GetKey(KeyCode.A) || Input.GetKey(KeyCode.LeftArrow) ? 1f : 0f;
            float right = Input.GetKey(KeyCode.D) || Input.GetKey(KeyCode.RightArrow) ? 1f : 0f;
            bool use = Input.GetKeyDown(KeyCode.E) || (Inspecting && Input.GetKeyDown(KeyCode.Escape));
            Step(Time.deltaTime, right - left, Input.GetKeyDown(KeyCode.Space), use);
        }

        public void Step(float seconds, float horizontal, bool jump, bool use)
        {
            clock += seconds;
            spawner.Advance(seconds);
            door.Advance(seconds);
            terminal.Advance(seconds);

            if (!spawner.Recovering)
            {
                if (!Inspecting)
                {
                    spawner.Clone.Move(horizontal, jump, seconds);
                    if (spawner.Sacrifices == 0 && spawner.Clone.transform.position.x >= hazardStart.position.x && spawner.Sacrifice())
                        openingAudio.PlayOneShot(pressImpact);
                }

                if (use && !spawner.Recovering)
                    Interact();
            }

            bool jammed = spawner.Sacrifices > 0;
            jaws.localPosition = jawRest + Vector3.down * (jammed ? .80f : Mathf.PingPong(clock * 1.6f, 1.32f));
            gate.enabled = !jammed;
            hazardLamp.color = jammed ? safe : alarm;
            socketLamp.color = core.State == EnergyCoreSocket.ChargeState.Installed ? safe : alarm;
            UpdateCamera(seconds, false);
        }

        public void ResetOpening()
        {
            clock = 0;
            Inspecting = false;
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
            UpdateCamera(0, true);
        }

        private void Interact()
        {
            if (Inspecting)
            {
                Inspecting = false;
                return;
            }

            var actor = spawner.Clone.transform.position;
            if (Near(actor, terminalPoint))
            {
                terminal.Replay();
                openingAudio.PlayOneShot(archiveTone);
            }
            else if (Near(actor, core.InstallPoint))
            {
                if (core.Install())
                    openingAudio.PlayOneShot(doorRelease);
            }
            else if (Near(actor, core.PickupPoint) && core.Take())
                return;
            else if (Near(actor, cluePoint))
                Inspecting = true;
        }

        private static bool Near(Vector3 actor, Transform point)
        {
            return Mathf.Abs(actor.x - point.position.x) <= .94f &&
                   Mathf.Abs(actor.y - point.position.y) <= 1.7f;
        }

        private void UpdateCamera(float seconds, bool snap)
        {
            var focus = Inspecting ? cluePoint : spawner.Recovering ? hazardFocus : spawner.Clone.transform;
            var target = focus.position + cameraOffset;
            target.x = Inspecting ? cluePoint.position.x : Mathf.Clamp(target.x, cameraMinimum.position.x, cameraMaximum.position.x);
            target.y = Inspecting ? cluePoint.position.y + 1.62f : cameraOffset.y;
            float lens = Inspecting ? 1.05f : initialLens;
            float blend = snap ? 1f : 1f - Mathf.Exp(-6f * seconds);
            view.transform.position = Vector3.Lerp(view.transform.position, target, blend);
            view.orthographicSize = Mathf.Lerp(view.orthographicSize, lens, blend);
        }
    }
}
