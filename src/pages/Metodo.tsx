import { projects, tools, img } from "@/data/content";
import { PageHeader } from "@/components/Chrome";
import { Reveal } from "@/components/bits";

export default function Metodo() {
  return (
    <>
      <PageHeader title="Método y herramientas" lede="Metodologías que trabajan con foco en el talento y el desarrollo de las personas." stage={2} />
      <section className="blocks" aria-labelledby="tools-title">
        <div className="container">
          <h2 id="tools-title" className="visually-hidden">
            Herramientas
          </h2>
          {tools.map((t, i) => (
            <Reveal as="article" className="block" key={t.title}>
              <div className="block__title">
                <p className="num block__i">{String(i + 1).padStart(2, "0")}</p>
                <h3>{t.title}</h3>
              </div>
              <div className="block__body">
                <p>{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="projects" aria-labelledby="projects-title">
        <div className="container projects__grid">
          <Reveal className="projects__head">
            <h2 id="projects-title">Proyectos que cita Talentum</h2>
            <p>Talentum ha apoyado proyectos y procesos en nueve países. Estos son los que su web describe.</p>
          </Reveal>
          <ul className="projects__list">
            {projects.map((p, i) => (
              <Reveal as="li" i={i} key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </ul>
          <figure className="photo projects__photo is-in" data-clip>
            <img src={img.muro} width={1024} height={555} alt="Un integrante del equipo escribe sobre la pizarra blanca del estudio." loading="lazy" decoding="async" />
          </figure>
        </div>
      </section>
    </>
  );
}
