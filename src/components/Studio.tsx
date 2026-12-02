import { img } from "@/data/content";
import { Reveal } from "@/components/bits";
import { useInView } from "@/lib/hooks";

function Photo({ src, w, h, alt, className }: { src: string; w: number; h: number; alt: string; className: string }) {
  const [ref, seen] = useInView<HTMLElement>("0px 0px -15% 0px");
  return (
    <figure ref={ref} data-clip className={`photo ${className}${seen ? " is-in" : ""}`}>
      <img src={src} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}

export function Studio() {
  return (
    <section id="estudio" className="studio" aria-labelledby="studio-title">
      <div className="container studio__grid">
        <Reveal className="studio__text">
          <h2 id="studio-title">Estudio Talentum, en Las Vistillas</h2>
          <p>
            Un espacio multidisciplinar en Madrid para coaching de equipos, coaching sistémico y entrenamientos personalizados de hasta 20 personas.
          </p>
          <p>La cocina está integrada en el espacio, con catering propio: la hora de comer forma parte del coaching sistémico.</p>
        </Reveal>
        <Photo className="photo--a" src={img.diamante} w={1024} h={555} alt="Un integrante del equipo dibuja un rombo en la pizarra blanca del estudio, junto a la palabra Talentum." />
        <Photo className="photo--b" src={img.figuras} w={902} h={603} alt="Figuras de colores dispuestas en círculo sobre una mesa." />
        <Reveal as="blockquote" className="studio__quote">
          <p>Creemos en la diversión y en el grupo como elementos esenciales del entrenamiento. Jugamos seriamente.</p>
        </Reveal>
      </div>
    </section>
  );
}
