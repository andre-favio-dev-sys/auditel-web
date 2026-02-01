// src/datos/navegacion.ts

export interface ItemNavegacion {
  titulo: string;
  ruta: string;
  subItems?: SubItemNavegacion[];
}

export interface SubItemNavegacion {
  titulo: string;
  ruta: string;
  descripcion?: string;
}

export const navegacionPrincipal: ItemNavegacion[] = [
  {
    titulo: "Sectores",
    ruta: "/sectores",
    subItems: [
      {
        titulo: "Empresas críticas",
        ruta: "/sectores/empresas-criticas",
        descripcion: "Energía y recursos"
      },
      {
        titulo: "Infraestructura digital",
        ruta: "/sectores/infraestructura-digital",
        descripcion: "Infraestructura empresarial"
      },
      {
        titulo: "Manufactura",
        ruta: "/sectores/manufactura",
        descripcion: "Producción industrial"
      },
      {
        titulo: "Entretenimiento",
        ruta: "/sectores/entretenimiento",
        descripcion: "Estadios y eventos"
      },
      {
        titulo: "Transporte",
        ruta: "/sectores/transporte",
        descripcion: "Logística y movilidad"
      }
    ]
  },
  {
    titulo: "Soluciones",
    ruta: "/soluciones",
    subItems: [
      {
        titulo: "Proveedores de servicios",
        ruta: "/soluciones/proveedores-servicios",
        descripcion: "Operadores de cable"
      },
      {
        titulo: "Telecomunicaciones",
        ruta: "/soluciones/telecomunicaciones",
        descripcion: "Redes de alto rendimiento"
      },
      {
        titulo: "Sector público",
        ruta: "/soluciones/sector-publico",
        descripcion: "Defensa y gobierno"
      },
      {
        titulo: "Ciudades inteligentes",
        ruta: "/soluciones/ciudades-inteligentes",
        descripcion: "Infraestructura urbana"
      }
    ]
  },
  {
    titulo: "Innovación",
    ruta: "/innovacion",
    subItems: [
      {
        titulo: "Redes impulsadas por IA",
        ruta: "/innovacion/redes-ia"
      },
      {
        titulo: "Tecnologías cuánticas",
        ruta: "/innovacion/tecnologias-cuanticas"
      },
      {
        titulo: "Camino a 6G",
        ruta: "/innovacion/camino-6g"
      },
      {
        titulo: "Automatización avanzada",
        ruta: "/innovacion/automatizacion"
      }
    ]
  },
  {
    titulo: "Acerca de AUDITEL",
    ruta: "/nosotros",
    subItems: [
      {
        titulo: "Quiénes somos",
        ruta: "/nosotros"
      },
      {
        titulo: "Carreras",
        ruta: "/nosotros/carreras"
      },
      {
        titulo: "Sostenibilidad",
        ruta: "/nosotros/sostenibilidad"
      },
      {
        titulo: "Contacto",
        ruta: "/contacto"
      }
    ]
  }
];

// Navegación del footer (centralizada y sincronizada)
export const menuFooter = {
  sectores: [
    { titulo: "Empresas críticas", ruta: "/sectores/empresas-criticas" },
    { titulo: "Infraestructura digital", ruta: "/sectores/infraestructura-digital" },
    { titulo: "Manufactura", ruta: "/sectores/manufactura" },
    { titulo: "Transporte", ruta: "/sectores/transporte" },
    { titulo: "Entretenimiento", ruta: "/sectores/entretenimiento" }
  ],
  soluciones: [
    { titulo: "Proveedores de servicios", ruta: "/soluciones/proveedores-servicios" },
    { titulo: "Telecomunicaciones", ruta: "/soluciones/telecomunicaciones" },
    { titulo: "Sector público", ruta: "/soluciones/sector-publico" },
    { titulo: "Ciudades inteligentes", ruta: "/soluciones/ciudades-inteligentes" }
  ],
  innovacion: [
    { titulo: "Redes impulsadas por IA", ruta: "/innovacion/redes-ia" },
    { titulo: "Tecnologías cuánticas", ruta: "/innovacion/tecnologias-cuanticas" },
    { titulo: "Camino a 6G", ruta: "/innovacion/camino-6g" },
    { titulo: "Automatización avanzada", ruta: "/innovacion/automatizacion" }
  ],
  empresa: [
    { titulo: "Quiénes somos", ruta: "/nosotros" },
    { titulo: "Carreras", ruta: "/nosotros/carreras" },
    { titulo: "Sostenibilidad", ruta: "/nosotros/sostenibilidad" },
    { titulo: "Contacto", ruta: "/contacto" }
  ]
};