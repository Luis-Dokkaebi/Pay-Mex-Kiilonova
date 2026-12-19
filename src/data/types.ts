// Tipos del contenido. Los datos viven en src/data/*, separados de los componentes.

export type Evidence = "hecho" | "fundador" | "hipotesis" | "propuesta" | "simulacion";

export type Vertical = "trading" | "risk" | "crypto" | "payments" | "trade" | "enterprise";

export type MilestoneStatus = "pendiente" | "en curso" | "validado" | "logrado";

export interface Economics {
  arpa: number; // USD/mes por cuenta (hipotético)
  cac: number; // USD por cuenta (hipotético)
  margin: number; // 0–1
  churn: number; // mensual 0–1
  costPerRun: number; // USD por ejecución de agentes (hipotético)
}

export interface CommitteeScores {
  dolor: number;
  acceso: number;
  diferenciacion: number;
  tiempo: number;
  regulatorio: number; // 5 = riesgo regulatorio bajo
  margen: number;
  costo: number; // 5 = costo de desarrollo bajo
  sinergia: number;
}

export interface Startup {
  id: string;
  nombre: string;
  division: 1 | 2 | 3 | 4;
  vertical: Vertical;
  frase: string;
  problema: string;
  icp: string;
  solucion: string;
  flujo: string[];
  kiilonova: string;
  paymex: string;
  bitinvestment: string;
  porConstruir: string[];
  modelo: string;
  precio: { mensual: number; setup: number; razon: string };
  canal: { inicial: string; alianza: string; expansion: string };
  primeraContratacion: string;
  enterprise: string;
  geo: string;
  eco: Economics;
  pmf: string;
  pcf: string;
  riesgos: { tecnico: string; regulatorio: string; comercial: string; competencia: string };
  piloto: { d30: string; d60: string; d90: string };
  inversion: { min: number; max: number; uso: string };
  evidencia: string[];
  preguntas: string[];
  score: CommitteeScores;
  regulado: boolean;
}

export interface Milestone {
  n: number;
  etapa: string;
  titulo: string;
  detalle: string;
  estado: MilestoneStatus;
  evidencia: string;
  responsable: string;
  metrica: string;
  accion: string;
}

export interface Source {
  id: string;
  titulo: string;
  url: string;
  tipo: "primaria" | "autodeclarada" | "agregador" | "oficial-tecnica";
  consultado: string;
  nota: string;
}

export interface Pain {
  n: number;
  vertical: Vertical;
  dolor: string;
  pregunta: string;
  solucion: string;
  prueba: string;
  metrica: string;
  riesgo: string;
  evidenciaRequerida: string;
}
