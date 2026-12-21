using UnityEngine;

namespace Discarded.Interaction
{
    public sealed class OpeningInteractable : MonoBehaviour
    {
        public enum Action { Inspect, TakeCore, InstallCore, ReadArchive }

        [SerializeField] private Action action;

        public Action Kind => action;
    }
}
