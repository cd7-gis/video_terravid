# Registro de decisiones y límites

Este registro conserva decisiones con impacto en contenido o ingeniería. Es un resumen de evidencia disponible; no sustituye una aprobación humana nueva.

| Fecha/estado | Decisión | Motivo y evidencia | Restricción para cambios futuros |
|---|---|---|---|
| 2026-12-22, verificado | Composición a 1920 × 1080, 30 fps, 3742 frames | `src/Root.tsx`; timeline en `src/TerraVida.tsx`. | Cambiarlo exige revisar todas las escenas, audio y export. |
| 2026-12-22, vigente | Cinco escenas contiguas: 0, 450, 1252, 2512, 3202 | `Sequence` en `src/TerraVida.tsx`. | No alterar escena 1 o 2 al hacer ajustes locales sin petición expresa. |
| Registro histórico | Misma voz Edge TTS `en-US-AndrewNeural`, rate `-5%`, pitch `-1Hz` en escenas 1–5 | `CREDITOS.md` e historial. Metadatos MP3 no prueban motor o timbre. | No regenerar audios aprobados; falta versión de cliente/payload para reproducción exacta. |
| 2026-12-22, medido | Cinco MP3 fuente son mono, 48 kHz y ~87–91 kbit/s medios | FFprobe sobre los cinco MP3; tabla y SHA-256 en `voiceover-assets.md`. | No reemplazar por los valores iniciales de un prompt antiguo (22,05 kHz/26,72 s). |
| 2026-12-22, medido | Duración real de voz de escena 2: 24,432 s; secuencia visual: 802 frames = 26,733 s | FFprobe y `src/TerraVida.tsx`. | El audio no debe acelerarse ni recortarse para llenar la escena. |
| 2026-12-22, medido | El master MP4 disponible es 960 × 540, 30 fps, 3742 frames, H.264/AAC y 124,733 s | FFprobe; archivo en carpeta de sesión, no en el proyecto. | No presentarlo como 1920 × 1080. El render integral de Remotion agotó memoria; el master fue ensamblado desde segmentos. |
| 2026-12-22, verificado | No hay subtítulos completos `.srt`/`.vtt` en el árbol inspeccionado | Inventario de `public/` y `src/`. | No afirmar conformidad WCAG; incluir captions accesibles como tarea futura aprobada. |
| 2026-12-22, verificado | No hay repositorio Git detectable desde la carpeta | `git rev-parse` falla y no se observa `.git`. | No se puede reportar diff, commits, rama o remoto. No inicializar repo sin solicitud. |
| 2026-12-22, documentado | `terra-satellite.glb` y `155304.png` no están en el `public/` actual ni usados por el código encontrado | `Get-ChildItem` recursivo y análisis de `staticFile()`. | Créditos antiguos deben señalar recursos ausentes; no atribuirlos al render actual. |
| Pendiente | Transcripciones exactas de voces de escenas 3 y 4 | No presentes en `GUION.md`; el audio existe, pero no se obtuvo transcript. | No inventar diálogo ni subtítulos; recuperar el texto aprobado. |
| Pendiente | Permisos/condiciones de redistribución para clips Pexels y voz TTS | La página Pexels bloqueó la consulta automatizada; no se conservó el acuerdo específico de voz. | Revalidar antes de uso comercial, publicidad o redistribución fuera del hackathon. |

## Protección de material aprobado

1. Mantener intactos audios y renders actuales salvo petición explícita.
2. No sobrescribir el MP4 anterior; se conserva como referencia histórica, con voz antigua de escena 2.
3. Editar solo los archivos permitidos para cada solicitud y no eliminar recursos no usados sin una aprobación explícita.
4. Ajustar cambios posteriores en una rama o copia nueva cuando el usuario autorice versionado; actualmente no hay Git.
5. Confirmar con el usuario cualquier cambio de guion, voz, identidad visual, licencia o duración de una escena aprobada.
