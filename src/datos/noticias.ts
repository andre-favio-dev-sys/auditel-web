// src/datos/noticias.ts

export interface Noticia {
  slug: string;
  fecha: string;
  categoria: string;
  titulo: string;
  extracto: string;
  imagen: string;

  // Plantilla de detalle
  lecturaMin?: number;
  autor?: string;
  tags?: string[];
  puntosClave?: string[];
  contenido: string[];
}

export const noticias: Noticia[] = [
  {
    slug: 'comunicaciones-cuanticas',
    fecha: '15 de enero, 2026',
    categoria: 'Innovación',
    titulo: 'AUDITEL presenta avances en comunicaciones cuánticas',
    extracto:
      'Nueva tecnología de distribución de claves cuánticas alcanza récord de distancia en pruebas de campo.',
    imagen: '/assets/noticia_1.jpg',
    lecturaMin: 4,
    autor: 'Equipo AUDITEL',
    tags: ['Seguridad', 'QKD', 'I+D'],
    puntosClave: [
      'Pruebas de campo con foco en resiliencia y estabilidad',
      'Marco de adopción progresiva para entornos críticos',
      'Refuerza estrategia de conectividad segura'
    ],
    contenido: [
      'AUDITEL anunció resultados de pruebas de campo enfocadas en comunicaciones cuánticas y seguridad aplicada.',
      'Los ensayos validaron estabilidad, resiliencia y un marco de adopción progresiva para entornos críticos.',
      'Esta línea de innovación refuerza la estrategia de conectividad segura para infraestructura digital.'
    ]
  },

  {
    slug: 'ciudades-inteligentes',
    fecha: '10 de enero, 2026',
    categoria: 'Ciudades inteligentes',
    titulo: 'Alianza estratégica para ciudades inteligentes',
    extracto:
      'Colaboración con gobiernos municipales para desplegar infraestructura 5G en 20 ciudades.',
    imagen: '/assets/noticia_2.jpg',
    lecturaMin: 5,
    autor: 'Equipo AUDITEL',
    tags: ['5G', 'IoT', 'Municipios'],
    puntosClave: [
      'Despliegue por fases en 20 ciudades',
      'Enfoque en conectividad para servicios urbanos',
      'Modelo de escalamiento para nuevas regiones'
    ],
    contenido: [
      'AUDITEL inició una colaboración con gobiernos municipales para acelerar despliegues de infraestructura 5G y conectividad urbana.',
      'La iniciativa prioriza capacidades para servicios inteligentes (movilidad, seguridad, monitoreo ambiental) con un enfoque escalable.',
      'El plan contempla fases de implementación, integración con sistemas existentes y métricas operativas para evaluar impacto.'
    ]
  },

  {
    slug: 'energia-renovable',
    fecha: '5 de enero, 2026',
    categoria: 'Sostenibilidad',
    titulo: 'Compromiso con energía renovable',
    extracto: 'AUDITEL alcanza 100% de operaciones con energía limpia a nivel global.',
    imagen: '/assets/noticia_3.jpg',
    lecturaMin: 4,
    autor: 'Equipo AUDITEL',
    tags: ['ESG', 'Energía', 'Operaciones'],
    puntosClave: [
      'Transición global a fuentes limpias',
      'Eficiencia operativa como eje',
      'Reporte y trazabilidad de métricas'
    ],
    contenido: [
      'AUDITEL confirmó que sus operaciones alcanzaron cobertura total con energía limpia a nivel global.',
      'La estrategia combina acuerdos de suministro, eficiencia energética y mejora continua en infraestructura.',
      'La compañía continuará publicando métricas y avances como parte de su enfoque de sostenibilidad.'
    ]
  },

  {
    slug: 'plataforma-open-ran',
    fecha: '28 de diciembre, 2025',
    categoria: 'Tecnología',
    titulo: 'Lanzamiento de plataforma Open RAN',
    extracto:
      'Nueva solución de radio acceso abierto compatible con múltiples vendors reduce costos operativos en 35%.',
    imagen: '/assets/noticia_4.jpg',
    lecturaMin: 5,
    autor: 'Equipo AUDITEL',
    tags: ['Open RAN', 'Interoperabilidad', 'Automatización'],
    puntosClave: [
      'Interoperabilidad multi-vendor',
      'Arquitectura escalable y automatizable',
      'Adopción progresiva por escenarios'
    ],
    contenido: [
      'AUDITEL presentó una plataforma Open RAN orientada a interoperabilidad multi-vendor y eficiencia operativa.',
      'La arquitectura permite escalar capacidad, agilizar despliegues y optimizar operación con automatización.',
      'La adopción se prevé progresiva en escenarios urbanos y zonas de crecimiento acelerado.'
    ]
  },

  {
    slug: 'premio-ia-redes',
    fecha: '20 de diciembre, 2025',
    categoria: 'Reconocimientos',
    titulo: 'Premiados por innovación en IA para redes',
    extracto:
      'Reconocimiento internacional por soluciones de machine learning aplicado a optimización de tráfico.',
    imagen: '/assets/noticia_5.jpg',
    lecturaMin: 4,
    autor: 'Equipo AUDITEL',
    tags: ['IA', 'Redes', 'Optimización'],
    puntosClave: [
      'Modelos de optimización de tráfico',
      'Mejora de eficiencia operativa',
      'Reconocimiento internacional'
    ],
    contenido: [
      'AUDITEL recibió un reconocimiento internacional por su trabajo en machine learning aplicado a optimización de tráfico.',
      'Las soluciones enfocan predicción, priorización y ajustes para mejorar rendimiento en escenarios de alta demanda.',
      'El enfoque se integra con telemetría y automatización para operación más eficiente.'
    ]
  },

  {
    slug: 'datacenter-hyperscale',
    fecha: '15 de diciembre, 2025',
    categoria: 'Infraestructura',
    titulo: 'Nuevo datacenter hyperscale en Latinoamérica',
    extracto:
      'Inauguración de instalación de 50MW con arquitectura spine-leaf escalable a 100,000 servidores.',
    imagen: '/assets/noticia_6.jpg',
    lecturaMin: 6,
    autor: 'Equipo AUDITEL',
    tags: ['Datacenter', 'Spine-Leaf', 'Escalabilidad'],
    puntosClave: [
      'Instalación de 50MW',
      'Arquitectura spine-leaf para crecimiento',
      'Capacidad para cargas mixtas'
    ],
    contenido: [
      'AUDITEL participó en la inauguración de un datacenter hyperscale con capacidad inicial de 50MW.',
      'El diseño spine-leaf permite escalar de forma ordenada, manteniendo latencia y capacidad controladas.',
      'La instalación fue pensada para cargas mixtas, con expansión planificada según crecimiento de demanda.'
    ]
  },

  {
    slug: 'certificacion-fips',
    fecha: '8 de diciembre, 2025',
    categoria: 'Seguridad',
    titulo: 'Certificación FIPS 140-3 para productos gubernamentales',
    extracto:
      'Línea completa de equipos certificados para uso en agencias federales y defensa.',
    imagen: '/assets/noticia_7.jpg',
    lecturaMin: 4,
    autor: 'Equipo AUDITEL',
    tags: ['FIPS', 'Gov', 'Cifrado'],
    puntosClave: [
      'Certificación para uso gubernamental',
      'Enfoque en cifrado y cumplimiento',
      'Aplicación en escenarios de alta criticidad'
    ],
    contenido: [
      'AUDITEL anunció la certificación FIPS 140-3 para una línea de productos orientados a entornos gubernamentales.',
      'El enfoque prioriza cifrado, control de acceso y buenas prácticas para operación segura.',
      'Esta validación fortalece el despliegue en escenarios con requisitos estrictos.'
    ]
  },

  {
    slug: 'terahertz-6g',
    fecha: '1 de diciembre, 2025',
    categoria: 'Investigación',
    titulo: 'Avances en comunicaciones terahertz para 6G',
    extracto:
      'Laboratorio alcanza transmisión exitosa a 300 GHz con throughput de 1 Tbps en distancias cortas.',
    imagen: '/assets/noticia_8.jpg',
    lecturaMin: 5,
    autor: 'Equipo AUDITEL',
    tags: ['6G', 'THz', 'I+D'],
    puntosClave: [
      'Pruebas a 300 GHz',
      'Throughput demostrativo en laboratorio',
      'Base para investigación futura'
    ],
    contenido: [
      'AUDITEL reportó avances en comunicaciones terahertz como parte de su hoja de ruta hacia 6G.',
      'Las pruebas de laboratorio demostraron transmisión a frecuencias elevadas y throughput de referencia en distancias cortas.',
      'La investigación continúa enfocada en estabilidad, eficiencia y posibilidades de aplicación.'
    ]
  },

  {
    slug: 'universidades-5g',
    fecha: '25 de noviembre, 2025',
    categoria: 'Alianzas',
    titulo: 'Colaboración con universidades líderes en 5G',
    extracto:
      'Programa conjunto de investigación con 15 instituciones académicas en 3 continentes.',
    imagen: '/assets/noticia_9.jpg',
    lecturaMin: 4,
    autor: 'Equipo AUDITEL',
    tags: ['5G', 'Academia', 'Alianzas'],
    puntosClave: [
      '15 instituciones en 3 continentes',
      'Investigación aplicada y formación',
      'Intercambio de conocimiento y pruebas'
    ],
    contenido: [
      'AUDITEL anunció un programa de colaboración con universidades para impulsar investigación aplicada en 5G.',
      'La iniciativa incluye formación, pruebas controladas y desarrollo de enfoques escalables.',
      'El objetivo es acelerar aprendizaje y validación de tecnologías en escenarios reales.'
    ]
  }
];

export const getNoticiaBySlug = (slug: string) =>
  noticias.find((n) => n.slug === slug);

export const getUltimasNoticias = (slugActual?: string, limit = 3) =>
  noticias.filter((n) => n.slug !== slugActual).slice(0, limit);
