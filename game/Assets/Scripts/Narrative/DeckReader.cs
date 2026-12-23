using UnityEngine;

namespace Discarded.Narrative
{
    public sealed class DeckReader : MonoBehaviour
    {
        public GameObject sheet;
        public Transform lens;
        public TextMesh department;
        public TextMesh title;
        public TextMesh body;
        public TextMesh signature;
        public TextMesh[] labels;
        public TextMesh[] deckSigns;
        public float pageHeight = 1.5f;

        private GameObject currentDiagram;

        public bool IsOpen => sheet.activeSelf;

        private void Awake()
        {
            // Use the installed Windows font for consistent screen and folio typography.
            var font = Font.CreateDynamicFontFromOSFont(new[] { "Arial", "Segoe UI" }, 64);
            if (!font) return;
            foreach (var label in labels)
            {
                label.font = font;
                label.GetComponent<Renderer>().sharedMaterial = font.material;
            }
        }

        public void Open(ShipRecord record)
        {
            currentDiagram = record.diagram;
            currentDiagram.SetActive(true);
            department.text = record.department;
            title.text = record.title;
            body.text = record.body;
            signature.text = record.signature;
            foreach (var sign in deckSigns)
                sign.GetComponent<Renderer>().enabled = false;
            sheet.SetActive(true);
        }

        public void Frame(Camera camera)
        {
            camera.transform.SetPositionAndRotation(lens.position, lens.rotation);
            float distance = Vector3.Distance(lens.position, sheet.transform.position);
            float height = pageHeight * Mathf.Max(1f, 1.70f / camera.aspect);
            camera.fieldOfView = 2f * Mathf.Rad2Deg * Mathf.Atan(height * .5f / distance);
        }

        public void Close()
        {
            if (currentDiagram) currentDiagram.SetActive(false);
            currentDiagram = null;
            sheet.SetActive(false);
        }
    }
}
