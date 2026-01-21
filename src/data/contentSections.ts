// src/data/contentSections.ts

export interface ContentSection {
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  ctaText?: string;
  ctaLink?: string;
}

export const homeContentSections: ContentSection[] = [
  {
    title: 'Conectividad empresarial de alto rendimiento',
    description: 'Implementamos infraestructura de red robusta y escalable que garantiza máxima disponibilidad para tus operaciones críticas. Desde fibra óptica dedicada hasta redes SD-WAN, diseñamos soluciones adaptadas a las demandas de tu negocio.',
    features: [
      'Fibra óptica dedicada hasta 10 Gbps',
      'SLA de disponibilidad del 99.9%',
      'Redundancia automática ante fallos',
      'Monitoreo proactivo 24/7/365'
    ],
    image: '/assets/Conectividad.jpg',
    imageAlt: 'Conectividad empresarial',
    ctaText: 'Solicitar consultoría',
    ctaLink: '/contact'
  },
  {
    title: 'Ciberseguridad integral multicapa',
    description: 'Protegemos tu infraestructura con sistemas de seguridad de última generación. Desde firewalls avanzados hasta sistemas de detección de intrusiones, implementamos defensas robustas contra amenazas digitales.',
    features: [
      'Firewall de próxima generación (NGFW)',
      'Prevención de intrusiones en tiempo real',
      'Auditorías de seguridad periódicas',
      'Cumplimiento normativo garantizado'
    ],
    image: '/assets/seguridad.jpg',
    imageAlt: 'Ciberseguridad',
    ctaText: 'Solicitar consultoría',
    ctaLink: '/contact'
  },
  {
    title: 'Transformación digital empresarial',
    description: 'Acompañamos tu evolución tecnológica con consultoría especializada y soluciones cloud. Diseñamos estrategias que optimizan procesos, reducen costos y potencian la competitividad de tu organización.',
    features: [
      'Migración a cloud híbrido o público',
      'Automatización de procesos IT',
      'Optimización de infraestructura existente',
      'ROI medible en cada proyecto'
    ],
    image: '/assets/conexion.jpg',
    imageAlt: 'Transformación digital',
    ctaText: 'Solicitar consultoría',
    ctaLink: '/contact'
  }
];

export const sectorDetailSections: ContentSection[] = [
  {
    title: 'Retail y comercio electrónico',
    description: 'Soluciones de conectividad diseñadas para entornos de alto tráfico transaccional. Soportamos operaciones multicanal con infraestructura que garantiza disponibilidad en puntos de venta físicos y plataformas digitales.',
    features: [
      'Conectividad redundante en todas las sucursales',
      'Integración de sistemas POS en la nube',
      'Monitoreo en tiempo real de inventarios',
      'Soporte para IoT y beacons de marketing'
    ],
    image: '/assets/digital.jpg',
    imageAlt: 'Retail',
    ctaText: 'Consultar solución',
    ctaLink: '/contact'
  },
  {
    title: 'Sector salud y hospitales',
    description: 'Infraestructura de misión crítica para instituciones médicas. Diseñamos redes seguras que cumplen con normativas de protección de datos médicos mientras garantizan disponibilidad total para sistemas vitales.',
    features: [
      'Transferencia rápida de imágenes médicas PACS',
      'Segmentación de redes por áreas críticas',
      'Cumplimiento normativo en protección de datos',
      'Soporte para telemedicina y monitoreo remoto'
    ],
    image: '/assets/detail-health.jpg',
    imageAlt: 'Salud',
    ctaText: 'Consultar solución',
    ctaLink: '/contact'
  },
  {
    title: 'Manufactura e industria 4.0',
    description: 'Conectividad industrial robusta para plantas de producción. Integramos redes OT/IT que soportan automatización, IoT industrial y análisis de datos en tiempo real sin comprometer la seguridad operacional.',
    features: [
      'Redes industriales certificadas para ambientes hostiles',
      'Integración de sensores IoT y sistemas SCADA',
      'QoS avanzado para aplicaciones críticas',
      'Edge computing para procesamiento local'
    ],
    image: '/assets/detail-manufacturing.jpg',
    imageAlt: 'Manufactura',
    ctaText: 'Consultar solución',
    ctaLink: '/contact'
  }
];