import { figures, tools } from "@/data/content";
import { CountUp, Reveal } from "@/components/bits";
import { CtaLink } from "@/components/Chrome";

export function Figures() {
  return (
    <section id="cifras" className="figures" aria-labelledby="figures-title">
      <div className="container">
        <Reveal>
          <h2 id="figures-title">Lo que Talentum publica de su trabajo</h2>
        </Reveal>
        <ul className="figures__grid">
          {figures.map((f, i) => (
            <Reveal as="li" i={i} key={f.label}>
              <p className="figure">
                <CountUp to={f.value} prefix={f.prefix} />
              </p>
              <p className="figures__label">{f.label}</p>
              <p className="figures__note">{f.note}</p>
            </Reveal>
          ))}
        </ul>
        <div className="figures__tools">
          <h3>Herramientas</h3>
          <ul>
            {tools.map((t) => (
              <li key={t.title}>{t.title}</li>
            ))}
          </ul>
          <CtaLink to="/metodo">Ver el método</CtaLink>
        </div>
      </div>
    </section>
  );
}
