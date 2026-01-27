// src/datos/subpaginas.ts

export interface ContenidoPagina {
  titulo: string;
  subtitulo: string;
  descripcion: string;
  imagenHero: string;
  beneficios: string[];
  caracteristicas: {
    titulo: string;
    descripcion: string;
  }[];
  ctaTitulo: string;
  ctaDescripcion: string;
}

// ========== SECTORES ==========

export const sectoresDetalle: Record<string, ContenidoPagina> = {
  'empresas-criticas': {
    titulo: 'Empresas críticas',
    subtitulo: 'Energía y recursos',
    descripcion: 'En sectores como energía, petróleo y gas, donde un minuto de inactividad puede costar millones, la conectividad no es negociable. Diseñamos infraestructura que opera bajo las condiciones más extremas sin comprometer rendimiento.',
    imagenHero: '/assets/sector-energia.jpg',
    beneficios: [
      'Uptime del 99.999% (cinco nueves) - menos de 5 minutos de inactividad anual',
      'Redundancia N+2 en enlaces críticos y fuentes de energía',
      'Failover automático en menos de 50 milisegundos',
      'Certificaciones para ambientes explosivos (ATEX/IECEx)'
    ],
    caracteristicas: [
      {
        titulo: 'Arquitectura Zero Single Point of Failure',
        descripcion: 'Topología mesh con rutas redundantes físicas y lógicas. Si un componente falla, el tráfico se reroutea instantáneamente sin pérdida de sesión. Probado en refinerías, plataformas offshore y plantas nucleares.'
      },
      {
        titulo: 'Telemetría predictiva con Machine Learning',
        descripcion: 'Sensores IoT en equipos críticos recolectan 10,000+ métricas por segundo. Algoritmos de ML predicen fallos con 14 días de anticipación, permitiendo mantenimiento programado sin interrupciones.'
      },
      {
        titulo: 'Seguridad ICS/SCADA especializada',
        descripcion: 'Firewalls industriales con inspección profunda de protocolos OT (Modbus, DNP3, IEC 61850). Segmentación de red con DMZ entre IT/OT. Cumplimiento NERC CIP, ISA/IEC 62443.'
      }
    ],
    ctaTitulo: '¿Operaciones que no pueden detenerse?',
    ctaDescripcion: 'Descubre cómo protegemos plantas de generación, refinerías y operaciones críticas 24/7/365'
  },
  
  'infraestructura-digital': {
    titulo: 'Infraestructura digital',
    subtitulo: 'Centros de datos modernos',
    descripcion: 'Los datacenters hyperscale de hoy procesan exabytes de datos diarios. Requieren redes que escalen horizontalmente sin cuellos de botella, con latencias medidas en microsegundos y capacidad de crecer 10x sin rediseño arquitectónico.',
    imagenHero: '/assets/sector-datacenter.jpg',
    beneficios: [
      'Arquitectura spine-leaf sin bloqueo con bandwidth 1:1',
      'RDMA over Converged Ethernet (RoCE v2) para cargas HPC/AI',
      'Escalamiento de 10G → 400G sin reemplazo de cableado',
      'Power Usage Effectiveness (PUE) < 1.3 con cooling inteligente'
    ],
    caracteristicas: [
      {
        titulo: 'Fabric CLOS multi-tier',
        descripcion: 'Topología leaf-spine con hasta 4 niveles para datacenters de 100,000+ servidores. ECMP (Equal-Cost Multi-Path) distribuye tráfico entre múltiples uplinks. PortChannels con LACP para agregación. Cualquier servidor alcanza otro en máximo 3 saltos.'
      },
      {
        titulo: 'SDN con controlador centralizado',
        descripcion: 'Orquestador que programa switches via OpenFlow/gRPC. Provisioning de VLANs/VXLANs en segundos sin tocar CLI. Telemetry streaming con gNMI para visibilidad en tiempo real. Intent-based networking: defines política de negocio, el sistema la implementa.'
      },
      {
        titulo: 'Storage fabric para All-Flash',
        descripcion: 'NVMe-oF (over Fabrics) con latencias <100μs. Soporte para SANs Fibre Channel 32G y iSCSI 100G simultáneamente. Lossless Ethernet con PFC (Priority Flow Control) para aplicaciones que no toleran drops.'
      }
    ],
    ctaTitulo: '¿Construyendo el datacenter del futuro?',
    ctaDescripcion: 'Arquitecturas que escalan de 100 a 100,000 servidores sin rediseño'
  },

  'manufactura': {
    titulo: 'Manufactura',
    subtitulo: 'Producción industrial',
    descripcion: 'Conectividad robusta que habilita automatización avanzada y producción inteligente en tiempo real.',
    imagenHero: '/assets/sector-manufactura.jpg',
    beneficios: [
      'Latencia ultra-baja (<1ms) para control en tiempo real',
      'Integración con sistemas IoT industriales',
      'Conectividad 5G privada para plantas',
      'Segmentación de red por prioridad'
    ],
    caracteristicas: [
      {
        titulo: 'Edge computing integrado',
        descripcion: 'Procesamiento local para decisiones en milisegundos directamente en planta.'
      },
      {
        titulo: 'Redes deterministas',
        descripcion: 'Garantía de tiempo de respuesta para procesos críticos de manufactura.'
      },
      {
        titulo: 'Protocolos industriales',
        descripcion: 'Compatibilidad nativa con OPC-UA, PROFINET, Modbus y estándares IIoT.'
      }
    ],
    ctaTitulo: 'Transforma tu producción',
    ctaDescripcion: 'Implementa Industria 4.0 con conectividad de nivel industrial'
  },

  'transporte': {
    titulo: 'Transporte y logística',
    subtitulo: 'Movilidad conectada',
    descripcion: 'Infraestructura que habilita logística inteligente, flotas conectadas y operaciones optimizadas.',
    imagenHero: '/assets/sector-transporte.jpg',
    beneficios: [
      'Rastreo GPS en tiempo real',
      'Optimización automática de rutas',
      'Conectividad vehicular (V2X)',
      'Integración con sistemas de gestión'
    ],
    caracteristicas: [
      {
        titulo: 'Conectividad móvil',
        descripcion: 'Cobertura continua para vehículos en movimiento sin pérdida de conexión.'
      },
      {
        titulo: 'Análisis predictivo',
        descripcion: 'Machine learning para anticipar mantenimiento y optimizar operaciones.'
      },
      {
        titulo: 'Plataforma unificada',
        descripcion: 'Panel central que integra flotas, almacenes y centros de distribución.'
      }
    ],
    ctaTitulo: 'Optimiza tu cadena logística',
    ctaDescripcion: 'Reduce costos y mejora tiempos de entrega con conectividad inteligente'
  },

  'entretenimiento': {
    titulo: 'Entretenimiento',
    subtitulo: 'Estadios, arenas y eventos masivos',
    descripcion: 'Infraestructura de alta capacidad para experiencias inmersivas en eventos con miles de asistentes.',
    imagenHero: '/assets/sector-estadios.jpg',
    beneficios: [
      'Capacidad para 50,000+ usuarios simultáneos',
      'Streaming 4K sin interrupciones',
      'WiFi 6E de alto desempeño',
      'Experiencias interactivas AR/VR'
    ],
    caracteristicas: [
      {
        titulo: 'Densidad extrema',
        descripcion: 'Gestión de miles de conexiones por metro cuadrado sin degradación.'
      },
      {
        titulo: 'Edge caching',
        descripcion: 'Contenido local para reducir latencia y mejorar experiencia de streaming.'
      },
      {
        titulo: 'Monetización digital',
        descripcion: 'Plataforma para servicios premium, publicidad dirigida y ventas in-app.'
      }
    ],
    ctaTitulo: 'Mejora la experiencia de tus eventos',
    ctaDescripcion: 'Implementa conectividad de nivel mundial para tus instalaciones'
  }
};

// ========== SOLUCIONES ==========

export const solucionesDetalle: Record<string, ContenidoPagina> = {
  'proveedores-servicios': {
    titulo: 'Proveedores de servicios',
    subtitulo: 'Operadores de cable y telecomunicaciones',
    descripcion: 'Infraestructura escalable para operadores que necesitan ofrecer servicios de banda ancha de alta velocidad.',
    imagenHero: '/assets/solucion-proveedores.jpg',
    beneficios: [
      'Arquitectura abierta multi-vendor',
      'Reducción de CapEx hasta 35%',
      'Time-to-market acelerado',
      'Gestión simplificada de red'
    ],
    caracteristicas: [
      {
        titulo: 'DOCSIS 4.0 ready',
        descripcion: 'Preparado para velocidades de 10Gbps downstream sobre infraestructura de cable existente.'
      },
      {
        titulo: 'Virtualización de funciones',
        descripcion: 'NFV para servicios ágiles sin dependencia de hardware propietario.'
      },
      {
        titulo: 'Orquestación automatizada',
        descripcion: 'Despliegue de servicios en minutos con zero-touch provisioning.'
      }
    ],
    ctaTitulo: 'Moderniza tu red de acceso',
    ctaDescripcion: 'Migra a arquitecturas abiertas y reduce costos operativos'
  },

  'telecomunicaciones': {
    titulo: 'Telecomunicaciones',
    subtitulo: 'Redes móviles de próxima generación',
    descripcion: 'Soluciones 5G standalone y cloud-native para operadores móviles que buscan diferenciación.',
    imagenHero: '/assets/solucion-5g.jpg',
    beneficios: [
      '5G SA con network slicing',
      'Core cloud-native',
      'Open RAN compatible',
      'Edge computing distribuido'
    ],
    caracteristicas: [
      {
        titulo: 'Network slicing dinámico',
        descripcion: 'Múltiples redes virtuales sobre infraestructura física compartida.'
      },
      {
        titulo: 'Multi-access edge computing',
        descripcion: 'Procesamiento en el borde para servicios de ultra-baja latencia.'
      },
      {
        titulo: 'API-first design',
        descripcion: 'Exposición de capacidades de red como servicios programables.'
      }
    ],
    ctaTitulo: 'Lanza servicios 5G diferenciados',
    ctaDescripcion: 'Monetiza tu red con nuevos modelos de negocio'
  },

  'sector-publico': {
    titulo: 'Sector público',
    subtitulo: 'Gobierno, defensa y servicios ciudadanos',
    descripcion: 'Infraestructura segura y confiable para servicios gubernamentales críticos y comunicaciones oficiales.',
    imagenHero: '/assets/solucion-gobierno.jpg',
    beneficios: [
      'Cumplimiento normativo garantizado',
      'Seguridad nivel gubernamental',
      'Interoperabilidad entre agencias',
      'Resiliencia ante desastres'
    ],
    caracteristicas: [
      {
        titulo: 'Redes segregadas',
        descripcion: 'Separación física y lógica entre tráfico clasificado y público.'
      },
      {
        titulo: 'Cifrado de grado militar',
        descripcion: 'Protección de comunicaciones con estándares FIPS 140-2/3.'
      },
      {
        titulo: 'Continuidad operativa',
        descripcion: 'Diseño anti-desastres con recuperación automática.'
      }
    ],
    ctaTitulo: 'Protege tus comunicaciones críticas',
    ctaDescripcion: 'Infraestructura de nivel gubernamental para servicios ciudadanos'
  },

  'ciudades-inteligentes': {
    titulo: 'Ciudades inteligentes',
    subtitulo: 'Infraestructura urbana conectada',
    descripcion: 'Plataforma IoT integral para gestión eficiente de servicios urbanos y calidad de vida ciudadana.',
    imagenHero: '/assets/solucion-smart-city.jpg',
    beneficios: [
      'Plataforma IoT unificada',
      'Reducción de costos operativos urbanos',
      'Mejora en calidad del aire y tráfico',
      'Servicios ciudadanos digitales'
    ],
    caracteristicas: [
      {
        titulo: 'Sensórica distribuida',
        descripcion: 'Miles de sensores IoT gestionados centralmente para monitoreo urbano.'
      },
      {
        titulo: 'Analítica en tiempo real',
        descripcion: 'Dashboard ejecutivo con insights accionables sobre operación urbana.'
      },
      {
        titulo: 'Integración de servicios',
        descripcion: 'Conexión de alumbrado, tráfico, residuos, agua y seguridad en una plataforma.'
      }
    ],
    ctaTitulo: 'Construye la ciudad del futuro',
    ctaDescripcion: 'Transforma tu municipio con tecnología de punta'
  }
};

// ========== NOSOTROS ==========

export const nosotrosDetalle: Record<string, ContenidoPagina> = {
  'carreras': {
    titulo: 'Carreras en AUDITEL',
    subtitulo: 'Únete a nuestro equipo',
    descripcion: 'Construye tu carrera en una empresa que está transformando la conectividad global. Ofrecemos un ambiente innovador, proyectos desafiantes y oportunidades de crecimiento profesional.',
    imagenHero: '/assets/hero-carreras.jpg',
    beneficios: [
      'Trabajo en proyectos de impacto global',
      'Desarrollo profesional continuo',
      'Ambiente colaborativo e innovador',
      'Compensación competitiva y beneficios'
    ],
    caracteristicas: [
      {
        titulo: 'Cultura de innovación',
        descripcion: 'Fomentamos la creatividad y el pensamiento disruptivo. Cada miembro del equipo tiene voz para proponer mejoras e innovaciones.'
      },
      {
        titulo: 'Crecimiento profesional',
        descripcion: 'Programas de capacitación, mentorías y oportunidades de certificación en las últimas tecnologías.'
      },
      {
        titulo: 'Balance vida-trabajo',
        descripcion: 'Horarios flexibles, trabajo remoto híbrido y políticas que priorizan el bienestar del equipo.'
      }
    ],
    ctaTitulo: '¿Listo para dar el siguiente paso?',
    ctaDescripcion: 'Explora nuestras posiciones abiertas y únete a un equipo global de expertos'
  },
  
  'sostenibilidad': {
    titulo: 'Sostenibilidad',
    subtitulo: 'Compromiso con el planeta',
    descripcion: 'En AUDITEL, la sostenibilidad no es una opción, es una responsabilidad. Trabajamos activamente para reducir nuestro impacto ambiental mientras impulsamos la transformación digital responsable.',
    imagenHero: '/assets/hero-sostenibilidad.jpg',
    beneficios: [
      '100% energía renovable en operaciones',
      'Reducción del 40% en emisiones desde 2020',
      '85% de materiales reciclables en productos',
      'Programas de economía circular activos'
    ],
    caracteristicas: [
      {
        titulo: 'Eficiencia energética',
        descripcion: 'Diseñamos equipos que consumen hasta 40% menos energía sin comprometer rendimiento, reduciendo la huella de carbono de nuestros clientes.'
      },
      {
        titulo: 'Economía circular',
        descripcion: 'Programas de retorno, remanufactura y reciclaje que extienden el ciclo de vida de nuestros productos.'
      },
      {
        titulo: 'Cadena de suministro responsable',
        descripcion: 'Auditorías rigurosas de proveedores para garantizar prácticas laborales éticas y ambientalmente responsables.'
      }
    ],
    ctaTitulo: 'Conoce más sobre nuestras iniciativas',
    ctaDescripcion: 'Descarga nuestro reporte anual de sostenibilidad y transparencia'
  }
};

// ========== INNOVACIÓN ==========

export const innovacionDetalle: Record<string, ContenidoPagina> = {
  'tecnologias-cuanticas': {
    titulo: 'Tecnologías cuánticas',
    subtitulo: 'Física cuántica aplicada',
    descripcion: 'Investigación de frontera en criptografía cuántica y comunicaciones ultra-seguras del futuro.',
    imagenHero: '/assets/innovacion-cuantica.jpg',
    beneficios: [
      'Seguridad teóricamente irrompible',
      'Detección automática de intercepción',
      'Protección contra computadoras cuánticas',
      'Distribución de claves a 500km+'
    ],
    caracteristicas: [
      {
        titulo: 'QKD (Quantum Key Distribution)',
        descripcion: 'Distribución de claves criptográficas usando principios de mecánica cuántica.'
      },
      {
        titulo: 'Post-quantum cryptography',
        descripcion: 'Algoritmos resistentes a ataques de computadoras cuánticas futuras.'
      },
      {
        titulo: 'Quantum networks',
        descripcion: 'Redes entrelazadas cuánticamente para comunicaciones del futuro.'
      }
    ],
    ctaTitulo: 'Prepárate para la era cuántica',
    ctaDescripcion: 'Protege tus comunicaciones ante amenazas futuras'
  },

  'redes-ia': {
    titulo: 'Redes impulsadas por IA',
    subtitulo: 'Inteligencia artificial aplicada',
    descripcion: 'Redes que aprenden, predicen y se auto-optimizan usando machine learning avanzado.',
    imagenHero: '/assets/innovacion-ia.jpg',
    beneficios: [
      'Optimización automática de tráfico',
      'Predicción de fallos con 95% precisión',
      'Reducción de tickets de soporte en 60%',
      'Auto-healing en segundos'
    ],
    caracteristicas: [
      {
        titulo: 'Aprendizaje continuo',
        descripcion: 'Modelos de ML que mejoran constantemente con datos operativos reales.'
      },
      {
        titulo: 'Mantenimiento predictivo',
        descripcion: 'Anticipación de fallos de hardware semanas antes de ocurrir.'
      },
      {
        titulo: 'Optimización de energía',
        descripcion: 'Reducción de consumo eléctrico mediante decisiones inteligentes en tiempo real.'
      }
    ],
    ctaTitulo: 'Adopta redes autónomas',
    ctaDescripcion: 'Reduce costos operativos con IA embebida'
  },

  'camino-6g': {
    titulo: 'El camino hacia 6G',
    subtitulo: 'Próxima generación inalámbrica',
    descripcion: 'Investigación en tecnologías terahertz, superficies inteligentes y comunicaciones holográficas.',
    imagenHero: '/assets/innovacion-6g.jpg',
    beneficios: [
      'Velocidades terabit (1000x más rápido que 5G)',
      'Latencia sub-milisegundo',
      'Eficiencia espectral 10x superior',
      'Integración sensado-comunicación'
    ],
    caracteristicas: [
      {
        titulo: 'Comunicaciones terahertz',
        descripcion: 'Frecuencias sobre 100GHz para anchos de banda masivos.'
      },
      {
        titulo: 'RIS (Reconfigurable Intelligent Surfaces)',
        descripcion: 'Superficies que moldean ondas electromagnéticas para cobertura perfecta.'
      },
      {
        titulo: 'AI-native networks',
        descripcion: 'Arquitectura diseñada desde cero con IA en todos los niveles.'
      }
    ],
    ctaTitulo: 'Investiga el futuro con nosotros',
    ctaDescripcion: 'Únete a proyectos de investigación 6G'
  },

  'automatizacion': {
    titulo: 'Automatización avanzada',
    subtitulo: 'Zero-touch operations',
    descripcion: 'Plataformas que eliminan intervención manual mediante orquestación y automatización completa.',
    imagenHero: '/assets/innovacion-automatizacion.jpg',
    beneficios: [
      'Despliegue de servicios en <5 minutos',
      'Reducción de errores humanos en 90%',
      'OpEx reducido hasta 40%',
      'Cumplimiento automático de SLA'
    ],
    caracteristicas: [
      {
        titulo: 'Intent-based networking',
        descripcion: 'Red que se configura sola según intención de negocio declarada.'
      },
      {
        titulo: 'Closed-loop automation',
        descripcion: 'Ciclos de retroalimentación que ajustan configuración automáticamente.'
      },
      {
        titulo: 'Policy-driven orchestration',
        descripcion: 'Gestión por políticas de alto nivel en lugar de comandos manuales.'
      }
    ],
    ctaTitulo: 'Automatiza tu red completamente',
    ctaDescripcion: 'Libera a tu equipo de tareas repetitivas'
  }
};