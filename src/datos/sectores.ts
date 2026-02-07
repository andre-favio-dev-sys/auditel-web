// src/datos/sectores.ts

export interface Sector {
  id: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  imagen: string;
  caracteristicas: string[];
}

export const sectores: Sector[] = [
  {
    id: "empresas-criticas",
    titulo: "Empresas críticas",
    subtitulo: "Energía y recursos",
    descripcion: "Conectividad robusta diseñada para entornos exigentes donde la continuidad operativa es esencial.",
    imagen: "/assets/Conectividad.jpg",
    caracteristicas: [
      "Infraestructura de misión crítica",
      "Alta disponibilidad garantizada",
      "Seguridad avanzada"
    ]
  },
  {
    id: "infraestructura-digital",
    titulo: "Infraestructura digital",
    subtitulo: "Centros de datos empresariales",
    descripcion: "Soluciones escalables para soportar la transformación digital de organizaciones de cualquier tamaño.",
    imagen: "/assets/digital.jpg",
    caracteristicas: [
      "Arquitecturas abiertas",
      "Rendimiento optimizado",
      "Integración modular"
    ]
  },
  {
    id: "manufactura",
    titulo: "Manufactura",
    subtitulo: "Producción industrial",
    descripcion: "Conectividad que impulsa la automatización y eficiencia en procesos productivos modernos.",
    imagen: "/assets/Manufactura.jpg",
    caracteristicas: [
      "Conectividad industrial",
      "Bajo tiempo de latencia",
      "Integración con IoT"
    ]
  },
  {
    id: "entretenimiento",
    titulo: "Entretenimiento",
    subtitulo: "Estadios y eventos masivos",
    descripcion: "Redes de alto desempeño para experiencias inmersivas en eventos de gran escala.",
    imagen: "/assets/estadio.jpg",
    caracteristicas: [
      "Capacidad masiva de usuarios",
      "Experiencias interactivas",
      "Cobertura completa"
    ]
  },
  {
    id: "transporte",
    titulo: "Transporte y logística",
    subtitulo: "Movilidad conectada",
    descripcion: "Infraestructura que habilita la logística inteligente y el transporte del futuro.",
    imagen: "/assets/movilidad_inteligente.jpg",
    caracteristicas: [
      "Seguimiento en tiempo real",
      "Conectividad vehicular",
      "Optimización de rutas"
    ]
  }
];

export const categoriasServicio = [
  {
    titulo: "Proveedores de servicios",
    descripcion: "Operadores de cable y telecomunicaciones",
    enlace: "/soluciones/proveedores-servicios"
  },
  {
    titulo: "Proveedores de nube",
    descripcion: "Infraestructura cloud avanzada",
    // Si NO tienes esta página, cámbialo por una que sí exista o elimínalo del menú/lista
    enlace: "/soluciones/proveedores-nube"
  },
  {
    titulo: "Empresas de telecomunicaciones",
    descripcion: "Redes de alto rendimiento y conectividad segura",
    enlace: "/soluciones/telecomunicaciones"
  },
  {
    titulo: "Entidades públicas",
    descripcion: "Defensa, gobierno federal y educación",
    enlace: "/soluciones/sector-publico"
  }
];
