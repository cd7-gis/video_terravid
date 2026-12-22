# Lista de control de calidad documental

## Evidencia y consistencia

- [x] Versions directas verificadas con `package.json`, lockfile y `npm ls`.
- [x] Runtime y package manager registrados con la versión observada y el rango declarado.
- [x] Timeline confirmado en `Root.tsx` y `TerraVida.tsx`.
- [x] Los cinco MP3 y medios principales inspeccionados con FFprobe.
- [x] SHA-256 calculado para cada voz y medios principales.
- [x] Referencias literales de `staticFile()` verificadas contra `public/`; 20 referencias literales presentes. La voz 3 se pasa dinámicamente y también está presente.
- [x] Créditos corregidos para el inventario actual de capturas, recursos ausentes e ilustraciones esquemáticas de escena 3.
- [x] MP4 final inspeccionado: 960 × 540, 30 fps, 3742 frames, 124,733 s, H.264 + AAC.
- [x] Decodificación completa del MP4 final probada con FFmpeg 7.1, usando `rawvideo` y `pcm_s16le` hacia muxer `null`.
- [x] Loudness de entrada de las cinco locuciones medido con `loudnorm`; resultados y método registrados.
- [x] Git y `.git` comprobados; la carpeta actual no es un repositorio Git.
- [x] La documentación distingue hechos medidos, registros históricos, interpretación y recomendaciones.

## Citas y licencias

- [x] DOI y metadatos de artículos/libro contrastados con Crossref en los casos consultados.
- [x] ITU, EBU, W3C, Remotion, React, TypeScript, Node y FFmpeg enlazados a fuentes primarias.
- [x] Creative Commons, Google Fonts/Inter y fuentes de NASA contrastadas con páginas de origen.
- [ ] Pexels bloqueó la consulta automatizada con HTTP 403; revisar la licencia vigente directamente antes de redistribución.
- [ ] Confirmar términos de uso/redistribución de Edge TTS y condiciones de promoción de imagen CIAT antes de uso comercial.
- [ ] Verificar que todas las atribuciones se mantengan junto a cualquier copia distribuida del video.

## Documentación y estructura

- [x] README único en español primero e inglés después.
- [x] Se añadieron inventario tecnológico, ingeniería/producción de voz, fuentes científicas, código, licencias, método reutilizable y prompts.
- [x] Se añadieron plantillas de proyecto y escena.
- [x] Diagramas Mermaid y fórmulas revisados manualmente.
- [x] Rutas locales se presentan como evidencia no portable; navegación del repositorio usa enlaces relativos.
- [x] No se alteró código, timeline, escenas, medios ni renders para esta documentación.
- [ ] Las transcripciones de voz de escenas 3 y 4 siguen pendientes; no inventarlas.
- [ ] No se ha hecho evaluación formal WCAG con usuarios ni revisión legal independiente.

## Construcción y enlaces

- [x] `npm run lint` (ESLint y TypeScript) completado sin errores.
- [x] `npm run build` (Remotion bundle) completado; salida en `build/`.
- [x] Todos los enlaces relativos locales de Markdown resuelven.
- [ ] Probar visualización de los diagramas Mermaid en GitHub u otro renderer.
- [ ] Hacer revisión humana del español/inglés y de atribuciones antes de publicar externamente.
