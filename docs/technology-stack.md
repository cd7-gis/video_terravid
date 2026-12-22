# Inventario tecnológico de TerraVida

**Auditoría local:** 2026-12-22

**Origen inspeccionado:** workspace `my-video`; el repositorio publicado se clonó aparte y usa rutas relativas para compartir el proyecto.

**Evidencia principal:** `package.json`, `package-lock.json`, `src/`, `public/`, comandos ejecutados y metadatos de medios.

## Resumen verificable

TerraVida es una composición de video programático construida con React y Remotion. La composición registrada se llama `TerraVida`, mide 1920 × 1080 píxeles, usa 30 fps y contiene 3742 frames (124,733 s). El MP4 final disponible durante la auditoría se ensambló a 960 × 540 por restricciones de memoria, a partir de segmentos y una mezcla de voz; no equivale a un render integral de la composición a resolución completa.

El proyecto está marcado como `private` y `UNLICENSED`. La carpeta inspeccionada no contiene metadatos `.git`; por tanto no se pudo verificar historial, remoto, GitHub ni Git LFS. No se debe inferir que el proyecto sea de código abierto.

## A. Lenguajes y entorno

| Tecnología | Versión o configuración observada | Función y evidencia |
|---|---:|---|
| TypeScript | 5.9.3 | Tipos para props y componentes TSX. `tsconfig.json` activa `strict`, `noEmit`, `noUnusedLocals` y resolución `Bundler`; `npm run lint` ejecuta `tsc`. |
| TSX / JSX | `react-jsx` | Sintaxis de componentes declarativos en `src/*.tsx`; TypeScript verifica tipos estáticos, pero no valida datos arbitrarios en tiempo de ejecución. |
| JavaScript / módulos ES | Sintaxis `import` / `export` | El código fuente usa módulos ES; Rspack los agrupa para Remotion. No hay un campo `"type"` en `package.json` que convierta automáticamente todos los `.js` de Node a ESM. |
| Node.js | 26.13.0 observado | Ejecuta npm, Remotion CLI, TypeScript y ESLint. El rango declarado es `^20.19.0 || ^22.13.0 || >=24`. |
| npm | 11.20.0 observado | Instala dependencias descritas por `package.json` y fijadas por `package-lock.json` (lockfile v3). |
| CSS | Sin versión | `src/TerraVidaScene2.css` se importa desde la escena 2; la mayoría de los estilos también se expresan como objetos de estilo en TSX. |

Las versiones de Node y npm son las del equipo en la fecha de auditoría, no una versión fijada dentro del repositorio. La reproducción debe respetar el rango `engines` y conservar el lockfile.

## B. Dependencias de interfaz y video

| Paquete | Versión instalada | Uso comprobado |
|---|---:|---|
| `react`, `react-dom` | 19.3.1 | Componentes, elementos y render del árbol visual. |
| `remotion` | 4.0.551 | Registro y configuración de la composición, secuencias, tiempo, interpolación y utilidades. |
| `@remotion/cli` | 4.0.551 | Studio, enumeración y render de composiciones; ofrece `npm run dev`, `npm run build` y los comandos CLI. |
| `@remotion/media` | 4.0.551 | `Audio` y `Video` en las escenas. Los recursos locales se resuelven con `staticFile()`. |
| `@remotion/fonts` | 4.0.551 | `loadFont()` carga `public/fonts/Inter-Variable.ttf` en `src/index.ts`. |
| `@remotion/three` | 4.0.551 | `ThreeCanvas` para el globo terrestre de la apertura. |
| `@react-three/fiber` | 9.8.2, transitiva | Render React de la escena Three.js; `src/EarthGlobe.tsx` importa `useLoader`. |
| `three` | 0.188.0, transitiva | Geometrías, materiales, luces y texturas del globo. |
| `@remotion/effects` | 4.0.551 | Dependencia declarada e instalada; no se encontró un import en `src/` durante esta auditoría. No se atribuye ningún efecto de la pieza a este paquete. |
| `@remotion/renderer` y compositor Windows | 4.0.551, transitivos | Llegan mediante la CLI. El paquete del compositor incluye el ejecutable FFmpeg inspeccionado. |
| `eslint` | 10.15.0 | Linter ejecutado por `npm run lint`. |
| `@remotion/eslint-config-flat` | 4.0.551 | Configuración ESLint importada por `eslint.config.mjs`. |
| `typescript` | 5.9.3 | Verificación de tipos, sin emitir JavaScript. |
| `prettier` | 3.8.1 | Está instalado; no hay script `format` en `package.json`. |
| `@types/react`, `@types/three`, `@types/web` | 19.3.0, 0.187.0, 0.0.166 | Definiciones de tipos, no bibliotecas de ejecución. |

No se encontró uso de `@remotion/player`, `TransitionSeries`, una biblioteca externa de subtítulos ni un framework de aplicación web. `src/Composition.tsx` es un ejemplo de composición genérico que no se importa desde `src/index.ts`; la composición activa se registra en `src/Root.tsx`.

## C. APIs Remotion presentes

El código real usa `Composition`, `Sequence`, `AbsoluteFill`, `useVideoConfig`, `useCurrentFrame`, `interpolate`, `spring`, `staticFile`, `Audio`, `Video`, `Img` y `ThreeCanvas`. Las secuencias anidadas convierten frames locales en intervalos dentro de la composición. Las animaciones de opacidad, escala, traslación y trazos se calculan a partir del frame actual; no son animaciones CSS dependientes del reloj del navegador.

`src/Root.tsx` registra la composición y sus propiedades de salida. `src/TerraVida.tsx` organiza las cinco escenas en el timeline global. `src/index.ts` carga la fuente y llama a `registerRoot()`. Véase [Referencia de código](codebase-reference.md).

## D. Audio, video y formatos

- Los cinco archivos `public/vo-escena1.mp3` a `public/vo-escena5.mp3` son MP3 con códec MPEG Audio Layer III, mono y 48 kHz según `ffprobe`. Su bitrate medio observado está entre 87 y 91 kbit/s.
- El MP4 final fuera del repositorio usa video H.264 y audio AAC estéreo a 48 kHz. Es un contenedor MP4, no un códec.
- Los clips de Pexels son MP4/H.264; el clip regional NOAA es WebM/VP9.
- La composición React incorpora pistas con `@remotion/media`; el MP4 final ensamblado también pasó por el FFmpeg incluido en el compositor de Remotion.
- No hay música ni efectos de sonido en el mix final documentado.

Las definiciones de códec, contenedor, muestreo, bitrate, canales y sonoridad están en [Ingeniería de audio](audio-engineering.md). La trazabilidad y los metadatos están en [Activos de voz](voiceover-assets.md).

## E. Inteligencia artificial y producción de voz

Los registros del proyecto atribuyen las cinco locuciones a Edge TTS, voz `en-US-AndrewNeural`, con `rate=-5%` y `pitch=-1Hz`. La evidencia disponible incluye `CREDITOS.md` y el historial de trabajo, pero no un script de generación, solicitud original íntegra para todas las escenas, versión del cliente ni fecha verificable por pista. La versión instalada de `edge-tts` no está disponible en el entorno inspeccionado. El identificador de voz y los parámetros son, por tanto, un registro de producción, no metadatos incrustados en los MP3.

El repositorio incluye transcripciones escritas de las escenas 1, 2 y 5 en `GUION.md`. No se encontraron las transcripciones habladas de las escenas 3 y 4. No se inventan en esta documentación. La [documentación de voz](audio-voice-production.md) distingue hechos de registros incompletos.

El asistente de programación Copilot ayudó a modificar componentes y ensamblar/validar el video bajo instrucciones del usuario. No hay evidencia de generación de los clips o fotografías con IA: los recursos audiovisuales están atribuidos en `CREDITOS.md`. Las decisiones de contenido y los cambios de escena quedaron bajo instrucciones y revisión del usuario.

## F. Entorno, comandos y límites observados

| Comando | Acción |
|---|---|
| `npm ci` | Instala de forma reproducible a partir del lockfile. |
| `npm run dev` | Inicia Remotion Studio. |
| `npx remotion compositions` | Enumera las composiciones registradas. |
| `npm run build` | Ejecuta `remotion bundle`. |
| `npm run lint` | Ejecuta `eslint src && tsc`. |
| `npx remotion render TerraVida out/TerraVida.mp4` | Render normal de la composición; el ID debe ser explícito en automatización. |

El FFmpeg inspeccionado es `n7.1`, incluido bajo `node_modules/@remotion/compositor-win32-x64-msvc/`. Es una compilación reducida de Remotion con un conjunto limitado de filtros, muxers y encoders. La composición completa anteriormente agotó la memoria disponible en Chromium. El MP4 definitivo de la sesión se reconstruyó con segmentos y una mezcla de audio, no con un único render completo de Remotion; no se guardó un script de ensamblaje reproducible dentro del proyecto.

## G. Herramientas no verificadas o no utilizadas

- La carpeta fuente original no tenía un directorio `.git`; se preparó la publicación en un clon independiente del remoto GitHub vacío.
- No había `.gitattributes` ni evidencia de Git LFS en las fuentes originales.
- La copia de publicación usa como remoto `https://github.com/cd7-gis/video_terravid.git`.
- No se encontró un proyecto de Azure, base de datos, servicio de mapas en vivo ni canal de integración remota en esta composición.
- Las herramientas no listadas arriba no se presentan como parte de la cadena real.

## Fuentes oficiales de software

- [Remotion: fundamentos](https://www.remotion.dev/docs/the-fundamentals), [Composition](https://www.remotion.dev/docs/composition), [Sequence](https://www.remotion.dev/docs/sequence), [Audio](https://www.remotion.dev/docs/media/audio), [Video](https://www.remotion.dev/docs/media/video).
- [React: componentes](https://react.dev/learn), [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html), [Node.js API](https://nodejs.org/docs/latest/api/), [npm CLI](https://docs.npmjs.com/cli/v11/).
- [FFmpeg documentation](https://ffmpeg.org/documentation.html).
- [edge-tts, cliente comunitario](https://github.com/rany2/edge-tts). Es una biblioteca/CLI comunitaria para el servicio online de síntesis de voz de Microsoft Edge; no es prueba de que se haya usado Azure Speech.
