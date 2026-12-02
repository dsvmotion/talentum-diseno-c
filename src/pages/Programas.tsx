import { programs } from "@/data/content";
import { PageHeader } from "@/components/Chrome";
import { Reveal } from "@/components/bits";

export default function Programas() {
  return (
    <>
      <PageHeader title="Programas" lede="Un itinerario es más potente que un taller aislado." stage={0} />
      <section className="blocks" aria-label="Programas de Talentum">
        <div className="container">
          {programs.map((p, i) => (
            <Reveal as="article" className="block" key={p.slug}>
              <div className="block__title" id={p.slug}>
                <p className="num block__i">{String(i + 1).padStart(2, "0")}</p>
                <h2>{p.title}</h2>
              </div>
              <div className="block__body">
                <p>{p.body}</p>
                <ul className="facts">
                  {p.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
