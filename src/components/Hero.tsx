import { useCallback, useEffect, useRef, useState } from "react";
import { TLink } from "@/components/TLink";
import { HairDiamond } from "@/components/bits";
import { useReducedMotion } from "@/lib/hooks";
import { asset } from "@/lib/asset";

const frames = [
  { src: asset("img/muro-1.jpg"), alt: "Un hombre de camisa azul y pantalón rojo dibuja de pie sobre la pared blanca del estudio, entre dos ventanas." },
  { src: asset("img/muro-2.jpg"), alt: "Dos personas en cuclillas dibujan juntas en la parte baja de la pared blanca del estudio." },
  { src: asset("img/muro-3.jpg"), alt: "Dos personas de pie frente a la pared del estudio, una de ellas dibujando un esquema." },
  { src: asset("img/muro-4.jpg"), alt: "Dos personas conversan junto a la pared del estudio, ya cubierta de esquemas." },
  { src: asset("img/muro-5.jpg"), alt: "La pared del estudio con el esquema terminado y el rombo de Talentum dibujado a mano." },
];

const HOLD = 5600;

/** A calm first screen: the studio wall, five frames of people working at it, one at a time. */
export function Hero() {
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [loaded, setLoaded] = useState(1);
  const [onScreen, setOnScreen] = useState(true);
  const stage = useRef<HTMLDivElement | null>(null);
  const swipe = useRef<{ x: number; id: number } | null>(null);

  const go = useCallback((n: number) => {
    const k = (n + frames.length) % frames.length;
    setIdx(k);
    setLoaded((l) => Math.max(l, Math.min(frames.length, k + 2)));
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => setOnScreen(es.some((e) => e.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    setLoaded((l) => Math.max(l, 2));
  }, []);

  useEffect(() => {
    if (reduced || !onScreen) return;
    const t = window.setTimeout(() => go(idx + 1), HOLD);
    return () => window.clearTimeout(t);
  }, [idx, reduced, onScreen, go]);

  const down = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    swipe.current = { x: e.clientX, id: e.pointerId };
  };
  const up = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 36) go(idx + (dx < 0 ? 1 : -1));
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__top">
          <h1 id="hero-title" className="hero__title">
            <span className="ln">
              <span style={{ "--i": 0 } as React.CSSProperties}>Coaching sistémico</span>
            </span>
            <span className="ln">
              <span style={{ "--i": 1 } as React.CSSProperties}>de equipos</span>
            </span>
          </h1>
          <div className="hero__side">
            <p className="hero__lede">Generamos alternativas potenciando la creatividad, conectando elementos insospechados y disfrutando del proceso.</p>
            <TLink to="/contacto" className="btn">
              Reservar una primera conversación
            </TLink>
          </div>
        </div>
        <div className="hero__wall">
          <div className="hero__stagewrap">
          <div className="hero__stage" ref={stage} onPointerDown={down} onPointerUp={up} onPointerCancel={() => (swipe.current = null)}>
            {frames.slice(0, loaded).map((f, i) => (
              <div className="hero__frame" key={f.src} data-on={i === idx} aria-hidden={i !== idx}>
                <img
                  src={f.src}
                  width={1024}
                  height={555}
                  alt={i === idx ? f.alt : ""}
                  decoding="async"
                  draggable={false}
                  fetchPriority={i === 0 ? "high" : "auto"}
                />
              </div>
            ))}
          </div>
          <HairDiamond className="hero__diamond" />
          </div>
          <ol className="hero__ticks" aria-label="Imágenes del estudio">
            {frames.map((f, i) => (
              <li key={f.src}>
                <button type="button" aria-current={i === idx} aria-label={`Imagen ${i + 1} de ${frames.length}`} onClick={() => go(i)}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
