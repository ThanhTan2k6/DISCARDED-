using UnityEngine;

namespace Discarded.Interaction
{
    public sealed class SupplyInterlock : MonoBehaviour
    {
        public OpeningInteractable returnLine;
        public TextMesh status;
        public Light indicator;
        public BlastDoor hatch;
        private float feedback;
        private Color alarm;

        private void Awake()
        {
            alarm = indicator.color;
        }

        public void ResetPanel()
        {
            hatch.ResetDoor();
            indicator.color = alarm;
            feedback = 0;
            status.text = "LEAK   /   ISOLATE RETURN";
        }

        public bool Select(OpeningInteractable line)
        {
            if (hatch.HasPower) return false;
            if (line != returnLine)
            {
                feedback = 2.5f;
                status.text = "WRONG LINE   /   CHECK GROW BAY";
                return false;
            }
            feedback = 0;
            hatch.PowerOn();
            indicator.color = new Color(.17f, .96f, .78f);
            status.text = "ISOLATED   /   ACCESS OPEN";
            return true;
        }

        public void Advance(float seconds)
        {
            hatch.Advance(seconds);
            if (feedback <= 0) return;
            feedback -= seconds;
            if (feedback <= 0)
                status.text = "LEAK   /   ISOLATE RETURN";
        }
    }
}
