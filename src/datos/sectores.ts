// src/datos/sectores.ts

export interface Sector {
  id: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  imagen: string;
  caracteristicas: string[];
  categoria?: string; // Para agruparlos en el index
}

export const sectores: Sector[] = [
  // ========== EMPRESAS CRÍTICAS DE MISIÓN ==========
  {
    id: "empresas-criticas",
    titulo: "Energía y recursos",
    subtitulo: "Empresas críticas de misión",
    descripcion: "Infraestructura robusta para operaciones críticas en generación y distribución de energía.",
    imagen: "/assets/Energia_recursos.jpg",
    categoria: "empresas-criticas",
    caracteristicas: [
      "Infraestructura de misión crítica",
      "Alta disponibilidad garantizada (99.999%)",
      "Seguridad avanzada con cifrado end-to-end",
      "Redundancia en todos los niveles",
      "Soporte 24/7 para operaciones críticas"
    ]
  },
  {
    id: "infraestructura-digital",
    titulo: "Infraestructura IT empresarial",
    subtitulo: "Centros de datos empresariales",
    descripcion: "Soluciones para centros de datos y redes corporativas de alto rendimiento.",
    imagen: "/assets/infraestructura_it.jpg",
    categoria: "empresas-criticas",
    caracteristicas: [
      "Arquitecturas escalables y flexibles",
      "Rendimiento optimizado para cargas intensivas",
      "Integración con cloud híbrido",
      "Automatización de operaciones",
      "Monitoreo en tiempo real"
    ]
  },
  {
    id: "manufactura",
    titulo: "Manufactura",
    subtitulo: "Producción industrial",
    descripcion: "Conectividad industrial para automatización y producción inteligente.",
    imagen: "/assets/Manufactura.jpg",
    categoria: "empresas-criticas",
    caracteristicas: [
      "Conectividad industrial de baja latencia",
      "Integración completa con IoT y sensores",
      "Soporte para protocolos industriales",
      "Redes deterministas para control en tiempo real",
      "Segmentación para seguridad operacional"
    ]
  },

  // ========== PROVEEDORES DE SERVICIOS ==========
  {
    id: "operadores-cable",
    titulo: "Operadores de cable",
    subtitulo: "Proveedores de servicios",
    descripcion: "Redes de fibra óptica y cable para servicios de banda ancha de alta velocidad.",
    imagen: "/assets/operador_cable.jpg",
    categoria: "proveedores-servicios",
    caracteristicas: [
      "Infraestructura DOCSIS 3.1 y 4.0",
      "Redes HFC de alto rendimiento",
      "Migración a FTTH planificada",
      "Gestión de red unificada",
      "Calidad de servicio garantizada"
    ]
  },
  {
    id: "telecomunicaciones",
    titulo: "Proveedores de telecomunicaciones",
    subtitulo: "Proveedores de servicios",
    descripcion: "Soluciones para redes móviles, fijas y convergentes de próxima generación.",
    imagen: "/assets/teleco_2.jpg",
    categoria: "proveedores-servicios",
    caracteristicas: [
      "Redes 5G standalone y non-standalone",
      "Core virtualizado y cloud-native",
      "Network slicing para servicios diferenciados",
      "Edge computing integrado",
      "Automatización con IA/ML"
    ]
  },
  {
    id: "neutral-host",
    titulo: "Hosts neutros",
    subtitulo: "Proveedores de servicios",
    descripcion: "Infraestructura compartida para múltiples operadores y servicios.",
    imagen: "/assets/host.jpg",
    categoria: "proveedores-servicios",
    caracteristicas: [
      "Infraestructura multi-operador",
      "Modelo de negocio flexible",
      "Cobertura en espacios cerrados",
      "Soluciones DAS y small cells",
      "Gestión centralizada de múltiples tenants"
    ]
  },

  // ========== SECTOR PÚBLICO ==========
  {
    id: "defensa",
    titulo: "Defensa",
    subtitulo: "Sector público",
    descripcion: "Redes ultra-seguras para comunicaciones militares y de seguridad nacional.",
    imagen: "/assets/defensa.jpg",
    categoria: "sector-publico",
    caracteristicas: [
      "Certificaciones de seguridad militar",
      "Comunicaciones cifradas de grado militar",
      "Redes aisladas y segregadas",
      "Resistencia a ataques cibernéticos",
      "Cumplimiento con estándares FIPS 140-3"
    ]
  },
  {
    id: "gobierno",
    titulo: "Gobierno federal",
    subtitulo: "Sector público",
    descripcion: "Infraestructura confiable para servicios gubernamentales y ciudadanos.",
    imagen: "/assets/gobierno.jpg",
    categoria: "sector-publico",
    caracteristicas: [
      "Plataformas de gobierno digital",
      "Cumplimiento normativo integral",
      "Alta disponibilidad para servicios críticos",
      "Seguridad de datos ciudadanos",
      "Interoperabilidad entre agencias"
    ]
  },
  {
    id: "banda-ancha-publica",
    titulo: "Banda ancha pública",
    subtitulo: "Sector público",
    descripcion: "Conectividad inclusiva para reducir la brecha digital.",
    imagen: "/assets/banda_ancha.jpg",
    categoria: "sector-publico",
    caracteristicas: [
      "Cobertura en zonas rurales y remotas",
      "Programas de inclusión digital",
      "Tecnologías de acceso universal",
      "Modelos sostenibles de financiamiento",
      "Impacto social medible"
    ]
  },
  {
    id: "seguridad-publica",
    titulo: "Seguridad pública",
    subtitulo: "Sector público",
    descripcion: "Comunicaciones críticas para servicios de emergencia y respuesta rápida.",
    imagen: "/assets/seguridad_publica.jpg",
    categoria: "sector-publico",
    caracteristicas: [
      "Redes LTE/5G dedicadas para emergencias",
      "Prioridad y preemption de llamadas",
      "Interoperabilidad entre cuerpos de seguridad",
      "Push-to-talk sobre LTE",
      "Resistencia a desastres naturales"
    ]
  },
  {
    id: "educacion",
    titulo: "Investigación y educación",
    subtitulo: "Sector público",
    descripcion: "Redes avanzadas para instituciones académicas y centros de investigación.",
    imagen: "/assets/investigacion.jpg",
    categoria: "sector-publico",
    caracteristicas: [
      "Redes de alta velocidad para campus",
      "Infraestructura para HPC y Big Data",
      "Colaboración científica internacional",
      "Laboratorios remotos y virtuales",
      "Plataformas de e-learning escalables"
    ]
  },
  {
    id: "ciudades-inteligentes",
    titulo: "Ciudades inteligentes",
    subtitulo: "Sector público",
    descripcion: "Infraestructura IoT para gestión urbana eficiente y sostenible.",
    imagen: "/assets/ciudad_inteligente.jpg",
    categoria: "sector-publico",
    caracteristicas: [
      "Plataforma IoT urbana unificada",
      "Gestión inteligente de tráfico",
      "Iluminación adaptativa y eficiente",
      "Monitoreo ambiental en tiempo real",
      "Servicios ciudadanos digitales"
    ]
  },

  // ========== OTROS SECTORES ==========
  {
    id: "entretenimiento",
    titulo: "Estadios, arenas y entretenimiento",
    subtitulo: "Eventos masivos",
    descripcion: "Experiencias conectadas para grandes eventos y audiencias masivas.",
    imagen: "/assets/estadio.jpg",
    categoria: "otros",
    caracteristicas: [
      "Capacidad para 50,000+ usuarios concurrentes",
      "Experiencias inmersivas con AR/VR",
      "Cobertura 5G de alta densidad",
      "Monetización de servicios digitales",
      "Analíticas de audiencia en tiempo real"
    ]
  },
  {
    id: "transporte",
    titulo: "Transporte y logística",
    subtitulo: "Movilidad conectada",
    descripcion: "Conectividad para movilidad inteligente y optimización de cadenas de suministro.",
    imagen: "/assets/movilidad_inteligente.jpg",
    categoria: "otros",
    caracteristicas: [
      "Seguimiento en tiempo real de flotas",
      "Conectividad V2X para vehículos autónomos",
      "Optimización de rutas con IA",
      "Telemetría y diagnóstico remoto",
      "Integración con sistemas de gestión"
    ]
  }
];

// Funciones helper
export const getSectorById = (id: string) => 
  sectores.find((s) => s.id === id);

export const getSectoresPorCategoria = (categoria: string) =>
  sectores.filter((s) => s.categoria === categoria);

export const getCategoriasUnicas = () => {
  const categorias = new Set(sectores.map(s => s.categoria).filter(Boolean));
  return Array.from(categorias);
};