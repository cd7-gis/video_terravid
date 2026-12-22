# Referencias científicas y técnicas

**Fecha de consulta de los enlaces:** 2026-12-22. Los DOI de artículos se contrastaron con registros bibliográficos Crossref/OpenAlex; las especificaciones se enlazan a los organismos oficiales. Un enlace de proveedor puede bloquear automatización o exigir acceso institucional, sin que eso altere el identificador bibliográfico.

## A. Literatura científica revisada por pares

1. **Mayer, R. E. (2020).** *Multimedia Learning* (3.ª ed.). Cambridge University Press. https://doi.org/10.1017/9781316941355
   Edición publicada en 2020, según el registro de Crossref. Marco general de la teoría cognitiva del aprendizaje multimedia (CTML).

2. **Mayer, R. E., & Moreno, R. (2003).** Nine ways to reduce cognitive load in multimedia learning. *Educational Psychologist, 38*(1), 43–52. https://doi.org/10.1207/S15326985EP3801_6
   Revisión de estrategias de diseño ligadas a carga cognitiva en aprendizaje multimedia. No demuestra que un video específico sea eficaz.

3. **Mayer, R. E., & Moreno, R. (2002).** Aids to computer-based multimedia learning. *Learning and Instruction, 12*(1), 107–119. https://doi.org/10.1016/S0959-4752(01)00018-4
   Revisión de ayudas para aprender con multimedia; datos bibliográficos contrastados con Crossref.

4. **Mayer, R. E., & Moreno, R. (2002).** Animation as an aid to multimedia learning. *Educational Psychology Review, 14*(1), 87–99. https://doi.org/10.1023/A:1013184611077
   Revisión sobre animación dentro de aprendizaje multimedia. No se extrapola a afirmar que cualquier animación cinematográfica mejore aprendizaje.

5. **Mayer, R. E., & Anderson, R. B. (1991).** Animations need narrations: An experimental test of a dual-coding hypothesis. *Journal of Educational Psychology, 83*(4), 484–490. https://doi.org/10.1037/0022-0663.83.4.484
   Estudio experimental sobre coordinación de narración y animación; no demuestra que cualquier combinación audiovisual mejore comprensión.

6. **Mayer, R. E., & Chandler, P. (2001).** When learning is just a click away: Does simple user interaction foster deeper understanding of multimedia messages? *Journal of Educational Psychology, 93*(2), 390–397. https://doi.org/10.1037/0022-0663.93.2.390
   Registro bibliográfico contrastado con Crossref; útil para discutir segmentación/control del ritmo, con las limitaciones de la tarea experimental original.

7. **Mayer, R. E., Heiser, J., & Lonn, S. (2001).** Cognitive constraints on multimedia learning: When presenting more material results in less understanding. *Journal of Educational Psychology, 93*(1), 187–198. https://doi.org/10.1037/0022-0663.93.1.187
   Estudio sobre detalles adicionales en una explicación multimedia; sirve para fundamentar cautela frente a contenido irrelevante, no para eliminar todos los elementos estéticos.

8. **Brame, C. J. (2016).** Effective educational videos: Principles and guidelines for maximizing student learning from video content. *CBE—Life Sciences Education, 15*(4), es6. https://doi.org/10.1187/cbe.16-03-0125
   Síntesis de recomendaciones para videos educativos. El alcance educativo no equivale a una evaluación de la película TerraVida.

9. **Shannon, C. E. (1949).** Communication in the presence of noise. *Proceedings of the IRE, 37*(1), 10–21. https://doi.org/10.1109/JRPROC.1949.232969
   Referencia clásica sobre teoría de información; el muestreo se expone en relación con Nyquist–Shannon como principio matemático, no como criterio de calidad audible por sí solo.

## B. Estándares y especificaciones técnicas

- **ITU-R.** *Recommendation BS.1770-5 (11/2023): Algorithms to measure audio programme loudness and true-peak audio level.* Página oficial con versiones lingüísticas y PDF: https://www.itu.int/rec/R-REC-BS.1770-5-202311-I/en
- **EBU.** *R 128: Loudness normalisation and permitted maximum level of audio signals.* PDF oficial: https://tech.ebu.ch/docs/r/r128.pdf. Su contexto es normalización de programas broadcast; no se trata como objetivo universal de plataformas digitales.
- **W3C.** *Web Content Accessibility Guidelines (WCAG) 2.2*, W3C Recommendation, 12-12-2024. https://www.w3.org/TR/2024/REC-WCAG22-20241212/ — criterios 1.2.2, 1.2.3, 1.2.5 y 1.4.3 son referencias potencialmente pertinentes para medios y texto.
- **W3C.** *Web Audio API*, especificación: https://www.w3.org/TR/webaudio/ — referencia para nodos, mezcla, canales y procesamiento en navegador; no se atribuye al código una cadena Web Audio que no aparece en fuentes.
- **ISO/IEC 11172-3.** *Coding of moving pictures and associated audio for digital storage media at up to about 1.5 Mbit/s — Part 3: Audio* (MPEG-1 Audio; incluye Layer III/MP3). Catálogo ISO: https://www.iso.org/standard/22412.html. La página del catálogo no pudo leerse mediante la herramienta de consulta en esta auditoría; el identificador se incluye como referencia normativa.
- **ISO/IEC 14496-3.** *Information technology — Coding of audio-visual objects — Part 3: Audio* (MPEG-4 Audio, incluye perfiles AAC). Catálogo ISO: https://www.iso.org/search.html?q=ISO%2FIEC%2014496-3. La edición aplicable depende de la implementación y no se fija en los metadatos de los archivos.
- **ISO/IEC 14496-12.** *Information technology — Coding of audio-visual objects — Part 12: ISO base media file format* (familia de contenedores MP4). Catálogo ISO: https://www.iso.org/search.html?q=ISO%2FIEC%2014496-12.
- **ITU-T H.264 / ISO/IEC 14496-10.** *Advanced video coding for generic audiovisual services* (AVC/H.264). ITU: https://www.itu.int/rec/T-REC-H.264/en. El MP4 final se identifica como H.264 por `ffprobe`; no se infiere un perfil de conformidad de codificación.

## C. Documentación oficial del software utilizado

- Remotion: [Composition](https://www.remotion.dev/docs/composition), [Sequence](https://www.remotion.dev/docs/sequence), [current frame](https://www.remotion.dev/docs/use-current-frame), [interpolate](https://www.remotion.dev/docs/interpolate), [spring](https://www.remotion.dev/docs/spring), [Audio](https://www.remotion.dev/docs/media/audio), [Video](https://www.remotion.dev/docs/media/video), [render](https://www.remotion.dev/docs/render).
- React: [Learn](https://react.dev/learn).
- TypeScript: [Handbook](https://www.typescriptlang.org/docs/handbook/intro.html).
- Node.js: [API documentation](https://nodejs.org/docs/latest/api/).
- npm: [CLI v11 documentation](https://docs.npmjs.com/cli/v11/).
- FFmpeg: [documentation](https://ffmpeg.org/documentation.html), [filters](https://ffmpeg.org/ffmpeg-filters.html).
- Google Fonts, Inter: [directorio de la familia](https://github.com/google/fonts/tree/main/ofl/inter) y licencia incluida en `public/fonts/OFL.txt`.

## D. Tecnología de voz

- Historial y `CREDITOS.md` identifican Edge TTS, `en-US-AndrewNeural`, `rate=-5%`, `pitch=-1Hz`.
- El cliente comunitario descrito como utilizado es [`rany2/edge-tts`](https://github.com/rany2/edge-tts); no es un SDK oficial de Azure y no implica el uso de Azure Speech.
- La versión del cliente, solicitud íntegra de cada generación, fecha por pista y términos de uso aplicables no se preservaron en el proyecto. Por tanto no se agregan documentación ni afirmaciones de otra plataforma TTS.

## E. Licencias y procedencia

- Creative Commons: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) y [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- NASA: [guía de imágenes y medios](https://www.nasa.gov/nasa-brand-center/images-and-media/) y [modelo Terra](https://science.nasa.gov/3d-resources/terra/); el modelo no está en la carpeta actual ni es dependencia de la composición activa.
- Pexels: [página de licencia](https://www.pexels.com/license/) (HTTP 403 al consultarla) y [resumen de licencia en el centro de ayuda oficial](https://help.pexels.com/hc/en-us/articles/360042295174-What-is-the-license-of-the-photos-and-videos-on-Pexels). El centro también publica [reglas de uso](https://help.pexels.com/hc/en-us/articles/360042332714-What-are-the-rules-for-using-Pexels-photos-or-videos). Véase [recursos y licencias](assets-and-licenses.md); la referencia no es una opinión legal.
- Solar System Scope: [texturas planetarias](https://www.solarsystemscope.com/textures/); la atribución/licencia registrada en el crédito local debe conservarse.

## Citas en contexto

Las interpretaciones sobre carga cognitiva, contigüidad y segmentación están citadas dentro de [Fundamentos científicos](scientific-foundations.md). Las especificaciones de muestreo, sonoridad, subtítulos y sincronización se explican en [Ingeniería de audio](audio-engineering.md). No se emplean citas para afirmar que TerraVida cumple estándares, mejora decisiones agrícolas o produce aprendizaje medible.
