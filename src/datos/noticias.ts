// src/datos/noticias.ts
export interface NoticiaItem {
  slug: string;
  titulo: string;
  fecha: string; // "2026-01-15" (ISO simple)
  resumen: string;
  imagen: string; // /assets/xxx.jpg
  categoria?: string;
  contenido: Array<
    | { tipo: "parrafo"; texto: string }
    | { tipo: "lista"; items: string[] }
    | { tipo: "cita"; texto: string }
  >;
}

export const noticias: NoticiaItem[] = [
  {
    slug: "comunicaciones-cuanticas-record",
    titulo: "AUDITEL presenta avances en comunicaciones cuánticas",
    fecha: "2026-01-15",
    resumen:
      "Nueva tecnología de distribución de claves cuánticas alcanza récord de distancia en pruebas de campo.",
    imagen: "/assets/cuantico.jpg",
    categoria: "Innovación",
    contenido: [
      {
        tipo: "parrafo",
        texto:
          "AUDITEL anunció resultados de pruebas de campo para distribución de claves cuánticas (QKD), ampliando el alcance y la estabilidad del enlace.",
      },
      {
        tipo: "lista",
        items: [
          "Validación en entorno real con condiciones variables.",
          "Mejora de resiliencia ante interferencias.",
          "Base para comunicaciones ultra-seguras en redes críticas.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Estos avances refuerzan la estrategia de seguridad para infraestructura digital y conectividad de próxima generación.",
      },
    ],
  },
  {
    slug: "alianza-ciudades-inteligentes",
    titulo: "Alianza estratégica para ciudades inteligentes",
    fecha: "2026-01-10",
    resumen:
      "Colaboración con gobiernos municipales para desplegar infraestructura 5G en 20 ciudades.",
    imagen: "/assets/ciudad_inteligente.jpg",
    categoria: "Soluciones",
    contenido: [
      {
        tipo: "parrafo",
        texto:
          "AUDITEL y entidades municipales coordinarán el despliegue de conectividad 5G y servicios IoT para movilidad, seguridad pública y servicios urbanos.",
      },
      {
        tipo: "lista",
        items: [
          "Cobertura incremental por zonas prioritarias.",
          "Integración con plataformas de analítica y operación.",
          "Enfoque en eficiencia energética y escalabilidad.",
        ],
      },
    ],
  },
  {
    slug: "energia-renovable-100",
    titulo: "Compromiso con energía renovable",
    fecha: "2026-01-05",
    resumen:
      "AUDITEL alcanza 100% de operaciones con energía limpia a nivel global.",
    imagen: "/assets/renovable.jpg",
    categoria: "Sostenibilidad",
    contenido: [
      {
        tipo: "parrafo",
        texto:
          "AUDITEL consolidó el abastecimiento de energía renovable en sus operaciones y reforzó la medición de emisiones en la cadena de valor.",
      },
      {
        tipo: "cita",
        texto:
          "La sostenibilidad operativa es parte integral del diseño de nuestras redes y servicios.",
      },
    ],
  },
];

export function getNoticiaBySlug(slug: string) {
  return noticias.find((n) => n.slug === slug);
}
