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

// Hero principal
export const heroPrincipal: SeccionHero = {
  titulo: "Conectividad para la era de la inteligencia artificial",
  subtitulo: "AUDITEL en el Congreso Mundial de Tecnología 2026",
  descripcion: "Impulsando redes de próxima generación que transforman industrias completas",
  textoCTA: "Descubre nuestras innovaciones",
  enlaceCTA: "/innovacion",
  imagenFondo: "/assets/conexion.jpg"
};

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
    imagen: "/assets/tema-automatizacion.jpg"
  }
];

// Servicios principales
export const serviciosDestacados: ServicioDestacado[] = [
  {
    titulo: "Infraestructura de nube e IA",
    descripcion: "Conectividad de alto rendimiento diseñada para centros de datos modernos y cargas de trabajo de inteligencia artificial.",
    icono: "nube",
    enlace: "/soluciones/proveedores-nube"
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
    imagen: "/assets/noticia-cuantica.jpg",
    fecha: "15 de enero, 2026",
    enlace: "/noticias/avances-cuanticos"
  },
  {
    titulo: "Alianza estratégica para ciudades inteligentes",
    resumen: "Colaboración con gobiernos municipales para desplegar infraestructura 5G en 20 ciudades.",
    imagen: "/assets/noticia-ciudades.jpg",
    fecha: "10 de enero, 2026",
    enlace: "/noticias/ciudades-inteligentes"
  },
  {
    titulo: "Compromiso con energía renovable",
    resumen: "AUDITEL alcanza 100% de operaciones con energía limpia a nivel global.",
    imagen: "/assets/noticia-sostenibilidad.jpg",
    fecha: "5 de enero, 2026",
    enlace: "/noticias/energia-renovable"
  }
];