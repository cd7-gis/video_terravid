# Desglose de escenas y timeline

La composición activa es `TerraVida`, 1920 × 1080, 30 fps y 3742 frames. Los rangos se expresan como inicio inclusivo y final exclusivo; la última escena termina antes del frame 3742.

| Escena | Inicio | Duración | Fin exclusivo | Tiempo | Narrativa y evidencia |
|---|---:|---:|---:|---:|---|
| 1 | 0 | 450 | 450 | 0–15 s | Contexto territorial, familias y observación. Locución `vo-escena1.mp3`; combina fotos y transición regional NOAA. |
| 2 | 450 | 802 | 1252 | 15–41,733 s | Familias, barreras de observar, pregunta, visualización ilustrativa y cierre. Locución `vo-escena2.mp3`; utiliza clips Pexels y marca. |
| 3 | 1252 | 1260 | 2512 | 41,733–83,733 s | Demostración de producto y capas de evidencia/explicación/validación/acción. Locución `vo-escena3.mp3`; capturas proporcionadas por el usuario. |
| 4 | 2512 | 690 | 3202 | 83,733–106,733 s | Paisaje → parcela → información → vuelta al agricultor. Locución `vo-escena4.mp3`; capturas y recursos de stock. |
| 5 | 3202 | 540 | 3742 | 106,733–124,733 s | Recapitulación y firma de marca. Locución `vo-escena5.mp3`; cierre con lema, logo y autoría. |

## Subestructura visible

- **Escena 1:** múltiples planos solapados mediante secuencias internas y fundidos; contiene globo 3D, nubes regionales, cafetal, recolección y marca.
- **Escena 2:** contexto humano, dificultad de observación, pregunta, visualización geoespacial ilustrativa y secuencia de cierre.
- **Escena 3:** seis secciones de 4, 6, 6, 5, 9 y 12 segundos (total 42 s): observación, procesamiento, contexto, inteligencia, validación y decisión.
- **Escena 4:** secciones de 4, 5, 6 y 8 segundos (total 23 s).
- **Escena 5:** secciones de 4, 5, 5 y 4 segundos (total 18 s).

Los nombres y duraciones detallados están definidos en los componentes fuente, no en un archivo de edición externo. Las escenas son una secuencia narrativa, no archivos MP4 independientes dentro del proyecto.

## Sincronización

Cada voz comienza en el inicio global de su escena. Sus duraciones exactas, extremos y pausas visuales se documentan en [Ingeniería de audio](audio-engineering.md). No se debe ampliar una duración visual para “estirar” una voz: el audio debe permanecer a velocidad original y sin recorte. Tampoco se debe alterar el audio aprobado para resolver un desplazamiento de escena.

## Recursos de referencia

Los archivos que alimentan cada escena están en [assets-and-licenses.md](assets-and-licenses.md), y sus relaciones de importación en [codebase-reference.md](codebase-reference.md). La secuencia de stock no describe el caso piloto de Naranjal salvo que el rótulo y la fuente lo indiquen expresamente.
