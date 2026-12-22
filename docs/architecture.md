# Arquitectura audiovisual

## Límites del sistema

Este repositorio contiene una composición de Remotion y sus medios estáticos. No contiene, en la composición de video, servicios de backend, una API geoespacial ni un modelo de datos en vivo. Las capturas de la interfaz muestran un estado de demostración suministrado por el usuario; los diagramas visuales recreados en escena 3 se declaran esquemáticos.

```mermaid
flowchart LR
    CLI[npm scripts / Remotion CLI] --> Entry[src/index.ts]
    Entry --> Register[registerRoot]
    Register --> Root[src/Root.tsx: Composition TerraVida]
    Root --> Timeline[src/TerraVida.tsx]
    Timeline --> S1[Escena 1]
    Timeline --> S2[Escena 2]
    Timeline --> S3[Escena 3]
    Timeline --> S4[Escena 4]
    Timeline --> S5[Escena 5]
    S1 --> Media[staticFile: medios públicos]
    S2 --> Media
    S3 --> Media
    S4 --> Media
    S5 --> Media
    Media --> Browser[Render de frames y medios]
    Browser --> Encoder[Codificación del video]
    Encoder --> MP4[MP4 H.264 + AAC]
```

El diagrama representa el flujo previsto de Remotion, no una afirmación de que el MP4 definitivo se haya generado en un único proceso. Para el archivo actual, el render integral de Chromium agotó memoria; se usaron segmentos ya renderizados y se ensamblaron con el FFmpeg incluido en el compositor.

## Ciclo de composición

1. `src/index.ts` carga Inter y registra la raíz.
2. `src/Root.tsx` declara la composición `TerraVida` con duración, resolución y fps.
3. `src/TerraVida.tsx` distribuye escenas sin huecos en frames globales.
4. Cada escena compone unidades locales, animaciones y medios.
5. `staticFile()` resuelve los recursos dentro de `public/`.
6. Remotion determina el árbol visual en cada frame y procesa las pistas sincronizadas.
7. El renderer/codificador produce el contenedor final. En el MP4 de esta sesión, la concatenación de video y el remix fueron pasos externos y explícitos.

## Dependencias

La composición directa depende de React, Remotion core, `@remotion/media`, `@remotion/fonts` y `@remotion/three`. `@remotion/three` usa React Three Fiber y Three.js para el globo. Véase [stack tecnológico](technology-stack.md) y [referencia de código](codebase-reference.md).

## Fuente de verdad y protección

- Dimensiones/fps/duración: `src/Root.tsx`.
- Timeline y offsets: `src/TerraVida.tsx`.
- Texto de voz preservado: `GUION.md`; incompleto para escenas 3/4.
- Recursos y derechos: `CREDITOS.md`, complementado por [assets y licencias](assets-and-licenses.md).
- Procedencia de voz: [voice production](audio-voice-production.md).
- Decisiones que no deben reabrirse accidentalmente: [decisions log](decisions-log.md).
- Diagnósticos reproducibles: [troubleshooting](troubleshooting.md).

Cambiar una escena aprobada requiere identificar archivos permitidos, mantener la duración y revisar los offsets y el audio. La documentación no autoriza a modificar assets o escenas aprobadas.
