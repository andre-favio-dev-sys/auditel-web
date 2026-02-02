// src/datos/contenidoHome.ts

export interface SeccionHero {
  titulo: string;
  subtitulo: string;
  descripcion: string;
  textoCTA: string;
  enlaceCTA: string;
  imagenFondo: string;
}

export interface TemaDestacado {
  categoria: string;
  titulo: string;
  descripcion: string;
  enlace: string;
  imagen: string;
}

export interface ServicioDestacado {
  titulo: string;
  descripcion: string;
  icono: string;
  enlace: string;
}

export interface Noticia {
  titulo: string;
  resumen: string;
  imagen: string;
  fecha: string;
  enlace: string;
}

// Hero principal (se mantiene por compatibilidad)
export const heroPrincipal: SeccionHero = {
  titulo: "Conectividad para la era de la inteligencia artificial",
  subtitulo: "AUDITEL en el Congreso Mundial de Tecnología 2026",
  descripcion: "Impulsando redes de próxima generación que transforman industrias completas",
  textoCTA: "Descubre nuestras innovaciones",
  enlaceCTA: "/innovacion",
  imagenFondo: "/assets/auditel.jpg"
};

// ✅ NUEVO: Slides para HeroCarousel (imágenes, sin video)
export const heroSlides = [
  {
    pill: "See our latest financial results",
    eyebrow: "AUDITEL • Corporate updates",
    titulo: "Resultados y avances\nAUDITEL Q4",
    descripcion: "Indicadores clave, crecimiento anual y avances en infraestructura para redes de nueva generación.",
    imagenFondo: "/assets/auditel.jpg",
    linkText: "Find out more"
  },
  {
    pill: "Mobile World Congress 2026",
    eyebrow: "AUDITEL • Eventos y presencia",
    titulo: "Congreso Mundial\nMóvil 2026",
    descripcion: "Presentamos innovación en conectividad, automatización y redes impulsadas por IA.",
    imagenFondo: "/assets/estadio.jpg",
    linkText: "Discover the highlights"
  },
  {
    pill: "Modern data center networks",
    eyebrow: "Infraestructura • Data centers",
    titulo: "Modern data centers\nthat supercharge AI",
    descripcion: "Arquitecturas spine-leaf y conectividad de alto rendimiento para cargas intensivas de IA.",
    imagenFondo: "/assets/infraestructura_it.jpg",
    linkText: "Discover the critical role of the network"
  },
  {
    pill: "Autonomous Networks",
    eyebrow: "Innovación • Operaciones",
    titulo: "Autonomous networks\nat scale",
    descripcion: "Automatización avanzada para reducir intervención manual y mejorar resiliencia operativa.",
    imagenFondo: "/assets/automatizacion2.jpg",
    linkText: "Explore autonomous operations"
  },
  {
    pill: "AI-RAN",
    eyebrow: "Telecom • Redes móviles",
    titulo: "AI-RAN\nfor next-gen performance",
    descripcion: "Optimización inteligente en radio acceso para eficiencia y capacidad en despliegues masivos.",
    imagenFondo: "/assets/telecomunicacion.jpg",
    linkText: "Explore AI-RAN"
  }
] as const;
// Temas destacados (Featured Topics)
export const temasDestacados: TemaDestacado[] = [
  {
    categoria: "Redes Avanzadas",
    titulo: "El camino hacia redes 6G",
    descripcion: "Velocidades ultrarrápidas y latencia casi nula que redefinen la conectividad global.",
    enlace: "/innovacion/camino-6g",
    imagen: "/assets/digital.jpg"
  },
  {
    categoria: "Tecnología Cuántica",
    titulo: "Seguridad cuántica",
    descripcion: "Aprovechando física cuántica para proteger comunicaciones del futuro.",
    enlace: "/innovacion/tecnologias-cuanticas",
    imagen: "/assets/Conectividad.jpg"
  },
  {
    categoria: "Inteligencia Artificial",
    titulo: "Redes impulsadas por IA",
    descripcion: "Infraestructura inteligente que aprende, predice y se auto-optimiza.",
    enlace: "/innovacion/redes-ia",
    imagen: "/assets/seguridad.jpg"
  },
  {
    categoria: "Automatización",
    titulo: "Gestión autónoma de redes",
    descripcion: "Reducción drástica de tiempos operativos mediante automatización completa.",
    enlace: "/innovacion/automatizacion",
    imagen: "/assets/automatizacion.jpg"
  }
];

// Servicios principales (se mantiene)
export const serviciosDestacados: ServicioDestacado[] = [
  {
    titulo: "Infraestructura de nube e IA",
    descripcion: "Conectividad de alto rendimiento diseñada para centros de datos modernos y cargas de trabajo de inteligencia artificial.",
    icono: "nube",
    enlace: "/soluciones/proveedores-servicios"
  },
  {
    titulo: "Redes de telecomunicaciones",
    descripcion: "Soluciones para operadores que necesitan velocidad, capacidad y confiabilidad sin compromisos.",
    icono: "red",
    enlace: "/soluciones/telecomunicaciones"
  },
  {
    titulo: "Operaciones de misión crítica",
    descripcion: "Infraestructura ultra-confiable para sectores donde cada segundo cuenta y la continuidad es vital.",
    icono: "escudo",
    enlace: "/sectores/empresas-criticas"
  }
];

// ✅ NUEVO: Sección “Advancing connectivity for AI” (3 cards grandes con imagen)
export const aiConnectivity = [
  {
    titulo: "AI & Cloud providers",
    descripcion: "Infraestructura para cargas de IA, data centers y redes de alto rendimiento.",
    enlace: "/sectores/infraestructura-digital",
    imagen: "/assets/infraestructura_it.jpg"
  },
  {
    titulo: "Telecomunicaciones",
    descripcion: "Capacidad, resiliencia y optimización para redes a gran escala.",
    enlace: "/soluciones/telecomunicaciones",
    imagen: "/assets/telecomunicacion.jpg"
  },
  {
    titulo: "Empresas críticas",
    descripcion: "Continuidad operativa y seguridad para energía, recursos y misión crítica.",
    enlace: "/sectores/empresas-criticas",
    imagen: "/assets/Energia_recursos.jpg"
  }
] as const;

// Estadísticas de impacto
export const estadisticas = [
  {
    numero: "150+",
    label: "Países conectados"
  },
  {
    numero: "5,000+",
    label: "Clientes empresariales"
  },
  {
    numero: "99.99%",
    label: "Disponibilidad garantizada"
  },
  {
    numero: "40%",
    label: "Reducción de emisiones"
  }
];

// Últimas noticias
export const ultimasNoticias: Noticia[] = [
  {
    titulo: "AUDITEL presenta avances en comunicaciones cuánticas",
    resumen: "Nueva tecnología de distribución de claves cuánticas alcanza récord de distancia en pruebas de campo.",
    imagen: "/assets/cuantico.jpg",
    fecha: "15 de enero, 2026",
    enlace: "/noticias"
  },
  {
    titulo: "Alianza estratégica para ciudades inteligentes",
    resumen: "Colaboración con gobiernos municipales para desplegar infraestructura 5G en 20 ciudades.",
    imagen: "/assets/5G.jpg",
    fecha: "10 de enero, 2026",
    enlace: "/noticias"
  },
  {
    titulo: "Compromiso con energía renovable",
    resumen: "AUDITEL alcanza 100% de operaciones con energía limpia a nivel global.",
    imagen: "/assets/renovable.jpg",
    fecha: "5 de enero, 2026",
    enlace: "/noticias"
  }
];