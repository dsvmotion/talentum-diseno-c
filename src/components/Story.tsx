import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Constellation } from "@/components/Constellation";
import type { Engine } from "@/lib/constellation";
import { steps } from "@/data/content";
import { useReducedMotion } from "@/lib/hooks";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** The one pinned chapter: scroll drives the constellation through four formations. */
export function Story() {
  const track = useRef<HTMLElement | null>(null);
  const engine = useRef<Engine | null>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const st = ScrollTrigger.create({
        trigger: track.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const p = self.progress * 3;
          const seg = Math.min(2, Math.floor(p));
          const f = p - seg;
          // each formation holds a little before and after its step
          const eased = seg + smooth(clamp((f - 0.2) / 0.6));
          engine.current?.setProgress(eased);
          const s = Math.min(3, Math.round(eased));
          setStep((prev) => (prev === s ? prev : s));
        },
      });
      trigger.current = st;
      return () => {
        st.kill();
        trigger.current = null;
      };
    },
    { scope: track, dependencies: [reduced] },
  );

  const goStep = useCallback(
    (k: number) => {
      const st = trigger.current;
      if (!st) return;
      const y = st.start + (st.end - st.start) * (k / 3);
      window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  return (
    <section id="metodo" className="story" ref={track} aria-labelledby="story-title">
      <div className="story__stage">
        <Constellation
          kind="story"
          tone="paper"
          engineRef={engine}
          label="Maqueta ilustrativa de las cuatro posiciones del método: dispersos, representados fuera, con lo invisible a la vista y en una nueva posición."
        />
        <div className="container story__in">
          <h2 id="story-title" className="story__title">
            El método, en cuatro posiciones
          </h2>
          <div className="story__steps" aria-live="polite">
            {steps.map((s, i) => (
              <div key={s.title} className="story__step" data-pos={i === step ? "on" : i < step ? "before" : "after"} aria-hidden={i !== step}>
                <p className="story__n num">{String(i + 1).padStart(2, "0")}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <ol className="story__nav" aria-label="Pasos del método">
            {steps.map((s, i) => (
              <li key={s.title}>
                <button type="button" aria-current={i === step ? "step" : undefined} aria-label={`Paso ${i + 1}: ${s.title}`} onClick={() => goStep(i)}>
                  <span className="num">{i + 1}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="story__note">Maqueta ilustrativa. No representa a ningún cliente.</p>
        </div>
      </div>
    </section>
  );
}
