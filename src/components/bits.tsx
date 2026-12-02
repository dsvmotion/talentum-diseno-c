import { useEffect, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { useInView, useReducedMotion } from "@/lib/hooks";

/** One reveal, once. Visible with scripting off (the hidden state only exists under .js). */
export function Reveal({
  as: Tag = "div",
  i = 0,
  className,
  children,
}: {
  as?: ElementType;
  i?: number;
  className?: string;
  children: ReactNode;
}) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} data-reveal className={`${className ?? ""}${seen ? " is-in" : ""}`} style={{ "--i": i } as CSSProperties}>
      {children}
    </Tag>
  );
}

export function CountUp({ to, prefix = "" }: { to: number; prefix?: string }) {
  const reduced = useReducedMotion();
  const [ref, seen] = useInView<HTMLSpanElement>("0px 0px -20% 0px");
  const [v, setV] = useState(reduced ? to : 0);
  useEffect(() => {
    if (reduced) {
      setV(to);
      return;
    }
    if (!seen) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      setV(Math.round(to * e));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced, to]);
  const shown = seen || reduced ? v : to;
  return (
    <span ref={ref} className="num">
      {prefix}
      {new Intl.NumberFormat("es-ES", { useGrouping: "always" } as Intl.NumberFormatOptions).format(shown)}
    </span>
  );
}

export function Diamond({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
      <path d="M14 2.6 25.4 14 14 25.4 2.6 14Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

/** A large hairline diamond, the shape of Talentum's mark, drawn once in the accent. */
export function HairDiamond({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true" focusable="false">
      <path d="M50 1.5 98.5 50 50 98.5 1.5 50Z" pathLength={1} stroke="currentColor" strokeWidth={1} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
