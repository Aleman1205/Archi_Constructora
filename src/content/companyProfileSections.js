import { companyAssetLibrary } from "./companyAssets";

function figure(asset) {
  return { asset };
}

export const profileNavigationItems = [
  { href: "#origen", label: "Historia" },
  { href: "#comparativa", label: "Diferencial" },
  { href: "#principios", label: "Estándar" },
  { href: "#materialidad", label: "Materiales" },
  { href: "#diagramas", label: "Proceso" },
  { href: "#cierre", label: "Contacto" },
];

export const companyProfileSections = [
  {
    id: "origen",
    kind: "hero",
    eyebrow: "Historia / 01",
    title: "Construimos espacios que se sienten precisos, serenos y hechos para permanecer.",
    body:
      "Archi Constructora nace de una idea clara: una obra bien resuelta no necesita exceso para transmitir valor. Necesita proporción, materiales nobles, ejecución rigurosa y una visión capaz de convertir cada metro cuadrado en presencia, patrimonio y confianza.",
    primaryAction: { href: "#comparativa", label: "Ver diferencial" },
    secondaryAction: { href: "#principios", label: "Conocer estándar" },
    media: companyAssetLibrary.historicalVideos[0],
  },
  {
    id: "archivo-sticky",
    kind: "sticky-split",
    eyebrow: "Legado / 02",
    title: "Las imágenes de archivo cuentan el origen de nuestra firma: oficio, detalle y respeto absoluto por la obra.",
    body:
      "Antes de consolidarnos como una constructora de perfil contemporáneo, aprendimos en sitio lo esencial: cumplir la palabra, cuidar el proceso y construir con disciplina. Esa historia sigue presente en cada proyecto que entregamos hoy.",
    notes: [
      "Nuestro crecimiento empezó en obra, entendiendo tiempos, materiales y decisiones reales de ejecución.",
      "Cada proyecto anterior reforzó una misma convicción: el lujo auténtico se construye con precisión, no con ruido.",
      "La historia de la empresa no es un adorno narrativo; es la base del criterio con el que hoy proyectamos y construimos.",
    ],
    assets: [
      figure(companyAssetLibrary.historicalImages[0]),
      figure(companyAssetLibrary.historicalImages[1]),
      figure(companyAssetLibrary.historicalImages[2]),
      figure(companyAssetLibrary.historicalImages[3]),
    ],
  },
  {
    id: "comparativa",
    kind: "comparison",
    eyebrow: "Diferencial / 03",
    title: "La diferencia entre construir y construir bien se percibe en lo que permanece cuando la novedad pasa.",
    body:
      "En el mercado abundan las obras que buscan impacto inmediato. Nosotros priorizamos valor sostenido: espacios sobrios, detalles mejor resueltos y una ejecución que eleva la percepción del proyecto desde la primera visita hasta muchos años después.",
    rows: [
      {
        label: "Precio / Valor",
        old: "La decisión se toma por costo inmediato y el proyecto pierde profundidad a largo plazo.",
        new: "La inversión se traduce en permanencia, prestigio y una calidad que protege el valor de la propiedad.",
      },
      {
        label: "Prisa / Precisión",
        old: "La obra avanza rápido, pero el detalle fino se resuelve al final o se sacrifica.",
        new: "Cada etapa se coordina con rigor para que estructura, acabados y proporción hablen el mismo lenguaje.",
      },
      {
        label: "Metraje / Experiencia",
        old: "Se entrega superficie construida sin una narrativa clara de llegada, luz y recorrido.",
        new: "Se entrega una experiencia completa: acceso, atmósfera, materiales y distribución pensados para vender calidad real.",
      },
      {
        label: "Proveedor / Socio",
        old: "La relación termina con la ejecución básica de la obra.",
        new: "Acompañamos cada decisión como socios de largo plazo, cuidando inversión, operación y resultado final.",
      },
    ],
  },
  {
    id: "fractura",
    kind: "transition",
    eyebrow: "Evolución / 04",
    title: "Nuestra evolución convirtió el oficio en un sistema de obra contemporáneo, preciso y visualmente sereno.",
    body:
      "Lo aprendido en nuestros primeros años hoy se traduce en procesos más claros, mejores controles y una arquitectura construida con mayor exactitud. La historia nos dio criterio; el presente nos permite ejecutarlo con un estándar mucho más alto.",
    oldAsset: figure(companyAssetLibrary.historicalImages[4]),
    newAsset: figure(companyAssetLibrary.portfolioImages[0]),
    bridgeAsset: figure(companyAssetLibrary.historicalVideos[1]),
    comparison: [
      ["Proceso", "La obra dependía más de la experiencia directa y la supervisión puntual.", "Hoy cada etapa se apoya en planeación, coordinación y seguimiento técnico constante."],
      ["Detalle", "El acabado resolvía la función principal, pero no siempre el refinamiento final.", "El detalle se diseña y se ejecuta para que la obra se perciba limpia, sólida y premium."],
      ["Presencia", "La construcción cumplía su propósito con honestidad.", "La construcción, además de cumplir, proyecta identidad, valor y permanencia."],
    ],
  },
  {
    id: "principios",
    kind: "principles",
    eyebrow: "Estándar / 05",
    title: "Nuestro criterio constructivo se resume en principios claros: permanencia, precisión y belleza sobria.",
    body:
      "Trabajamos con una visión integral para que cada proyecto conserve coherencia desde el concepto hasta la entrega. Ese orden es lo que permite que una obra premium se sienta natural, elegante y comercialmente poderosa.",
    principles: [
      {
        title: "Arquitectura que se construye",
        body: "Pensamos cada decisión para que diseño, ingeniería y ejecución avancen en la misma dirección.",
      },
      {
        title: "Proporción antes que exceso",
        body: "Las líneas limpias, los vacíos bien medidos y la calma visual generan una presencia más atemporal.",
      },
      {
        title: "Materiales con carácter",
        body: "Elegimos materiales por su durabilidad, tacto y capacidad de envejecer con dignidad.",
      },
      {
        title: "Luz bien resuelta",
        body: "La iluminación natural organiza la experiencia y realza el valor espacial de cada ambiente.",
      },
      {
        title: "Entrega impecable",
        body: "El verdadero lujo aparece cuando todo se ve sencillo porque detrás hubo control, detalle y criterio.",
      },
    ],
  },
  {
    id: "nuevo-orden",
    kind: "hero",
    eyebrow: "Presente / 06",
    title: "Hoy construimos residencias y espacios premium con una firma limpia, contemporánea y profundamente habitable.",
    body:
      "Nuestra obra actual combina estructura clara, materiales nobles y un nivel de detalle que transmite confianza inmediata. Son proyectos pensados para vender por su calidad silenciosa: elegantes, firmes y hechos para sostener su valor en el tiempo.",
    primaryAction: { href: "#materialidad", label: "Ver materiales" },
    secondaryAction: { href: "#diagramas", label: "Ver proceso" },
    media: companyAssetLibrary.portfolioVideos[0],
  },
  {
    id: "nuevo-sticky",
    kind: "sticky-split",
    eyebrow: "Portafolio / 07",
    title: "El portafolio actual de Archi expresa una misma firma: líneas limpias, proporciones exactas y construcción impecable.",
    body:
      "No perseguimos estilos pasajeros. Construimos proyectos que se reconocen por su equilibrio, por la forma en que entra la luz y por la manera en que cada material refuerza una atmósfera de calma, solidez y sofisticación.",
    notes: [
      "La sobriedad bien ejecutada comunica más exclusividad que cualquier exceso.",
      "Cada volumen, apertura y textura está pensado para elevar la experiencia cotidiana.",
      "El resultado es una arquitectura que se siente premium porque está mejor construida.",
    ],
    assets: [
      figure(companyAssetLibrary.portfolioImages[1]),
      figure(companyAssetLibrary.portfolioImages[2]),
      figure(companyAssetLibrary.portfolioImages[3]),
      figure(companyAssetLibrary.portfolioImages[4]),
    ],
  },
  {
    id: "materialidad",
    kind: "materiality",
    eyebrow: "Materiales / 08",
    title: "En una obra premium, los materiales no decoran: sostienen la experiencia, la durabilidad y la percepción de valor.",
    body:
      "La selección material define cómo envejece el proyecto, cómo se siente al habitarlo y cómo se percibe en el mercado. Por eso elegimos recursos que aporten serenidad visual, resistencia y una presencia elegante sin estridencias.",
    materials: [
      {
        name: "Concreto arquitectónico",
        role: "Aporta estructura, permanencia y una base visual sobria para todo el conjunto.",
      },
      {
        name: "Acero",
        role: "Permite resolver con precisión los encuentros donde la obra exige ligereza y exactitud.",
      },
      {
        name: "Cristal",
        role: "Abre visuales, amplía la luz y conecta interior y exterior con limpieza.",
      },
      {
        name: "Piedra natural",
        role: "Introduce textura y nobleza material sin perder calma ni sofisticación.",
      },
      {
        name: "Madera natural",
        role: "Suma calidez y profundidad, equilibrando la sobriedad del lenguaje arquitectónico.",
      },
      {
        name: "Luz natural",
        role: "Actúa como un material invisible que revela proporción, atmósfera y calidad espacial.",
      },
    ],
  },
  {
    id: "parallax-recorrido",
    kind: "parallax-cards",
    eyebrow: "Experiencia / 09",
    title: "Cada proyecto está pensado para transmitir valor desde la llegada, el recorrido y la forma en que habita la luz.",
    body:
      "El lujo real no depende de un gesto aislado. Se construye a partir de continuidad, silencio visual y decisiones coherentes de principio a fin. Esa consistencia es la que hace que una obra se sienta superior sin necesidad de explicarse demasiado.",
    note:
      "Este recorrido reúne distintas escenas del proyecto para mostrar una misma promesa: calidad visible, detalle sereno y construcción con carácter.",
    cards: [
      figure(companyAssetLibrary.portfolioImages[5]),
      figure(companyAssetLibrary.portfolioImages[6]),
      figure(companyAssetLibrary.portfolioImages[7]),
      figure(companyAssetLibrary.portfolioImages[8]),
    ],
  },
  {
    id: "galeria",
    kind: "gallery",
    eyebrow: "Obra / 10",
    title: "Cuando el conjunto está bien resuelto, cada vista confirma la misma idea de calidad.",
    body:
      "Eso es lo que buscamos en cada entrega: que fachada, interior, materialidad y vacío hablen con una sola voz. Una obra premium se reconoce porque todo parece inevitable, limpio y bien hecho.",
    feature: figure(companyAssetLibrary.portfolioVideos[1]),
    assets: [
      figure(companyAssetLibrary.portfolioImages[5]),
      figure(companyAssetLibrary.portfolioImages[6]),
      figure(companyAssetLibrary.portfolioImages[7]),
    ],
  },
  {
    id: "diagramas",
    kind: "diagrams",
    eyebrow: "Proceso / 11",
    title: "Detrás de una constructora premium hay un método claro: planificación, estructura y ejecución sin improvisación.",
    body:
      "Nuestra forma de trabajar reduce fricción, ordena decisiones y protege la calidad final. Lo importante no es solo el resultado visual, sino la disciplina que permite alcanzarlo con consistencia.",
    diagrams: [
      {
        type: "massing",
        label: "Planeación",
        body: "Cada proyecto parte de una estrategia clara de implantación, volumen y prioridades constructivas.",
      },
      {
        type: "voids",
        label: "Espacio",
        body: "Los vacíos se estudian para dar amplitud, respiración visual y una mejor experiencia de uso.",
      },
      {
        type: "circulation",
        label: "Recorrido",
        body: "La circulación conecta acceso, estancia y transición con una lógica cómoda, elegante y natural.",
      },
    ],
  },
  {
    id: "ficha",
    kind: "facts",
    eyebrow: "Síntesis / 12",
    title: "Convertimos decisiones exigentes en obras sobrias, sólidas y comercialmente poderosas.",
    body:
      "Nuestro valor está en unir criterio arquitectónico, control de obra y sensibilidad material dentro de una misma ejecución. Así logramos proyectos que se ven premium, se sienten confiables y mantienen su atractivo con el paso del tiempo.",
    summary:
      "Archi Constructora diseña y construye espacios contemporáneos donde la precisión técnica se convierte en presencia, confort y valor duradero.",
    facts: [
      ["Especialidad", "Residencias y espacios premium de lenguaje contemporáneo, limpio y atemporal"],
      ["Enfoque", "Integrar diseño, construcción y detalle bajo una sola visión de calidad"],
      ["Proceso", "Planeación rigurosa, supervisión constante y ejecución ordenada en cada etapa"],
      ["Materiales", "Selección honesta de recursos nobles, durables y visualmente serenos"],
      ["Acabados", "Resoluciones limpias que elevan la percepción del proyecto sin exceso"],
      ["Luz", "Herramienta para ampliar la experiencia espacial y reforzar la calma del conjunto"],
      ["Relación", "Acompañamiento cercano para tomar decisiones claras y proteger la inversión"],
      ["Resultado", "Obras que proyectan prestigio, bienestar y valor patrimonial a largo plazo"],
    ],
  },
  {
    id: "cierre",
    kind: "cta",
    eyebrow: "Contacto / 13",
    title: "Construimos proyectos que transmiten certeza desde la primera mirada y valor durante años.",
    body:
      "Si buscas una constructora capaz de resolver con sobriedad, precisión y alto nivel de detalle, en Archi podemos acompañarte desde la idea hasta la entrega. Nuestro enfoque combina diseño, ejecución y criterio para crear espacios que venden por lo que son: sólidos, elegantes y memorables.",
    technicalClose:
      "Síntesis: arquitectura contemporánea, control riguroso de obra, materiales durables, acabados limpios y una estética premium construida para permanecer.",
    primaryAction: { href: "#origen", label: "Volver al inicio" },
    secondaryAction: { href: "mailto:hola@archi.studio", label: "Solicitar una reunión" },
    media: companyAssetLibrary.portfolioImages[8],
  },
];
