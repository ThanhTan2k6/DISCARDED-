using UnityEngine;

namespace Discarded.Narrative
{
    public sealed class ShipRecord : MonoBehaviour
    {
        public GameObject diagram;
        public string department;
        public string title;
        [TextArea(5, 15)] public string body;
        public string signature;
    }
}
