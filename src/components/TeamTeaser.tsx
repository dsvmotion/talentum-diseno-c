import { team } from "@/data/content";
import { Reveal } from "@/components/bits";
import { CtaLink } from "@/components/Chrome";

export function TeamTeaser() {
  return (
    <section id="equipo" className="team" aria-labelledby="team-title">
      <div className="container team__grid">
        <Reveal className="team__head">
          <h2 id="team-title">Equipo y colaboradores</h2>
          <CtaLink to="/equipo">Conocer al equipo</CtaLink>
        </Reveal>
        <ul className="team__list">
          {team.map((m, i) => (
            <Reveal as="li" i={i} key={m.name}>
              <img src={m.photo} width={150} height={150} alt="" loading="lazy" decoding="async" />
              <span className="team__name">{m.name}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
