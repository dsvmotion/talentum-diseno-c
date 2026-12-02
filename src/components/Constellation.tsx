import { useEffect, useRef, type MutableRefObject } from "react";
import { createConstellation, type Engine, type Layout } from "@/lib/constellation";
import { useIsPhone, useReducedMotion } from "@/lib/hooks";

type Kind = "story" | "head";

const layouts: Record<Kind, { phone: (w: number, h: number) => Layout; desk: (w: number, h: number) => Layout }> = {
  story: {
    phone: (w, h) => ({ cx: 0.5, cy: 0.5, r: Math.min(w * 0.36, h * 0.38) }),
    desk: (w, h) => ({ cx: 0.7, cy: 0.54, r: Math.min(w * 0.2, h * 0.34) }),
  },
  head: {
    phone: (w, h) => ({ cx: 0.7, cy: 0.36, r: Math.min(w * 0.3, h * 0.32) }),
    desk: (w, h) => ({ cx: 0.78, cy: 0.5, r: Math.min(w * 0.18, h * 0.42) }),
  },
};

export function Constellation({
  kind,
  label,
  engineRef,
  intro = false,
}: {
  kind: Kind;
  label: string;
  engineRef?: MutableRefObject<Engine | null>;
  intro?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();
  const phone = useIsPhone();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const l = layouts[kind];
    const engine = createConstellation(el, {
      reduced,
      drift: kind !== "story",
      intro,
      layout: phone ? l.phone : l.desk,
    });
    if (engineRef) engineRef.current = engine;
    const io = new IntersectionObserver((es) => engine.setVisible(es.some((e) => e.isIntersecting)), { rootMargin: "80px" });
    io.observe(el);
    return () => {
      io.disconnect();
      engine.destroy();
      if (engineRef) engineRef.current = null;
    };
  }, [kind, reduced, phone, intro, engineRef]);

  return <canvas ref={ref} className="constellation" data-kind={kind} role="img" aria-label={label} />;
}
