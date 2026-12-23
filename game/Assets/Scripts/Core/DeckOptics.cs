using UnityEngine;

[RequireComponent(typeof(Camera))]
public sealed class DeckOptics : MonoBehaviour
{
    public Shader grade;
    private Material material;

    private void OnEnable()
    {
        GetComponent<Camera>().depthTextureMode |= DepthTextureMode.Depth;
    }

    private void OnRenderImage(RenderTexture source, RenderTexture destination)
    {
        if (!grade || !grade.isSupported)
        {
            Graphics.Blit(source, destination);
            return;
        }
        if (!material)
            material = new Material(grade) { hideFlags = HideFlags.HideAndDontSave };
        Graphics.Blit(source, destination, material);
    }

    private void OnDisable()
    {
        if (material)
            Destroy(material);
    }
}
