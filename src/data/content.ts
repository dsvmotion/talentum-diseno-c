import { asset } from "@/lib/asset";

// Todo lo que sigue procede de talentum.es (textos, nombres, cifras publicadas, fotografías).
// Es una propuesta de diseño: no es el sitio oficial.

export const nav = [
  { to: "/programas", label: "Programas" },
  { to: "/metodo", label: "Método" },
  { to: "/equipo", label: "Equipo" },
  { to: "/contacto", label: "Contacto" },
] as const;

export const steps = [
  {
    title: "Lo esencial es invisible",
    body: "Lo esencial a veces es invisible en lo cotidiano. Desde dentro, un equipo se ve como un conjunto de tareas.",
  },
  {
    title: "Representarlo fuera",
    body: "Llevamos las relaciones y dinámicas del equipo a un espacio físico para mirarlas desde fuera.",
  },
  {
    title: "Poner a la vista lo que inhibe",
    body: "Las constelaciones organizacionales hacen visibles las dinámicas que inhiben el logro de los objetivos.",
  },
  {
    title: "Alternativas que no estaban en el mapa",
    body: "La mirada sistémica permite, de forma simple y concreta, obtener alternativas no incluidas en el mapa de posibles soluciones.",
  },
] as const;

export type Program = {
  slug: string;
  title: string;
  body: string;
  facts: string[];
};

export const programs: Program[] = [
  {
    slug: "coaching-sistemico",
    title: "Coaching sistémico de equipos",
    body: "La mirada sistémica permite, de forma simple y concreta, obtener alternativas no incluidas en el mapa de posibles soluciones. Se trata de representar fuera, en un espacio físico, las relaciones y dinámicas de un equipo.",
    facts: ["En el Estudio, hasta 20 personas", "Triángulo SySt®"],
  },
  {
    slug: "training-mentoring",
    title: "Training y mentoring",
    body: "Creemos más en el itinerario que en un taller aislado. El entrenamiento de mentores es en sí un proceso de formación en comunicación, liderazgo y gestión de equipos. Nuestros profesionales han entrenado más de un millar de mentores.",
    facts: ["Más de 1.000 mentores entrenados", "Grandes empresas, en España y fuera"],
  },
  {
    slug: "talento-en-femenino",
    title: "Talento en femenino",
    body: "Cinco sesiones grupales y tres individuales (counselling), diseñadas por Sara Ferreras, Pilar García de Viedma y Remedios Torrijos a partir de su trabajo con mujeres directivas.",
    facts: ["5 sesiones grupales", "3 sesiones individuales"],
  },
  {
    slug: "liderazgo-pda",
    title: "Liderazgo con PDA",
    body: "El PDA describe el perfil conductual de las personas: talentos, habilidades, motivaciones y áreas a desarrollar. Fácil de completar y con reportes individuales y de equipo.",
    facts: ["10 a 20 minutos", "PDA Assessment"],
  },
  {
    slug: "cultura-corporativa",
    title: "Diagnóstico de cultura corporativa",
    body: "Más de 12 años trabajando con CTT® en más de 40 organizaciones y con cerca de 1.000 líderes, para medir y articular cultura y estrategia.",
    facts: ["CTT®"],
  },
  {
    slug: "constelaciones",
    title: "Constelaciones organizacionales",
    body: "Poner a la vista dinámicas invisibles que inhiben el logro de los objetivos.",
    facts: ["A medida de cada situación"],
  },
  {
    slug: "eneagrama",
    title: "Eneagrama para empresas",
    body: "Nueve tipologías de jefes y de colaboradores, a partir de la formación del equipo en la metodología de Claudio Naranjo (SAT®).",
    facts: ["9 tipologías", "SAT®"],
  },
  {
    slug: "comunicacion-pnl",
    title: "Comunicación con PNL",
    body: "PNL aplicada a la comunicación corporativa, combinada con teatro y comunicación no violenta, en formato in company.",
    facts: ["In company"],
  },
];

export const clients = [
  "IKEA", "Quirón Salud", "Vencomatic", "Meliá", "Thales Group", "Mutua Madrileña", "Reclamador",
  "Diario Navarro", "Ferrovial", "Amadeus", "Mapfre", "HUF Ibérica", "Pulmantur", "Cetelem", "Teva",
  "Sanofi-Pasteur", "Vodafone", "Atento", "Havas", "MAN", "Inditex", "Banco Santander", "American Express",
  "Bank of America", "Disney", "Neumayer", "AXA", "Danone", "Novartis", "Warner",
] as const;

export const figures = [
  { value: 1000, prefix: "+", label: "mentores entrenados", note: "«Más de un millar», según la página de training y mentoring." },
  { value: 12, prefix: "+", label: "años trabajando con CTT®", note: "Diagnóstico de cultura corporativa." },
  { value: 40, prefix: "+", label: "organizaciones con CTT®", note: "Con cerca de 1.000 líderes." },
  { value: 9, prefix: "", label: "países con proyectos", note: "España, Argentina, Brasil, India, Portugal, Costa Rica, Colombia, Francia y Chile." },
] as const;

export const tools = [
  {
    title: "Triángulo SySt®",
    body: "Método propio, publicado en talentum.es. En su página aparece el proyecto «Más que Mentoring. Grupo Thales».",
  },
  {
    title: "PDA Assessment",
    body: "Perfil conductual de 10 a 20 minutos, con reportes individuales y de equipos.",
  },
  {
    title: "CTT®",
    body: "Cultural Transformation Tools. Más de 12 años, más de 40 organizaciones y cerca de 1.000 líderes, según publica Talentum.",
  },
  {
    title: "Constelaciones organizacionales",
    body: "Representar fuera, en un espacio físico, las dinámicas que bloquean a un equipo o a una organización.",
  },
] as const;

export const projects = [
  { title: "Más que Mentoring. Grupo Thales", body: "Citado en la página del Triángulo SySt®." },
  { title: "Mentoring y entrenamiento de directores", body: "Compañía líder en telecomunicaciones." },
  { title: "Coaching de equipos y transformación cultural", body: "Empresa de autoportes para coches de alta gama, en 3 países." },
  { title: "Entrenamiento en atención al cliente", body: "Médicos y enfermeras de dos grandes hospitales." },
] as const;

export const team = [
  {
    name: "Juan Londoño",
    bio: "Licenciado en Empresariales. Máster por la Universidad de Pennsylvania y por la Universidad Libre de Bruselas. Formado en CTT® y en constelaciones organizacionales.",
    photo: asset("img/juan-l.png"),
  },
  {
    name: "Sara Ferreras",
    bio: "PCC (International Coach Federation). Más de 2.500 horas de coaching en más de 50 organizaciones.",
    photo: asset("img/Sara1.png"),
  },
  {
    name: "Pilar García de Viedma",
    bio: "MCC. Coach en IESE Business School. Más de 3.500 horas de coaching.",
    photo: asset("img/Pilar-Garcia-de-Viedma.png"),
  },
  {
    name: "Teresa Nafría",
    bio: "Pedagogía Social y Laboral. Coach sistémica (Instituto Bert Hellinger). Directora del Máster en Coaching y Gestión del Talento en EUDE.",
    photo: asset("img/teresaok.jpg"),
  },
  {
    name: "Remedios Torrijos",
    bio: "Doctora. Profesora de Human Resources & Organizational Behavior en el IE Business School desde 2001.",
    photo: asset("img/remedios.png"),
  },
] as const;

export const img = {
  diamante: asset("img/estudio-diamante.jpg"),
  pizarra: asset("img/estudio-pizarra.jpg"),
  conversacion: asset("img/estudio-conversacion.jpg"),
  muro: asset("img/estudio-muro.jpg"),
  figuras: asset("img/playmobil-equipo.jpg"),
};

export const contact = {
  email: "juan.londono@talentum.es",
  phone: "+34 620 294 447",
  tel: "+34620294447",
  wa: "https://wa.me/34620294447",
  name: "Estudio Talentum",
  place: "Las Vistillas, Madrid",
  street: "C/ Beatriz Galindo, 4",
};
