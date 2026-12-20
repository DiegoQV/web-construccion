export const services = [
  {
    id: "construccion-de-viviendas", title: "Construcción de viviendas",
    intro: "Desde la revisión del terreno hasta la entrega de la vivienda, con un presupuesto por partidas y seguimiento de cada etapa.",
    image: "/images/gallery/vivienda-unifamiliar-ladera.png", alt: "Vivienda de dos pisos sobre una calle en pendiente",
    preparation: "Cuéntame dónde está tu terreno, cuántos pisos tienes en mente y si ya cuentas con planos. Si aún estás definiendo el proyecto, podemos comenzar por la ubicación.",
    scope: ["Revisión del terreno y los planos disponibles", "Planificación de compras y etapas de obra", "Ejecución, supervisión y revisión final"],
    projects: ["vivienda-unifamiliar-ladera", "casa-dos-pisos-dia", "residencia-urbana-tres-niveles"],
  },
  {
    id: "remodelaciones", title: "Remodelaciones",
    intro: "Renovamos ambientes y fachadas a partir de lo que quieres cambiar y de los elementos que prefieres conservar.",
    image: "/images/gallery/interior-residencial-acabados.jpg", alt: "Interior residencial con iluminación empotrada",
    preparation: "Indica qué ambiente quieres transformar, qué deseas mantener y sus medidas aproximadas. Una foto actual ayuda a entender el espacio.",
    scope: ["Revisión del espacio existente", "Definición de trabajos y materiales", "Coordinación de la intervención por ambientes"],
    projects: ["interior-residencial-acabados", "fachada-residencial-tres-niveles"],
  },
  {
    id: "acabados", title: "Acabados",
    intro: "Pisos, enchapes, baños y carpintería. Revisamos las superficies y cuidamos los encuentros entre cada material.",
    image: "/images/gallery/bano-enchape-decorativo.webp", alt: "Detalle de enchape de baño con vetas azules y doradas",
    preparation: "Dime si necesitas trabajar pisos, paredes o ambos. Puedes compartir el área aproximada, fotografías y una referencia del acabado que te gusta.",
    scope: ["Revisión de pisos y muros", "Elección de materiales y distribución de piezas", "Colocación y revisión de juntas y remates"],
    projects: ["bano-enchape-decorativo", "pasillo-acabados-interiores", "sala-cocina-piso-pulido"],
  },
  {
    id: "supervision-de-obra", title: "Supervisión de obra",
    intro: "Revisamos el avance de los trabajos y el uso de materiales para que puedas tomar decisiones con información de la obra.",
    image: "/images/materials/supervision-fachada.png", alt: "Trabajo sobre andamios en una fachada",
    preparation: "Comparte el estado actual de la obra, la etapa que necesitas revisar y las dudas que quieres resolver. Acordaremos el alcance de la supervisión.",
    scope: ["Revisión de las etapas previstas", "Seguimiento de materiales y ejecución", "Comunicación de avances y decisiones pendientes"],
    projects: ["fachada-residencial-tres-niveles", "casa-dos-pisos-dia"],
  },
];

export function serviceMessage(title: string) {
  return `Hola, Dilber. Me interesa el servicio de ${title.toLowerCase()}. ¿Qué información necesitas para cotizar?`;
}
