// src/data/stats.ts

export interface Stat {
  number: string;
  label: string;
}

export const homeStats: Stat[] = [
  {
    number: "500+",
    label: "Empresas confían en nosotros"
  },
  {
    number: "99.9%",
    label: "Tiempo de actividad garantizado"
  },
  {
    number: "24/7",
    label: "Soporte técnico disponible"
  },
  {
    number: "15+",
    label: "Años de experiencia"
  }
];

export const sectorsStats: Stat[] = [
  {
    number: "500+",
    label: "Proyectos implementados"
  },
  {
    number: "15+",
    label: "Sectores industriales"
  },
  {
    number: "99.9%",
    label: "SLA promedio garantizado"
  },
  {
    number: "24/7",
    label: "Monitoreo y soporte"
  }
];