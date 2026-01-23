// src/datos/soluciones.ts

export interface Solucion {
  id: string;
  titulo: string;
  descripcionCorta: string;
  descripcionLarga: string;
  beneficios: string[];
  imagen: string;
}

export const soluciones: Solucion[] = [
  {
    id: "camino-6g",
    titulo: "El camino hacia 6G",
    descripcionCorta: "La próxima generación de conectividad inalámbrica está tomando forma.",
    descripcionLarga: "Estamos sentando las bases para redes que integrarán inteligencia artificial, computación distribuida y capacidades ultra-rápidas que transformarán industrias completas.",
    beneficios: [
      "Velocidades ultrarrápidas",
      "Latencia casi nula",
      "Integración de IA nativa"
    ],
    imagen: "/assets/solucion-6g.jpg"
  },
  {
    id: "tecnologias-cuanticas",
    titulo: "Tecnologías cuánticas",
    descripcionCorta: "Aprovechando el poder de la física cuántica para redefinir las comunicaciones.",
    descripcionLarga: "Nuestras soluciones cuánticas ofrecen niveles de seguridad sin precedentes y capacidades de procesamiento que abren nuevas posibilidades en el análisis de datos complejos.",
    beneficios: [
      "Seguridad cuántica avanzada",
      "Procesamiento exponencial",
      "Protección a largo plazo"
    ],
    imagen: "/assets/solucion-cuantica.jpg"
  },
  {
    id: "redes-ia",
    titulo: "Redes impulsadas por IA",
    descripcionCorta: "Redes que aprenden, se adaptan y optimizan automáticamente.",
    descripcionLarga: "Construimos infraestructuras inteligentes capaces de anticipar demandas, auto-repararse y evolucionar con las necesidades de las organizaciones modernas.",
    beneficios: [
      "Optimización automática",
      "Predicción de fallos",
      "Eficiencia energética"
    ],
    imagen: "/assets/solucion-ia.jpg"
  },
  {
    id: "automatizacion-redes",
    titulo: "Automatización de redes",
    descripcionCorta: "Simplificando la operación y reduciendo tiempos de implementación.",
    descripcionLarga: "Transformamos redes complejas en sistemas ágiles que se gestionan con mínima intervención humana, liberando recursos para enfocarse en la innovación.",
    beneficios: [
      "Despliegue rápido",
      "Gestión centralizada",
      "Reducción de costos operativos"
    ],
    imagen: "/assets/solucion-automatizacion.jpg"
  }
];

export const temasDestacados = [
  {
    titulo: "INFRAESTRUCTURA ABIERTA",
    descripcion: "Basada en estándares para máxima interoperabilidad",
    ctaTexto: "Explorar arquitectura abierta"
  },
  {
    titulo: "SEGURIDAD AVANZADA",
    descripcion: "Protección integral contra amenazas emergentes",
    ctaTexto: "Ver soluciones de seguridad"
  },
  {
    titulo: "SOSTENIBILIDAD",
    descripcion: "Eficiencia energética sin comprometer rendimiento",
    ctaTexto: "Conocer iniciativas verdes"
  },
  {
    titulo: "TRANSFORMACIÓN DIGITAL",
    descripcion: "Habilitando la evolución empresarial mediante conectividad",
    ctaTexto: "Descubrir casos de éxito"
  }
];