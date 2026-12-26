using UnityEngine;
using Discarded.Player;
using Discarded.Interaction;

namespace Discarded.Core
{
    public sealed class RecoveryDeck : MonoBehaviour
    {
        public MemoryRelay relay;
        public SuitFall fall;
        public Transform glove, grip, boots, leftLeg, rightLeg;
        public Transform[] vapor;
        public AudioSource failure;
        private Vector3[] plumes;
        private float collapse;
        private Vector3 startFall;
        private Quaternion fallFacing;
        public Transform[] rotors;
        public Light[] faultLights;
        public AudioSource vent, impact;
        public GameObject secondTrace;
        public Transform farBoundary;
        [Min(8)] public float hallwayRange = 18;
        [Min(.01f)] public float reachTime = .48f;
        public Vector3 reachOffset;
        public Vector3 reachAngle;
        public float pulseFrequency = 1.6f;
        private float reach, stride, speed, previousFar;
        private Vector3 home;
        private Quaternion relaxed;
        private DeckOptics optics;
        private bool tripped, powered, alarm;
        private Vector3 previous;
        private float[] intensities;
        private float lever, moment;
        private int turning;
        private Camera eyeCamera;

        public void Bind(VerticalSliceDirector game, Camera view)
        {
            eyeCamera = view;
            previousFar = view.farClipPlane;
            plumes = System.Array.ConvertAll(vapor, t => t.localPosition);
            optics = view.GetComponent<DeckOptics>();
            var eye = game.Spawner.Clone.Eye;
            glove.SetParent(eye,false);
            home = glove.localPosition;
            relaxed = glove.localRotation;
            grip.SetParent(game.Core.CarryPoint,false);
            boots.SetParent(game.Spawner.Clone.transform,false);
            fall.transform.SetParent(game.Spawner.Remains.transform,false);
            intensities = System.Array.ConvertAll(faultLights, l => l.intensity);
        }

        public void ResetDeck(VerticalSliceDirector game)
        {
            reach = stride = speed = lever = moment = collapse = 0;
            failure.Stop();
            turning = -1;
            tripped = powered = alarm = false;
            previous = game.Spawner.Clone.transform.position;
            secondTrace.SetActive(false);
            relay.ResetRelay();
            fall.Settle();
            foreach (var rotor in rotors) rotor.localRotation = Quaternion.identity;
            foreach (var sound in new[]{ vent,impact }) sound.Stop();
            vent.Play();
            for (int i=0; i<faultLights.Length; i++) faultLights[i].intensity = intensities[i];
            if (optics) optics.ResetLens();
        }

        private void StepFoot(Transform leg, float phase)
        {
            Quaternion swing=Quaternion.Euler(phase*speed*13,0,0);
            Vector3 hip=Vector3.up*.89f;
            leg.SetLocalPositionAndRotation(hip-swing*hip + Vector3.up*(speed*Mathf.Max(0,phase)*.045f),swing);
        }

        public void Touch() => reach = reachTime;

        public void Turn(Transform target, bool accepted)
        {
            if (powered) return;
            int nearest = 0;
            for (int i=1;i<rotors.Length;i++)
                if ((target.position-rotors[i].position).sqrMagnitude < (target.position-rotors[nearest].position).sqrMagnitude) nearest=i;
            if (turning >= 0) rotors[turning].localRotation=Quaternion.identity;
            turning = nearest;
            powered = accepted;
            lever = 0;
        }

        public void Advance(VerticalSliceDirector game, float dt, float wake, bool covered)
        {
            var player = game.Spawner.Clone;
            bool dead = game.Spawner.Recovering;
            bool carrying = game.Core.State == EnergyCoreSocket.ChargeState.Carried;
            bool hide = covered || game.Inspecting || dead;
            if (dead && !tripped)
            {
                tripped=true;
                startFall=eyeCamera.transform.position;
                fallFacing=eyeCamera.transform.rotation;
                fall.Release();
                impact.PlayDelayed(.27f);
                if (optics) optics.Trip();
            }
            if (tripped && !dead && !secondTrace.activeSelf) secondTrace.SetActive(true);
            fall.Advance(dt);
            if (dead && !covered)
            {
                collapse = Mathf.Min(1,collapse+dt*1.9f);
                float t = collapse*collapse;
                eyeCamera.transform.SetPositionAndRotation(startFall - Vector3.up*(t*.84f),
                    fallFacing * Quaternion.Euler(t*18,0,t*17));
            }
            relay.Advance(dt,tripped && !dead,player.Eye.position,hide);
            if (turning>=0)
            {
                lever += dt;
                float weight = powered ? Mathf.SmoothStep(0,1,lever*2.3f) : .28f*Mathf.Sin(Mathf.Min(1,lever*2.8f)*Mathf.PI);
                rotors[turning].localRotation = Quaternion.AngleAxis(-90*weight,Vector3.forward);
            }
            float distance = Vector3.Distance(previous,player.transform.position);
            previous = player.transform.position;
            speed = Mathf.MoveTowards(speed,!hide && player.Grounded && distance<1 ? Mathf.Clamp01(distance/Mathf.Max(.001f,dt*4f)):0,dt*5);
            stride += speed * dt*8.1f;
            if (optics) optics.Advance(dt,wake,covered || game.Inspecting,speed);
            float approach = Mathf.InverseLerp(-10,0,player.transform.position.z-farBoundary.position.z);
            eyeCamera.farClipPlane = hide ? previousFar : Mathf.Lerp(hallwayRange,previousFar,approach);
            float bob = speed*Mathf.Sin(stride*2);
            reach = Mathf.Max(0,reach-dt);
            float lift = Mathf.Sin(Mathf.PI*reach/reachTime);
            glove.localPosition = home + reachOffset*lift + new Vector3(.006f*speed*Mathf.Cos(stride),.006f*bob,0);
            glove.localRotation = relaxed * Quaternion.Euler(reachAngle*lift);
            if (glove.gameObject.activeSelf != (!hide && !carrying)) glove.gameObject.SetActive(!hide && !carrying);
            if (grip.gameObject.activeSelf != (!hide && carrying)) grip.gameObject.SetActive(!hide && carrying);
            if (boots.gameObject.activeSelf != !hide) boots.gameObject.SetActive(!hide);
            // Each step pivots about the hip, keeping the nearer boot in view.
            StepFoot(leftLeg,Mathf.Sin(stride));
            StepFoot(rightLeg,-Mathf.Sin(stride));
            if (carrying) game.Core.Swing(.003f*bob, speed*Mathf.Sin(stride)*2);
            moment += dt;
            if (!alarm && !tripped && Vector3.Distance(player.transform.position,impact.transform.position)<6.5f)
            {
                alarm=true;
                moment=0;
                failure.Play();
            }
            for (int i=0; i<vapor.Length; i++)
            {
                float phase=moment*.72f+i*1.37f;
                vapor[i].localPosition=plumes[i]+new Vector3(.17f*Mathf.Sin(phase),.093f*Mathf.Cos(phase),.22f*Mathf.Sin(phase*.8f));
            }
            for (int i=0;i<faultLights.Length;i++)
            {
                float power = tripped ? .6f : .86f+.13f*Mathf.Sin(moment*pulseFrequency+i);
                if (alarm && moment < 1.4f && !tripped) power *= Mathf.Lerp(.08f,1,Mathf.SmoothStep(0,1,moment/1.4f));
                faultLights[i].intensity = intensities[i]*power;
            }
        }
    }
}
