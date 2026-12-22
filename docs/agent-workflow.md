# Metodología de trabajo con agentes de IA

## Objetivo

Reducir cambios accidentales y consultas repetidas haciendo que el repositorio sea la fuente de verdad. No se asigna un porcentaje de ahorro: no hay mediciones que lo respalden.

## Flujo de trabajo

1. Identificar proyecto y carpeta activa; comprobar que no se está trabajando en un snapshot adjunto de solo lectura.
2. Leer el README y los documentos fuente de verdad: [arquitectura](architecture.md), [desglose de escenas](scene-breakdown.md), [activos/licencias](assets-and-licenses.md), [decisiones](decisions-log.md) y [troubleshooting](troubleshooting.md).
3. Inspeccionar código, referencias de medios, comandos y estado del repositorio. Registrar qué no se pudo verificar.
4. Definir objetivo, archivos permitidos, criterios de aceptación y riesgos. No empezar desde suposiciones.
5. Solicitar aprobación antes de alterar texto, voz, identidad visual, licencias, escena aprobada, recursos o duración.
6. Implementar una unidad de trabajo acotada; preservar los cambios del usuario.
7. Ejecutar la comprobación mínima que cubre el cambio; indicar comandos y resultado real.
8. Revisar diff/estado si Git está disponible. Si no lo está, enumerar archivos modificados explícitamente.
9. Actualizar documentación relacionada y decisiones nuevas.
10. Entregar archivos, resultados y limitaciones sin declarar éxito sobre comprobaciones no ejecutadas.

## Fuente de verdad de este proyecto

| Tema | Archivo |
|---|---|
| Entrada, composición y duración | `src/index.ts`, `src/Root.tsx` |
| Timeline | `src/TerraVida.tsx` y `docs/scene-breakdown.md` |
| Guiones conservados | `GUION.md`; incompleto para escenas 3 y 4 |
| Voz y metadatos | `docs/audio-voice-production.md`, `docs/voiceover-assets.md` |
| Medios/licencias | `CREDITOS.md`, `docs/assets-and-licenses.md` |
| Arquitectura e imports | `docs/architecture.md`, `docs/codebase-reference.md` |
| Decisiones aprobadas / pendientes | `docs/decisions-log.md` |
| Diagnóstico repetible | `docs/troubleshooting.md` |
| Especificación de un nuevo video/escena | `templates/video-project-spec.md`, `templates/scene-spec.md` |

Si una fuente de verdad difiere del código o los metadatos actuales, señalar la discrepancia y confirmar antes de resolverla. No mantener dos versiones contradictorias en silencio.

## Protección de escenas y recursos aprobados

- Cambios autorizados solo dentro del alcance solicitado.
- No regenerar locuciones, reemplazar logos, descargar otros medios o eliminar recursos sin permiso explícito.
- No cambiar escenas anteriores para “mejorar” un cambio local.
- No cambiar resolución/FPS/duración global sin evaluar efectos sobre todas las escenas.
- Crear render nuevo con nombre distinto; preservar el previo.
- No realizar commits/push/reset/clean salvo instrucción expresa.
- Para un cambio de voz o contenido, esperar aprobación del guion, versión, pronunciación y derechos.

## Política contra regeneraciones y costo innecesario

- Revisar si el recurso final ya existe y comprobar su hash antes de producirlo otra vez.
- Usar previews o frames de muestra antes de render completo.
- Renderizar solo escenas/rangos afectados cuando el flujo lo permita y mantener los mismos parámetros.
- No ejecutar `npm install` si no cambió manifiesto ni faltan dependencias.
- No repetir una investigación si ya existe un documento con fuente y fecha; revalidar solo lo necesario.
- Medir si una optimización funciona antes de afirmar ahorro o mejora.

## Prompts reutilizables

Todos los prompts se deben adaptar a rutas reales y nunca conceden permisos para alterar activos aprobados.

### 1. Investigación de tecnología

```text
Contexto: [proyecto y objetivo]. Inspecciona package manifests, lockfile, imports y configuración.
Objetivo: documentar solo tecnologías realmente usadas.
Archivos permitidos: [rutas de manifests y fuentes].
Restricciones: no instalar nada ni modificar archivos; separar versiones directas/transitivas y tecnologías no utilizadas.
Aceptación: tabla con versión comprobada, rol, rutas y fuente oficial; lista de incertidumbres.
Reporte: hallazgos, comandos ejecutados, limitaciones y propuestas pendientes.
```

### 2. Diseño narrativo

```text
Contexto: [audiencia, propósito, guion aprobado, duración].
Objetivo: proponer storyboard alineado con el mensaje.
Archivos permitidos: especificación de proyecto, escena y assets aprobados.
Restricciones: no escribir cifras/hechos no dados, no cambiar texto aprobado, no añadir medios ni voz sin autorización.
Aceptación: escena, intención, texto exacto, visual, tiempo y fuente por plano; aclarar lo que requiere aprobación.
Reporte: decisiones editoriales y preguntas bloqueantes.
```

### 3. Producción de voz

```text
Contexto: guion aprobado [archivo], idioma [idioma], voz/licencia [identificador autorizado].
Objetivo: producir una locución fiel.
Archivos permitidos: texto y directorio de salida indicados.
Restricciones: no reescribir, acelerar, clonar una voz sin autorización, enviar contenido a otro proveedor ni regenerar el audio aprobado.
Aceptación: texto/pronunciación confirmados, proveedor y cliente documentados, parámetros, duración y metadatos guardados; no música si no se pidió.
Reporte: procedimiento exacto, versión, archivo, hash, licencia pendiente y QA auditivo.
```

### 4. Evaluación de voz

```text
Contexto: comparar locuciones [archivos] sin alterarlas.
Objetivo: revisar inteligibilidad, pronunciación, ritmo, naturalidad, pausas, ruido, clipping y consistencia.
Archivos permitidos: archivos de audio enumerados y ficha de guion.
Restricciones: no sintetizar otra versión ni inferir el proveedor por timbre.
Aceptación: resultados objetivos separados de observaciones auditivas; método y limitaciones indicados.
Reporte: metadatos, métricas, hallazgos por criterio y aprobación pendiente.
```

### 5. Desarrollo de escena

```text
Contexto: escena [ID], frames [rango], assets y guion aprobados.
Objetivo: implementar únicamente esta escena en Remotion.
Archivos permitidos: [fuentes explícitas].
Restricciones: no tocar escenas anteriores ni duración global; no inventar resultados; no sustituir recursos.
Aceptación: component modular, timing explícito, sin errores TypeScript/ESLint, captura de frames clave.
Reporte: archivos, rango global/local, assets, pruebas y límites no resueltos.
```

### 6. Integración de audio

```text
Contexto: pista maestra [archivo], fps [valor], escena [rango].
Objetivo: colocar audio continuo sin estirar ni recortar y sincronizar visuales.
Archivos permitidos: escena, timeline, pista nombrada.
Restricciones: no alterar pista, generar música o desplazar escenas protegidas.
Aceptación: codec/duración/canales verificados, offset y frames documentados, colas/silencios visibles.
Reporte: ubicación, fórmula temporal, metadatos, render de prueba y resultado de escucha.
```

### 7. Revisión de arquitectura

```text
Contexto: composición existente y archivos fuente.
Objetivo: describir imports, timeline y límites de datos.
Archivos permitidos: entry, root, timeline, componentes y documentación.
Restricciones: read-only; no inventar servicios o consultas en vivo.
Aceptación: diagramas Mermaid trazables y enlaces a archivos realmente usados.
Reporte: arquitectura activa, archivos de ejemplo inactivos y riesgos.
```

### 8. Auditoría de dependencias

```text
Contexto: package.json, lockfile, imports y scripts.
Objetivo: identificar versión, uso directo/transitivo, alertas y dependencias sin imports.
Archivos permitidos: manifests/configuración/source.
Restricciones: no instalar/actualizar ni ejecutar scripts de terceros sin aprobación.
Aceptación: distinguir hallazgo confirmado de riesgo potencial; mencionar versión y comando.
Reporte: tabla, límites de auditoría y cambios propuestos separados.
```

### 9. Diagnóstico de render

```text
Contexto: comando, log, sistema, composición y salida.
Objetivo: reproducir el error mínimo y encontrar causa.
Archivos permitidos: archivos del render y temporales de diagnóstico declarados.
Restricciones: no limpiar directorios, borrar renders previos ni cambiar la composición aprobada.
Aceptación: hipótesis comprobada por comando pequeño o fallo claramente delimitado.
Reporte: causa, evidencia, solución no destructiva, verificación y recursos conservados.
```

### 10. Optimización

```text
Contexto: cuello de botella medido [CPU/memoria/tiempo/tamaño].
Objetivo: reducir el recurso indicado sin degradar contenido aprobado.
Archivos permitidos: [rutas].
Restricciones: medir baseline; no afirmar ganancias anticipadas; no recomprimir original sin copia.
Aceptación: comparación equivalente, mismo criterio de calidad y prueba repetible.
Reporte: antes/después, método, trade-offs y limitaciones.
```

### 11. Control de calidad

```text
Contexto: build, preview o MP4 candidato.
Objetivo: revisar timeline, decodificación, metadatos, legibilidad, voz, derechos y cierre.
Archivos permitidos: candidato y manifiesto de verificación.
Restricciones: no editar nada durante la revisión; hallazgos deben citar evidencia.
Aceptación: checklist pass/fail/blocked con prueba exacta y alcance cubierto.
Reporte: defectos, pruebas no ejecutadas y acciones recomendadas.
```

### 12. Entrega final

```text
Contexto: artefactos aprobados, ruta, formato y criterios.
Objetivo: preparar y validar la entrega sin cambiar escenas aprobadas.
Archivos permitidos: salida nueva y documentación acordada.
Restricciones: preservar renders anteriores; no commit/push ni limpieza destructiva.
Aceptación: comprobar hash, codec, dimensiones, fps, duración, reproducción completa, licencia y enlaces de descarga.
Reporte: artefactos, tamaño/ruta, pruebas realizadas y problemas que permanecen.
```
