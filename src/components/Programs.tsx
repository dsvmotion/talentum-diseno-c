import { useEffect, useRef, useState } from "react";
import { programs } from "@/data/content";
import { CtaLink } from "@/components/Chrome";
import { Reveal } from "@/components/bits";
import { useReducedMotion } from "@/lib/hooks";

function Facts({ items }: { items: string[] }) {
  return (
    <ul className="facts">
      {items.map((f) => (
        <li key={f}>{f}</li>
      ))}
    </ul>
  );
}

/** Desktop: a list that answers to the pointer. Phone: a rail whose cards scale toward the centre. */
export function Programs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const rail = useRef<HTMLUListElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = rail.current;
    if (!el || reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      for (const li of Array.from(el.children) as HTMLElement[]) {
        const c = li.offsetLeft + li.offsetWidth / 2;
        const d = Math.min(1, Math.abs(c - mid) / (el.clientWidth * 0.7));
        li.style.setProperty("--k", String(1 - d));
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const move = (to: number) => {
    const n = (to + programs.length) % programs.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  const p = programs[active];
  return (
    <section id="programas" className="programs" aria-labelledby="programs-title">
      <div className="container programs__grid">
        <Reveal className="programs__head">
          <h2 id="programs-title">Propuestas a medida de cada situación</h2>
          <CtaLink to="/programas">Ver todos los programas</CtaLink>
        </Reveal>

        <div className="programs__desk">
          <div className="programs__list" role="tablist" aria-orientation="vertical" aria-label="Programas">
            {programs.map((q, i) => (
              <button
                key={q.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${q.slug}`}
                aria-selected={i === active}
                aria-controls="program-panel"
                tabIndex={i === active ? 0 : -1}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    move(i + 1);
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    move(i - 1);
                  }
                }}
              >
                <span className="num programs__i">{String(i + 1).padStart(2, "0")}</span>
                <span>{q.title}</span>
              </button>
            ))}
          </div>
          <div className="programs__panel" id="program-panel" role="tabpanel" aria-labelledby={`tab-${p.slug}`} key={p.slug}>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <Facts items={p.facts} />
          </div>
        </div>

        <ul className="programs__rail" ref={rail} aria-label="Programas, desliza para ver más">
          {programs.map((q, i) => (
            <li key={q.slug}>
              <article className="pcard">
                <p className="num pcard__i">{String(i + 1).padStart(2, "0")}</p>
                <h3>{q.title}</h3>
                <p>{q.body}</p>
                <Facts items={q.facts} />
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
