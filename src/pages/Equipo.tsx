import { team } from "@/data/content";
import { PageHeader } from "@/components/Chrome";
import { Reveal } from "@/components/bits";

export default function Equipo() {
  return (
    <>
      <PageHeader title="Equipo y colaboradores" lede="Personas apasionadas por la formación y el desarrollo del potencial humano." stage={3} />
      <section className="people" aria-label="Equipo de Talentum">
        <div className="container">
          {team.map((m) => (
            <Reveal as="article" className="person" key={m.name}>
              <img src={m.photo} width={150} height={150} alt={`Retrato de ${m.name}`} loading="lazy" decoding="async" />
              <div>
                <h2>{m.name}</h2>
                <p>{m.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
