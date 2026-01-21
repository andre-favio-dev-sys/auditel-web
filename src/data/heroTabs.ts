// src/data/heroTabs.ts

export interface HeroTab {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export const heroTabs: HeroTab[] = [
  {
    id: 'connectivity',
    title: 'CONECTIVIDAD',
    subtitle: 'Infraestructura de red',
    description: 'Redes de alta velocidad con disponibilidad garantizada para operaciones críticas',
    image: '/assets/Conectividad.jpg'
  },
  {
    id: 'security',
    title: 'CIBERSEGURIDAD',
    subtitle: 'Protección avanzada',
    description: 'Soluciones multicapa de seguridad para proteger tus activos digitales',
    image: '/assets/conexion.jpg'
  },
  {
    id: 'support',
    title: 'SOPORTE 24/7',
    subtitle: 'Asistencia permanente',
    description: 'Equipo técnico disponible en todo momento para garantizar continuidad',
    image: '/assets/hero-support.jpg'
  },
  {
    id: 'cloud',
    title: 'SOLUCIONES CLOUD',
    subtitle: 'Migración y optimización',
    description: 'Conectividad optimizada para entornos híbridos y multi-cloud',
    image: '/assets/hero-cloud.jpg'
  },
  {
    id: 'consulting',
    title: 'CONSULTORÍA TI',
    subtitle: 'Estrategia digital',
    description: 'Diseño de arquitecturas tecnológicas alineadas a objetivos de negocio',
    image: '/assets/hero-consulting.jpg'
  }
];