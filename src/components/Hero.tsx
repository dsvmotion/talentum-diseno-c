import { Constellation } from "@/components/Constellation";
import { TLink } from "@/components/TLink";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Constellation
        kind="hero"
        tone="field"
        intro
        label="Maqueta ilustrativa: un equipo representado como una constelación de puntos que se reordena al mover el puntero."
      />
      <div className="container hero__in">
        <h1 id="hero-title" className="hero__title">
          <span className="ln">
            <span style={{ "--i": 0 } as React.CSSProperties}>Tu equipo,</span>
          </span>
          <span className="ln">
            <span style={{ "--i": 1 } as React.CSSProperties}>visto desde</span>
          </span>
          <span className="ln">
            <span style={{ "--i": 2 } as React.CSSProperties}>fuera.</span>
          </span>
        </h1>
        <p className="hero__lede">Coaching sistémico de equipos para organizaciones ante la incertidumbre del futuro.</p>
        <div className="actions hero__actions">
          <TLink to="/contacto" className="btn">
            Reservar una primera conversación
          </TLink>
          <TLink to="/programas" className="btn btn--quiet">
            Ver programas
          </TLink>
        </div>
      </div>
    </section>
  );
}
