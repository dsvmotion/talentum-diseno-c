import { Reveal } from "@/components/bits";
import { useInView } from "@/lib/hooks";
import { asset } from "@/lib/asset";

/** The bird line drawing from Talentum's own header, with the line it carries. */
export function Idea() {
  const [ref, seen] = useInView<HTMLElement>("0px 0px -15% 0px");
  return (
    <section className="idea" aria-labelledby="idea-title">
      <div className="container idea__grid">
        <Reveal className="idea__text">
          <h2 id="idea-title">Pensar fuera de la caja</h2>
          <p>Conectamos elementos insospechados para abrir alternativas que no estaban en el mapa de posibles soluciones.</p>
        </Reveal>
        <figure ref={ref} data-clip className={`photo idea__art${seen ? " is-in" : ""}`}>
          <img
            src={asset("img/pajaro.jpg")}
            width={1600}
            height={824}
            alt="Dibujo a línea de un pájaro cuyo cuerpo es un pantalón vaquero, junto a la frase thinking outside the box."
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
}
