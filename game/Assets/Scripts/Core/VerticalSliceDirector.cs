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
        [SerializeField] private GameObject liveBus;
        [SerializeField] private TextMesh bayDisplay;
        [SerializeField] private TextMesh faultDisplay;
        [SerializeField] private TextMesh socketDisplay;
        [SerializeField] private TextMesh archiveDisplay;
        [SerializeField] private Light pickupLight;
        [SerializeField] private AudioClip cellClick;
        [SerializeField] private AudioClip bootStep;
        [SerializeField, Min(.1f)] private float stride = 1.65f;
        [SerializeField] private Collider gate;
        [SerializeField] private Camera view;
        [SerializeField] private Light hazardLamp;
        [SerializeField] private Light socketLamp;
        [SerializeField] private AudioSource openingAudio;
        [SerializeField] private AudioClip arcTrip;
        [SerializeField] private AudioClip doorRelease;
        [SerializeField] private AudioClip archiveTone;
        [SerializeField, Min(.1f)] private float interactionRange = 2.2f;
        [SerializeField, Min(.1f)] private float mouseSensitivity = 2.1f;
        [SerializeField] private Color alarm = new Color(1f, .28f, .07f);
        [SerializeField] private Color safe = new Color(.12f, .85f, .76f);

        [SerializeField] private Transform[] signs;
        private Renderer[] lettering;
        [SerializeField] private PixelDisplay[] displays = new PixelDisplay[0];
        public SurveyConsole survey;
        private float walked;
        private float denied;
        private float defaultFov;
        private float clock;
        [SerializeField] private DeckReader reader;
        [SerializeField] private SupplyInterlock interlock;
        [SerializeField] private BlastDoor canopy;
        [SerializeField] private TextMesh wakeDisplay;
        [SerializeField, Min(0)] private float wakeDelay = 1.25f;
        private float wakeTime;
        private Transform inspected;

        public bool ManualInput { get; set; }
        public bool Inspecting => inspected != null || reader.IsOpen;
        public CloneSpawner Spawner => spawner;
        public BlastDoor Door => door;
        public EnergyCoreSocket Core => core;
        public HologramTerminal Terminal => terminal;

        private void Awake()
        {
            lettering = System.Array.ConvertAll(signs, sign => sign.GetComponent<Renderer>());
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
            if (survey && survey.Open)
            {
                if (Input.GetKeyDown(KeyCode.Escape) || Input.GetKeyDown(KeyCode.N)) survey.Toggle(view);
                else if (Input.GetKeyDown(KeyCode.A) || Input.GetKeyDown(KeyCode.LeftArrow)) survey.Command(SurveyConsole.Key.Previous);
                else if (Input.GetKeyDown(KeyCode.D) || Input.GetKeyDown(KeyCode.RightArrow)) survey.Command(SurveyConsole.Key.Next);
                else if (Input.GetKeyDown(KeyCode.Tab)) survey.Command(SurveyConsole.Key.Route);
                else if (Input.GetKeyDown(KeyCode.R)) survey.Command(SurveyConsole.Key.Reset);
                else if (Input.GetKeyDown(KeyCode.Return) || Input.GetKeyDown(KeyCode.KeypadEnter)) survey.Command(SurveyConsole.Key.Fly);
                Step(Time.deltaTime,Vector2.zero,Vector2.zero,false,survey.Open && Input.GetKeyDown(KeyCode.E));
                return;
            }
            if (survey && Input.GetKeyDown(KeyCode.N) && !Inspecting && !spawner.Recovering && Cursor.lockState == CursorLockMode.Locked)
            {
                survey.Toggle(view);
                survey.Frame(view);
                return;
            }
            if (Input.GetKeyDown(KeyCode.R))
                ResetOpening();

            if (Input.GetKeyDown(KeyCode.Escape))
            {
                if (Inspecting)
                    CloseInspection();
                else
                    Cursor.lockState = CursorLockMode.None;
            }
            if (Input.GetKeyDown(KeyCode.Q) && (terminal.Revealed || Cursor.lockState != CursorLockMode.Locked))
                Application.Quit();

            bool clicked = Input.GetMouseButtonDown(0);
            if (clicked && Cursor.lockState != CursorLockMode.Locked)
                Cursor.lockState = CursorLockMode.Locked;

            bool locked = Cursor.lockState == CursorLockMode.Locked;
            var move = locked ? Vector2.ClampMagnitude(new Vector2(Input.GetAxisRaw("Horizontal"), Input.GetAxisRaw("Vertical")), 1f) : Vector2.zero;
            var look = locked
                ? new Vector2(Input.GetAxisRaw("Mouse X"), -Input.GetAxisRaw("Mouse Y")) * mouseSensitivity
                : Vector2.zero;
            if (Input.GetKey(KeyCode.LeftShift))
                move *= 1.5f;
            Step(Time.deltaTime, move, look, locked && Input.GetKeyDown(KeyCode.Space), locked && Input.GetKeyDown(KeyCode.E));
        }

        public void Step(float seconds, Vector2 move, Vector2 look, bool jump, bool use)
        {
            if (survey)
            {
                if (survey.Open && use) survey.Command(SurveyConsole.Key.Scan);
                survey.Advance(seconds);
                if (survey.Open)
                {
                    survey.Frame(view);
                    return;
                }
            }
            clock += seconds;
            bool recovering = spawner.Recovering;
            spawner.Advance(seconds);
            if (recovering && !spawner.Recovering)
                Wake();
            if (!spawner.Recovering)
            {
                wakeTime += seconds;
                if (!canopy.HasPower && wakeTime >= wakeDelay)
                {
                    canopy.PowerOn();
                    openingAudio.PlayOneShot(doorRelease, .59f);
                }
                canopy.Advance(seconds);
            }
            door.Advance(seconds);
            interlock.Advance(seconds);
            terminal.Advance(seconds);

            if (!spawner.Recovering)
            {
                if (!Inspecting)
                {
                    spawner.Clone.Look(look);
                    MoveClone(move, jump, seconds);
                    if (spawner.Sacrifices == 0 && hazard.bounds.Contains(spawner.Clone.Eye.position))
                    {
                        FollowEye();
                        if (spawner.Sacrifice())
                            openingAudio.PlayOneShot(arcTrip);
                    }
                }

                if (use && !spawner.Recovering)
                    Interact();
            }

            foreach (var display in displays)
                display.Advance(seconds, terminal.SignalLost);
            denied = Mathf.Max(0, denied - seconds);
            RefreshDeck();
            if (!spawner.Recovering)
                FollowEye();
        }

        public void ResetOpening()
        {
            if (survey)
            {
                survey.ResetSurvey();
                if (survey.Open) survey.Toggle(view);
            }
            clock = 0;
            CloseInspection();
            interlock.ResetPanel();
            openingAudio.Stop();
            openingAudio.Play();
            spawner.ResetCycle();
            Wake();
            door.ResetDoor();
            core.ResetCharge();
            terminal.ResetReveal();
            walked = 0;
            denied = 0;
            RefreshDeck();
            FollowEye();
        }

        private void Wake()
        {
            canopy.ResetDoor();
            wakeTime = 0;
            wakeDisplay.text = spawner.Sacrifices == 0
                ? "VANGUARD-07    /    409\nEARLY RELEASE\nREPORT TO MEDICAL\nN   /   FLIGHT SIM"
                : "VANGUARD-07    /    410\n409   /   SIGNAL LOST\nRECOVER 409'S SUIT CELL";
        }

        private void MoveClone(Vector2 move, bool jump, float seconds)
        {
            var player = spawner.Clone;
            var start = player.transform.position;
            bool grounded = player.Grounded;
            player.Move(move, jump, seconds);
            if (!player.Grounded)
                return;
            walked += Vector3.Distance(start, player.transform.position);
            if (!grounded || walked >= stride)
            {
                openingAudio.PlayOneShot(bootStep, grounded ? .44f : .85f);
                walked = 0;
            }
        }

        private void RefreshDeck()
        {
            bool tripped = spawner.Sacrifices > 0;
            bool installed = core.State == EnergyCoreSocket.ChargeState.Installed;
            bool onBody = tripped && core.State == EnergyCoreSocket.ChargeState.OnBody;
            if (liveBus.activeSelf == tripped)
                liveBus.SetActive(!tripped);
            if (!tripped)
                liveBus.transform.localPosition = Vector3.up * (.042f * Mathf.Sin(clock * 61f));
            gate.enabled = !tripped;
            hazardLamp.color = tripped ? safe : alarm;
            hazardLamp.intensity = tripped ? 3f : 4f + Mathf.Sin(clock * 24f);
            pickupLight.enabled = onBody;
            socketLamp.color = installed ? safe : alarm;
            bayDisplay.text = tripped
                ? "CLONE 410   /   RECOVERY\n409   -   SIGNAL LOST\nCHECK SUIT 409    >"
                : "VANGUARD-07   /   CLONE 409\nBRIDGE OFFLINE\nOBSERVATION    >";
            faultDisplay.text = tripped ? "BUS 07   /   ISOLATED" : "DANGER   /   LIVE BUS";
            socketDisplay.text = installed ? "ONLINE" : denied > 0 ? "NO CELL" : "E   /   AUX";
            archiveDisplay.text = terminal.Display;
        }

        private void CloseInspection()
        {
            inspected = null;
            reader.Close();
        }

        private void Interact()
        {
            if (Inspecting)
            {
                CloseInspection();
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
                case OpeningInteractable.Action.Survey:
                    survey.Toggle(view);
                    break;
                case OpeningInteractable.Action.ReadFile:
                    reader.Open(target.GetComponent<ShipRecord>());
                    openingAudio.PlayOneShot(cellClick, .35f);
                    break;
                case OpeningInteractable.Action.Isolate:
                    if (interlock.Select(target))
                        openingAudio.PlayOneShot(doorRelease);
                    else
                        openingAudio.PlayOneShot(cellClick, .5f);
                    break;
                case OpeningInteractable.Action.Inspect:
                    inspected = target.transform;
                    break;
                case OpeningInteractable.Action.TakeCore:
                    if (core.Take())
                        openingAudio.PlayOneShot(cellClick);
                    break;
                case OpeningInteractable.Action.InstallCore:
                    if (core.State == EnergyCoreSocket.ChargeState.OnBody)
                        denied = 1.5f;
                    if (core.Install())
                        openingAudio.PlayOneShot(doorRelease);
                    break;
                case OpeningInteractable.Action.ReadArchive:
                    if (!door.IsOpen)
                        return;
                    terminal.Replay();
                    openingAudio.PlayOneShot(archiveTone);
                    break;
            }
        }

        private void FollowEye()
        {
            var eye = spawner.Clone.Eye;
            if (survey && survey.Open)
            {
                survey.Frame(view);
                return;
            }
            if (reader.IsOpen)
            {
                reader.Frame(view);
                return;
            }
            view.transform.SetPositionAndRotation(eye.position,
                Inspecting ? Quaternion.LookRotation(inspected.position - eye.position, Vector3.up) : eye.rotation);
            view.fieldOfView = Inspecting ? 43f : defaultFov;
            // Legacy TextMesh renders over opaque walls by default.
            for (int i = 0; i < signs.Length; i++)
            {
                var sign = signs[i];
                if (!sign.gameObject.activeInHierarchy)
                    continue;
                var delta = sign.position - eye.position;
                lettering[i].enabled = Vector3.Dot(sign.forward, delta) > 0 &&
                    !Physics.Linecast(eye.position, sign.position, Physics.DefaultRaycastLayers,
                        QueryTriggerInteraction.Ignore);
            }
        }
    }
}
