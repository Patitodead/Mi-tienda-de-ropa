import { Campo } from "@/models/Prediccion";

// Las MISMAS claves de backend/ml/config.py, en el mismo orden
export const CAMPOS: Campo[] = [
  { clave: "edad", etiqueta: "Edad", tipo: "numero" },
  { clave: "ingreso", etiqueta: "Ingreso mensual ($)", tipo: "numero" },
  { clave: "deuda", etiqueta: "Deuda actual ($)", tipo: "numero" },
  { clave: "antiguedad", etiqueta: "Años en el empleo", tipo: "numero" },
  {
    clave: "tipo_empleo",
    etiqueta: "Tipo de empleo (Formal, Informal o Independiente)",
    tipo: "texto",
  },
  { clave: "motivo", etiqueta: "Motivo del préstamo", tipo: "texto" },
];