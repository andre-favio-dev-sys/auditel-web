// src/data/carouselItems.ts

export interface CarouselItem {
  title: string;
  description: string;
  image: string;
}

export const homeSolutions: CarouselItem[] = [
  {
    title: 'Redes SD-WAN',
    description: 'Optimización inteligente de tráfico entre múltiples sedes con reducción de costos',
    image: '/assets/solution-sdwan.jpg'
  },
  {
    title: 'Data Center',
    description: 'Infraestructura para centros de datos modernos y escalables',
    image: '/assets/solution-datacenter.jpg'
  },
  {
    title: 'IoT Industrial',
    description: 'Conectividad para dispositivos inteligentes en entornos productivos',
    image: '/assets/solution-iot.jpg'
  },
  {
    title: 'Seguridad Perimetral',
    description: 'Protección avanzada en todos los puntos de acceso a tu red',
    image: '/assets/solution-perimeter.jpg'
  },
  {
    title: 'WiFi Empresarial',
    description: 'Cobertura de alta densidad para oficinas y espacios corporativos',
    image: '/assets/solution-wifi.jpg'
  }
];

export const sectorSolutions: CarouselItem[] = [
  {
    title: 'Conectividad de última milla',
    description: 'Soluciones de fibra óptica para llevar internet de alta velocidad a zonas urbanas y rurales',
    image: '/assets/carousel-1.jpg'
  },
  {
    title: 'Redes privadas empresariales',
    description: 'Infraestructura dedicada con control total sobre seguridad y rendimiento',
    image: '/assets/carousel-2.jpg'
  },
  {
    title: 'Centros de datos modernos',
    description: 'Diseño e implementación de infraestructura para data centers de alto rendimiento',
    image: '/assets/carousel-3.jpg'
  },
  {
    title: 'Soluciones SD-WAN',
    description: 'Optimización de redes WAN mediante software-defined networking',
    image: '/assets/carousel-4.jpg'
  },
  {
    title: 'Migración a la nube',
    description: 'Conectividad optimizada para workloads híbridos y multi-cloud',
    image: '/assets/carousel-5.jpg'
  }
];