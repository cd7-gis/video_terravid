# TerraVida — documental audiovisual con Remotion

## Español

TerraVida es una composición de video programático sobre familias cafeteras, las dificultades de observar cultivos de montaña y el uso de información geoespacial para apoyar la observación humana. El video distingue capturas, material de stock, recursos ilustrativos y la interfaz real; no presenta resultados ilustrativos como mediciones en vivo ni afirma diagnósticos agronómicos automáticos.

### Resultado y estado

- Composición `TerraVida`: **1920 × 1080**, **30 fps**, **3742 frames** (**124,733 s**).
- El MP4 final aprobado está incluido en [`renders/TerraVida-final-definitivo-960.mp4`](renders/TerraVida-final-definitivo-960.mp4): H.264 + AAC, **960 × 540**, 30 fps, 124,733 s, 21.139.223 bytes. Se copió sin recodificar; SHA-256: `A8C5254AC38DD4C5AB3B495D79002ABA1E0FA12658A71C7D8F80B96A9C6143D4`.
- El render completo de Remotion agotó la memoria disponible en esta máquina. El MP4 se ensambló desde segmentos a media resolución y una mezcla de voz. No afirmar que ese archivo se renderizó a 1920 × 1080.
- Las cinco voces se cargan desde archivos MP3. La escena 2 actual dura 24,432 s; un prompt antiguo que decía 26,72 s ya no describe el archivo.

### Tecnologías y arquitectura

React 19.3.1, Remotion 4.0.551, TypeScript 5.9.3, Node 26.13.0 y npm 11.20.0 fueron observados durante la auditoría. Remotion organiza una composición React con secuencias temporales y recursos estáticos. `@remotion/media` aporta `Audio`/`Video`; `@remotion/three`, React Three Fiber y Three.js se usan para el globo de la apertura. FFmpeg 7.1 está incluido en el compositor de Remotion.

El punto de entrada es `src/index.ts`; `src/Root.tsx` registra la composición; `src/TerraVida.tsx` fija los offsets globales; cada escena tiene un componente independiente. La composición trabaja por frames, no por animaciones CSS basadas en tiempo real.

| Escena | Frames globales | Duración | Contenido |
|---|---:|---:|---|
| 1 | 0–449 | 15 s | Contexto territorial, familias y observación. |
| 2 | 450–1251 | 802 frames | Retos de observación, pregunta y propuesta visual. |
| 3 | 1252–2511 | 42 s | Demostración visual del producto, evidencia, explicación y validación. |
| 4 | 2512–3201 | 23 s | Territorio, parcela e interpretación para el campo. |
| 5 | 3202–3741 | 18 s | Recapitulación y cierre de marca. |

### Voz, audio e IA

`CREDITOS.md` y el historial de trabajo identifican Edge TTS, voz `en-US-AndrewNeural`, `rate=-5%`, `pitch=-1Hz` para las cinco locuciones. Es un registro histórico: el repo no conserva el script completo de generación, versión de cliente ni fecha por pista, y los MP3 no certifican proveedor mediante metadatos. `GUION.md` contiene el texto hablado de escenas 1, 2 y 5; faltan las transcripciones escritas de escenas 3 y 4.

Las voces fuente son MP3 mono, 48 kHz, aproximadamente 87–91 kbit/s medios. Los valores medidos por FFmpeg `loudnorm` se encuentran alrededor de −16,7 a −16,2 LUFS-I, con true peaks medidos entre −1,43 y −1,25 dBTP. El MP4 final contiene AAC estéreo a 48 kHz. No hay música ni una pista de subtítulos completos en el repositorio. La asistencia de IA se limitó a tareas de código/documentación y la producción de voz registrada; las fotografías, clips y capturas tienen procedencias documentadas.

### Fundamento científico, accesibilidad y límites

La documentación relaciona decisiones de coherencia, contigüidad y segmentación con trabajos de Mayer y Moreno, y describe dónde la evidencia no permite inferir aprendizaje o impacto agrícola. Se citan ITU-R BS.1770, EBU R 128 y WCAG 2.2. No se afirma conformidad WCAG ni mejora de decisiones, porque no se realizó evaluación con usuarios. La página principal de licencia de Pexels devolvió HTTP 403; su [centro de ayuda oficial](https://help.pexels.com/hc/en-us/articles/360042295174-What-is-the-license-of-the-photos-and-videos-on-Pexels) describe el uso personal/comercial y sus restricciones. Se conservan las atribuciones y no se presenta esto como asesoría legal.

### Instalación, validación y render

```powershell
npm ci
npm run dev
npx remotion compositions
npm run lint
npm run build
npx remotion render TerraVida out/TerraVida.mp4
```

`npm run build` empaqueta; `npx remotion render` genera el video. Las ejecuciones completas pueden agotar memoria. Probar primero frames/escenas, preservar el MP4 anterior y registrar resolución, codecs y hashes de cada salida. La carpeta fuente original no tenía `.git`; el repositorio de publicación se clonó independientemente desde GitHub y no hereda historial local anterior.

### Mapa de documentación

- [Arquitectura audiovisual](docs/architecture.md) · [desglose de escenas](docs/scene-breakdown.md) · [referencia del código](docs/codebase-reference.md)
- [Stack tecnológico](docs/technology-stack.md) · [decisiones](docs/decisions-log.md) · [troubleshooting](docs/troubleshooting.md)
- [Producción de voz](docs/audio-voice-production.md) · [ingeniería de audio](docs/audio-engineering.md) · [activos de voz](docs/voiceover-assets.md)
- [Fundamentos científicos](docs/scientific-foundations.md) · [referencias](docs/references.md)
- [Assets y licencias](docs/assets-and-licenses.md) · [créditos](CREDITOS.md)
- [Manual reutilizable de producción](docs/reusable-video-production-manual.md) · [metodología de agentes](docs/agent-workflow.md)
- [Plantilla de proyecto](templates/video-project-spec.md) · [plantilla de escena](templates/scene-spec.md) · [lista de calidad documental](docs/documentation-quality-checklist.md)

El paquete del proyecto está marcado como `private` y `UNLICENSED`; las licencias de recursos individuales no otorgan por sí solas una licencia del proyecto completo.

## English

TerraVida is a programmatic video composition about Colombian coffee-growing families, the difficulty of observing mountain crops, and the use of geospatial information to support human observation. The film distinguishes user-provided screenshots, stock footage, illustrative graphics, and the real interface. It does not present illustrative graphics as live measurements or claim automated agronomic diagnoses.

### Output and status

- `TerraVida` composition: **1920 × 1080**, **30 fps**, **3742 frames** (**124.733 s**).
- The approved final MP4 is included at [`renders/TerraVida-final-definitivo-960.mp4`](renders/TerraVida-final-definitivo-960.mp4): H.264 + AAC, **960 × 540**, 30 fps, 124.733 s, and 21,139,223 bytes. It was copied without re-encoding; SHA-256: `A8C5254AC38DD4C5AB3B495D79002ABA1E0FA12658A71C7D8F80B96A9C6143D4`.
- The full Remotion render exhausted the memory available on this machine. The MP4 was assembled from half-resolution segments and a voice mix. Do not describe that file as a 1920 × 1080 render.
- The five voice tracks are loaded from MP3 files. Current Scene 2 audio lasts 24.432 s; an older prompt stating 26.72 s no longer describes the file.

### Technology and architecture

React 19.3.1, Remotion 4.0.551, TypeScript 5.9.3, Node 26.13.0, and npm 11.20.0 were observed during the audit. Remotion organizes a React composition with timed sequences and static assets. `@remotion/media` provides `Audio`/`Video`; `@remotion/three`, React Three Fiber, and Three.js build the opening globe. FFmpeg 7.1 is bundled with the Remotion compositor.

`src/index.ts` is the entry point; `src/Root.tsx` registers the composition; `src/TerraVida.tsx` sets global offsets; each scene has a separate component. The composition is frame-based rather than driven by wall-clock CSS animations.

| Scene | Global frames | Duration | Content |
|---|---:|---:|---|
| 1 | 0–449 | 15 s | Land, families, and observation context. |
| 2 | 450–1251 | 802 frames | Observation challenges, question, and visual proposal. |
| 3 | 1252–2511 | 42 s | Product demonstration, evidence, explanation, and validation. |
| 4 | 2512–3201 | 23 s | Territory, parcel, and field interpretation. |
| 5 | 3202–3741 | 18 s | Recap and brand close. |

### Voice, audio, and AI

`CREDITOS.md` and work history identify Edge TTS, voice `en-US-AndrewNeural`, `rate=-5%`, and `pitch=-1Hz` for all five tracks. This is a historical record: the repository does not retain the full generation script, client version, or per-track date, and MP3 metadata does not certify the provider. `GUION.md` preserves spoken text for Scenes 1, 2, and 5; written transcripts for Scenes 3 and 4 are missing.

Source voices are mono 48 kHz MP3, with average bitrates of roughly 87–91 kbit/s. FFmpeg `loudnorm` measurements are around −16.7 to −16.2 LUFS-I, with measured true peaks from −1.43 to −1.25 dBTP. The final MP4 contains 48 kHz stereo AAC. There is no music or complete subtitle track in the repository. AI assistance was used for code/documentation tasks and the recorded voice-production workflow; photographs, clips, and screenshots have documented sources.

### Scientific basis, accessibility, and limits

The documentation relates coherence, contiguity, and segmentation decisions to Mayer and Moreno’s research and states where available evidence cannot establish learning or agricultural impact. It references ITU-R BS.1770, EBU R 128, and WCAG 2.2. No WCAG conformance or decision-making improvement is claimed because no user evaluation was conducted. The Pexels license page returned HTTP 403; its [official Help Center](https://help.pexels.com/hc/en-us/articles/360042295174-What-is-the-license-of-the-photos-and-videos-on-Pexels) provides a general license summary and restrictions. Credits remain in `CREDITOS.md`; this is not legal advice.

### Install, validate, and render

```powershell
npm ci
npm run dev
npx remotion compositions
npm run lint
npm run build
npx remotion render TerraVida out/TerraVida.mp4
```

`npm run build` bundles the project; `npx remotion render` generates the video. Full renders may run out of memory. Test frames/scenes first, preserve the previous MP4, and record resolution, codecs, and hashes for each export. The original source folder had no `.git`; this publication repository was cloned independently from GitHub and has no imported local history.

### Documentation map

- [Architecture](docs/architecture.md) · [scene breakdown](docs/scene-breakdown.md) · [code reference](docs/codebase-reference.md)
- [Technology stack](docs/technology-stack.md) · [decisions](docs/decisions-log.md) · [troubleshooting](docs/troubleshooting.md)
- [Voice production](docs/audio-voice-production.md) · [audio engineering](docs/audio-engineering.md) · [voice assets](docs/voiceover-assets.md)
- [Scientific foundations](docs/scientific-foundations.md) · [references](docs/references.md)
- [Assets and licenses](docs/assets-and-licenses.md) · [credits](CREDITOS.md)
- [Reusable production manual](docs/reusable-video-production-manual.md) · [agent workflow](docs/agent-workflow.md)
- [Project template](templates/video-project-spec.md) · [scene template](templates/scene-spec.md) · [documentation quality checklist](docs/documentation-quality-checklist.md)

The project package is marked `private` and `UNLICENSED`; individual asset licenses do not grant a license to the whole project.
