using UnityEngine;

namespace Discarded.Interaction
{
    public sealed class OpeningInteractable : MonoBehaviour
    {
        public enum Action { Inspect, TakeCore, InstallCore, ReadArchive, ReadFile, Isolate, Survey }

        [SerializeField] private Action action;

        public Action Kind => action;
    }
}
