using System;
using UnityEngine;

namespace Discarded.Narrative
{
    public sealed class SurveyConsole : MonoBehaviour
    {
        [Serializable]
        public class Site
        {
            public string name, terrain, spectrum, biology, cache;
            public Vector3 positionKm, velocityKmS;
            public Texture2D photo;
            public Vector4 crop;
            public float tilt;
            public int propellant, power, water, alloy;
            public float radiusKm;
        }

        public Site[] sites;
        public Transform lens, panel;
        public Renderer panorama;
        public TextMesh[] fields;
        public Transform[] dots;
        public Transform course, cursor, progress;
        public AudioSource sound;
        public AudioClip ping, engine, latch;
        public int tank = 620, battery = 80, deepCost = 6, probeCost = 9;
        public float scanSeconds = 2, flightSeconds = 6, dryMass = 1400, exhaustKmS = 21;
        public int home;
        public bool Open => panel.gameObject.activeSelf;
        public int Here { get; private set; }
        public int Target { get; private set; }
        public int Fuel { get; private set; }
        public int Power { get; private set; }
        public int Water { get; private set; }
        public int Alloy { get; private set; }
        public bool Coasting { get; private set; }
        public bool Busy => remaining > 0;
        public bool Travelling { get; private set; }
        public bool Complete => Here == home && Array.TrueForAll(recovered, value => value);
        public int Level => levels[Target];
        public float Distance => Vector3.Distance(sites[Here].positionKm, sites[Target].positionKm);
        // A game drive budget, not a trajectory solver. Positions and velocities are in Jupiter's frame.
        public float DeltaV => (Distance / 650000f + .14f * (sites[Here].velocityKmS - sites[Target].velocityKmS).magnitude) * (Coasting ? .68f : 1f);
        public int Cost => Mathf.CeilToInt((dryMass + Fuel + Water + Alloy) * (1 - Mathf.Exp(-DeltaV / exhaustKmS)));
        public int HotelCost => Coasting ? 18 : 4;
        private int[] levels;
        private bool[] recovered;
        private float remaining, duration, clock;
        private int previousMask;
        private Material sky;
        private string note;
        public enum Key { Next, Previous, Scan, Route, Fly, Reset }

        private void Awake()
        {
            sky = panorama.material;
            levels = new int[sites.Length];
            recovered = new bool[sites.Length];
        }

        private void OnDestroy() { if (sky) Destroy(sky); }

        public void ResetSurvey()
        {
            Here = Target = home;
            Fuel = tank;
            Power = battery;
            Water = Alloy = 0;
            Coasting = Travelling = false;
            remaining = 0;
            clock = 0;
            Array.Clear(levels, 0, levels.Length);
            Array.Clear(recovered, 0, recovered.Length);
            levels[home] = 2;
            recovered[home] = true;
            note = "SELECT A MOON";
            SetImage(home);
            Refresh();
        }

        public void Toggle(Camera view)
        {
            if (Open)
            {
                if (Busy) return;
                panel.gameObject.SetActive(false);
                view.cullingMask = previousMask;
                SetImage(Here);
                return;
            }
            previousMask = view.cullingMask;
            view.cullingMask = 1 << panel.gameObject.layer;
            panel.gameObject.SetActive(true);
            if (Target == Here && Here == home) Select(1);
            SetImage(Target);
            Refresh();
        }

        public void Frame(Camera view)
        {
            view.transform.SetPositionAndRotation(lens.position,lens.rotation);
            view.fieldOfView = 2 * Mathf.Rad2Deg * Mathf.Atan(.5f * Mathf.Max(1,1.76f / view.aspect));
        }

        private void SetImage(int index)
        {
            Site site = sites[index];
            sky.SetTexture("_Moon",site.photo);
            sky.SetVector("_Crop",site.crop);
            sky.SetFloat("_Tilt",site.tilt);
            sky.SetFloat("_Transit",0);
            sky.SetFloat("_Scan",-1);
        }

        private void Select(int direction)
        {
            Target = (Target + direction + sites.Length) % sites.Length;
            SetImage(Target);
            note = Level == 0 ? "PASSIVE  /  SPECTRUM PENDING" : "TRACK REACQUIRED";
        }

        public void Command(Key key)
        {
            if (!Open || Busy) return;
            if (key == Key.Reset)
            {
                ResetSurvey();
                Select(1);
            }
            else if (key == Key.Next || key == Key.Previous) Select(key == Key.Next ? 1 : -1);
            else if (key == Key.Route) Coasting = !Coasting;
            else if (key == Key.Scan)
            {
                int demand = Level == 0 ? deepCost : probeCost;
                if (Level >= 2) note = "PROBE DATA CACHED";
                else if (Power < demand) note = "LOW POWER  /  R RESET SIM";
                else
                {
                    Power -= demand;
                    remaining = duration = scanSeconds;
                    sound.PlayOneShot(ping,.52f);
                }
            }
            else if (key == Key.Fly)
            {
                if (Here == Target) note = "ALREADY IN ORBIT";
                else if (Level < 1) note = "SCAN BEFORE DEPARTURE";
                else if (Cost > Fuel) note = "LOW FUEL  /  TAB ROUTE OR R RESET";
                else if (Power < HotelCost) note = "LOW POWER  /  R RESET SIM";
                else
                {
                    Fuel -= Cost;
                    Power -= HotelCost;
                    Travelling = true;
                    remaining = duration = flightSeconds * (Coasting ? 1.45f : 1f);
                    SetImage(Here);
                    sound.PlayOneShot(engine,.9f);
                }
            }
            if (!Busy) sound.PlayOneShot(latch,.33f);
            Refresh();
        }

        public void Advance(float seconds)
        {
            clock += seconds;
            sky.SetFloat("_Clock",clock);
            if (!Busy) return;
            float before = remaining;
            remaining = Mathf.Max(0, remaining - seconds);
            float t = 1 - remaining / duration;
            if (Travelling)
            {
                if (before > duration * .5f && remaining <= duration * .5f) SetImage(Target);
                sky.SetFloat("_Transit",Mathf.SmoothStep(0,1,t));
            }
            else sky.SetFloat("_Scan",t);
            if (!Busy)
            {
                if (Travelling)
                {
                    Here = Target;
                    Travelling = false;
                    note = Level < 2 ? "E   /   PROBE TO RECOVER CACHE" : "ORBIT LOCKED  /  A D  NEXT TARGET";
                    if (Here == home)
                    {
                        Fuel = tank;
                        Power = battery;
                        note = Complete ? "SURVEY COMPLETE  /  DOCKED" : "DOCKED  /  TANKS REPLENISHED";
                    }
                }
                else
                {
                    levels[Target]++;
                    note = Level == 1 ? "E   /   PROBE TO UNLOCK CARGO" : "CARGO READY  /  FLY TO COLLECT";
                }
                if (Here == Target && Level == 2 && !recovered[Here])
                {
                    Site s = sites[Here];
                    Fuel = Mathf.Min(tank,Fuel+s.propellant);
                    Power = Mathf.Min(battery,Power+s.power);
                    Water += s.water;
                    Alloy += s.alloy;
                    recovered[Here] = true;
                    note = "RECOVERED  /  " + s.cache;
                }
                SetImage(Target);
                sound.PlayOneShot(ping,.45f);
            }
            Refresh();
        }

        private void Refresh()
        {
            Site site = sites[Target];
            bool local = Here == Target;
            fields[0].text = "ORBIT   /   " + sites[Here].name;
            fields[1].text = $"FUEL   {Fuel} kg      POWER   {Power} kWh      H2O   {Water} L      ALLOY   {Alloy} kg";
            fields[2].text = site.name;
            fields[3].text = string.Format(System.Globalization.CultureInfo.InvariantCulture,
                "{0:N0} km    /    RADIUS  {1:N0} km",Distance,site.radiusKm);
            fields[4].text = site.terrain;
            fields[5].text = Level > 0 ? site.spectrum : "Unresolved spectrum";
            fields[6].text = Level > 1 ? site.biology : "Bio   /   Probe required";
            fields[7].text = recovered[Target] ? (Target == home ? "DEPOT   /   REFILL" : "CACHE COLLECTED") :
                Level > 0 ? "CACHE   /   " + site.cache : "CACHE   /   UNKNOWN";
            fields[8].text = Travelling ? "TRANSFER IN PROGRESS" : local ? "IN ORBIT" :
                (Coasting ? "COAST" : "DIRECT") + $"    /    {DeltaV:0.00} km/s";
            fields[9].text = Travelling || local ? "" : $"{Cost} kg    +    {HotelCost} kWh";
            fields[10].text = Busy ? (Travelling ? "TRANSFER" : Level==0 ? "DEEP SCAN" : "PROBE") +
                $"    {100*(1-remaining/duration):0}%" : note;
            fields[11].text = Busy ? "AUTOPILOT   /   CONTROLS LOCKED" :
                "[A D]  TARGET      " + (Level==0 ? $"[E]  SCAN  {deepCost} kWh" : Level==1 ? $"[E]  PROBE  {probeCost} kWh" : "PROBED") +
                (local ? "" : "      [TAB]  ROUTE      [ENTER]  FLY") + "      [R]  RESET SIM      [ESC]  BACK";
            int collected = -1;
            foreach (bool done in recovered) if (done) collected++;
            fields[13].text = Complete ? "SURVEY COMPLETE" : collected == sites.Length-1 ? "RETURN TO CALLISTO" :
                $"RECOVER CACHES   /   {collected} OF {sites.Length-1}";
            fields[12].text = local ? "LOCAL VIEW" : Travelling ? "FLIGHT CAMERA" : "REMOTE VIEW";
            for (int i=0;i<dots.Length;i++)
                dots[i].localScale = Vector3.one * (i==Target ? .015f : i==Here ? .012f : .008f);
            Vector3 a=dots[Here].localPosition,b=dots[Target].localPosition;
            course.localPosition = (a+b)*.5f + Vector3.forward*.001f;
            course.localRotation = Quaternion.Euler(0,0,Mathf.Atan2(b.y-a.y,b.x-a.x)*Mathf.Rad2Deg);
            course.localScale = new Vector3(Vector3.Distance(a,b),.002f,1);
            cursor.localPosition = Vector3.Lerp(a,b,Travelling ? 1-remaining/duration : 0) - Vector3.forward*.001f;
            float width = Busy ? .453f*(1-remaining/duration) : .453f;
            progress.localScale = new Vector3(width,.004f,1);
            progress.localPosition = new Vector3(-.785f+width*.5f,progress.localPosition.y,progress.localPosition.z);
        }
    }
}
