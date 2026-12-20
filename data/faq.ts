export interface FaqItem { id: string; question: string; answer: string; }

export const faqItems: FaqItem[] = [
  { id: "servicios", question: "¿Puedo contratar solo los acabados?", answer: "Sí. Puedes consultar por pisos, enchapes, baños o carpintería. Una foto del ambiente y sus medidas ayudan a revisar el trabajo que necesitas." },
  { id: "cobertura", question: "¿En qué zonas trabaja Dilber?", answer: "Dilber trabaja en Chachapoyas, Amazonas. Para una obra en otro distrito, indica la ubicación y el tipo de trabajo para consultar la disponibilidad." },
  { id: "etapas", question: "¿Puedo construir por etapas?", answer: "Podemos evaluar esa posibilidad según tus planos, el estado de la obra y tu presupuesto. La primera conversación sirve para identificar qué necesitas ahora y qué deseas dejar para después." },
  { id: "inicio", question: "¿Qué información necesito para pedir una cotización?", answer: "Comparte la ubicación del terreno o vivienda, el tipo de trabajo y el área aproximada. Si tienes planos o fotografías, también pueden ayudar. Si todavía no cuentas con todos esos datos, puedes iniciar la conversación con lo que tengas." },
  { id: "presupuesto", question: "¿Cómo se define el presupuesto?", answer: "El presupuesto depende del alcance, los materiales, las condiciones del terreno y los acabados. La propuesta se revisa por partidas para aclarar qué trabajos incluye y qué decisiones quedan pendientes antes de iniciar." },
  { id: "tiempo", question: "¿Cuánto tiempo toma una obra?", answer: "El plazo se define según el tamaño, la complejidad y las condiciones del proyecto. Durante la planificación se revisan las etapas y el cronograma; una duración concreta requiere conocer primero el trabajo que necesitas." },
  { id: "garantias", question: "¿Qué garantía tiene el trabajo?", answer: "El alcance y el plazo de la garantía dependen del trabajo acordado. Antes de comenzar, pide que la propuesta especifique qué cubre, durante cuánto tiempo y cómo comunicar una observación." },
  { id: "cambios", question: "¿Qué conviene acordar antes de empezar?", answer: "El alcance de los trabajos, los materiales, el presupuesto, las etapas de pago, el cronograma y cómo se gestionarán los cambios. Las condiciones de entrega y las garantías deben quedar claras en la propuesta y el acuerdo de cada proyecto." },
];
