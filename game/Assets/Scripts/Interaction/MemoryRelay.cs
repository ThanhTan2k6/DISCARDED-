using System;
using UnityEngine;

namespace Discarded.Interaction
{
    // The bars at the beds and the lights on the keys use the same values.
    public sealed class MemoryRelay : MonoBehaviour
    {
        [Serializable]
        public struct Key
        {
            public Collider button;
            public Light lamp;
        }

        public Key[] keys;
        public int[] first, second;
        public TextMesh screen, legend;
        public Light reward;
        public AudioSource speaker;
        public AudioClip tap, reject, chime;
        public Color idle, correct, wrong;
        public int Stage { get; private set; }
        public int Progress { get; private set; }
        public bool Solved => Stage == 2;
        private float remaining;
        private int moving;
        private Vector3[] rest;
        private bool successor;
        private Renderer[] textRenderers;

        private void Awake()
        {
            rest = Array.ConvertAll(keys, k => k.button.transform.localPosition);
            textRenderers = new[] { screen.GetComponent<Renderer>(), legend.GetComponent<Renderer>() };
        }

        public void ResetRelay()
        {
            speaker.Stop();
            Progress = Stage = 0;
            successor = false;
            remaining = 0;
            moving = -1;
            for (int i = 0; i < keys.Length; i++)
                keys[i].button.transform.localPosition = rest[i];
            reward.enabled = false;
            Show();
        }

        private void Show()
        {
            for (int i = 0; i < keys.Length; i++)
            {
                keys[i].lamp.color = Solved ? correct : idle;
                keys[i].lamp.intensity = Solved ? .66f : .22f;
            }
            if (Solved)
            {
                screen.text = "408   /   RECOVERED\nI NEVER PULLED THE LEVER";
                legend.text = "EJECT   /   REMOTE";
            }
            else if (Stage == 1 && !successor)
            {
                screen.text = "409   /   STORED\nAWAIT SECOND HOST";
                legend.text = "DUAL IDENTIFICATION";
            }
            else
            {
                screen.text = Stage == 0 ? "ECHO   /   01\nTRACE   •   MEDICAL" : "ECHO   /   02\nTRACE   •   RECOVERY";
                int count = Stage == 0 ? first.Length : second.Length;
                legend.text = "E   /   " + new string('+',Progress) + new string('-',count-Progress);
            }
        }

        public bool Press(Collider target)
        {
            int index = -1;
            for (int i = 0; i < keys.Length; i++)
                if (keys[i].button == target) { index = i; break; }
            if (index == -1) return false;
            if (Solved || (Stage == 1 && !successor)) return true;
            if (moving >= 0) keys[moving].button.transform.localPosition = rest[moving];
            int[] pattern = Stage == 0 ? first : second;
            bool pass = pattern[Progress] == index + 1;
            bool completed = pass && ++Progress == pattern.Length;
            if (completed) Stage++;
            if (!pass || completed) Progress = 0;
            moving = index;
            remaining = pass ? .22f : .72f;
            Show();
            if (!pass) legend.text = "MISMATCH   /   RETRY";
            keys[index].lamp.color = pass ? correct : wrong;
            keys[index].lamp.intensity = 2;
            reward.enabled = Solved;
            speaker.PlayOneShot(!pass ? reject : completed ? chime : tap, pass ? .68f : .29f);
            return true;
        }

        public void Advance(float dt, bool nextHost, Vector3 eye, bool obscured)
        {
            if (successor != nextHost)
            {
                successor = nextHost;
                Show();
            }
            if (remaining > 0)
            {
                remaining = Mathf.Max(0, remaining - dt);
                keys[moving].button.transform.localPosition = rest[moving] + Vector3.forward * (.025f * Mathf.Min(1,remaining * 8));
                if (remaining <= 0) { moving = -1; Show(); }
            }
            Vector3 ray = screen.transform.position - eye;
            bool visible = !obscured && ray.sqrMagnitude < 75 && Vector3.Dot(screen.transform.forward,ray) > 0 &&
                !Physics.Linecast(eye,screen.transform.position,Physics.DefaultRaycastLayers,QueryTriggerInteraction.Ignore);
            foreach (var text in textRenderers) if (text.enabled != visible) text.enabled = visible;
        }
    }
}

