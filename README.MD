## Modelo de IA

### Problema
Qué predice, para quién y por qué es útil.

### Datos
- Origen: (Kaggle / UCI / formulario propio — pon el enlace)
- Filas: 399 (después de limpiar)
- Etiquetas: Bajo 49 % · Medio 27 % · Alto 23 %

### Diccionario de datos
| Clave | Tipo | Descripción | Unidad / opciones |
|---|---|---|---|
| edad | numero | Edad de la persona | años |
| ... | ... | ... | ... |

### Algoritmos comparados (F1 macro, validación cruzada de 5 partes)
| Algoritmo | F1 |
|---|---|
| Regresión logística | 0.731 |
| SVM | 0.654 |
| Bosque aleatorio | 0.590 |
| Red neuronal | 0.720 |

**Ganador:** Regresión logística.

### Resultados en datos de prueba
(pega aquí el reporte y la matriz de confusión)

### Experimentos
| Experimento | F1 macro |
|---|---|
| Todos los campos | 0.731 |
| Sin `motivo` | ... |

### Limitaciones
- Qué errores comete más y qué tan grave es cada uno.
- Qué tipo de personas o casos no estaban en los datos.
- No debe usarse para tomar decisiones reales sin revisión humana.cd