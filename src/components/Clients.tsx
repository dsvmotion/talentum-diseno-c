import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { clients } from "@/data/content";
import { useReducedMotion } from "@/lib/hooks";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const rowA = clients.slice(0, 15);
const rowB = clients.slice(15);

export function Clients() {
  const root = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const rows = gsap.utils.toArray<HTMLElement>(".clients__row");
      rows.forEach((row, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          row,
          { xPercent: dir < 0 ? 0 : -28 },
          {
            xPercent: dir < 0 ? -28 : 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section id="clientes" className="clients" ref={root} data-drift={!reduced} aria-labelledby="clients-title">
      <div className="container clients__head">
        <h2 id="clients-title">Hemos trabajado en</h2>
        <p className="clients__note">Lista tal como la publica talentum.es.</p>
      </div>
      <div className="clients__rows">
        {[rowA, rowB].map((row, r) => (
          <ul key={r} className="clients__row">
            {row.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
