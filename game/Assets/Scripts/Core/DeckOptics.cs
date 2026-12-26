using UnityEngine;

[RequireComponent(typeof(Camera))]
public sealed class DeckOptics : MonoBehaviour
{
    public Shader grade;
    private Material material;
    private Vector4 lens;
    private float shock;
    private static readonly int Lens = Shader.PropertyToID("_Lens");

    public void ResetLens() { shock = 0; lens = new Vector4(1,0,0,0); }
    public void Trip() { shock = 1; }

    public void Advance(float dt, float wakeTime, bool reading, float run)
    {
        shock = Mathf.Max(0,shock - dt * .92f);
        lens = new Vector4(1 - Mathf.SmoothStep(0,1,wakeTime*.31f),shock,reading ? 1 : 0,run);
    }

    private void OnEnable() => GetComponent<Camera>().depthTextureMode |= DepthTextureMode.Depth;

    private void OnRenderImage(RenderTexture source, RenderTexture destination)
    {
        if (!grade || !grade.isSupported || lens.z>.5f)
        {
            Graphics.Blit(source, destination);
            return;
        }
        if (!material) material = new Material(grade) { hideFlags = HideFlags.HideAndDontSave };
        material.SetVector(Lens,lens);
        Graphics.Blit(source, destination,material);
    }

    private void OnDisable()
    {
        if (material) Destroy(material);
    }
}
