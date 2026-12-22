# Producción de voz en off

## Alcance y nivel de evidencia

Esta página separa:

- **Hecho verificado:** inspección de código, archivo o metadatos.
- **Registro histórico:** anotación en `CREDITOS.md` o en el historial de trabajo, no necesariamente reproducible desde el repositorio actual.
- **Desconocido:** la evidencia disponible no permite afirmarlo.

Se auditó la copia fuente de trabajo antes de preparar la publicación. No se modificó ni regeneró ningún audio durante la documentación o la transferencia.

## Cadena de producción registrada

```mermaid
flowchart LR
    A[Guion inglés] --> B[Edición narrativa]
    B --> C[Selección de voz y parámetros]
    C --> D[Edge TTS, según registro histórico]
    D --> E[MP3 por escena]
    E --> F[ffprobe: formato y duración]
    E --> G[loudnorm: medición posterior]
    F --> H[Audio de cada componente Remotion]
    G --> I[Remix final de cinco pistas]
    H --> J[Previews y render de segmentos]
    I --> K[MP4 H.264 + AAC]
    J --> K
    K --> L[ffprobe y decodificación completa]
```

La cadena real tiene dos niveles. La composición activa carga cada MP3 en la escena correspondiente mediante `Audio` y `staticFile()`. Para el MP4 final de esta sesión se creó, además, una mezcla estéreo a 48 kHz con los cinco archivos, offsets globales y silencio hasta el final visual. Esa mezcla se multiplexó con los segmentos de imagen. El ensamblaje final se hizo fuera del árbol de fuentes y no quedó automatizado en un script versionado.

## Origen declarado de la voz

`CREDITOS.md` y los registros de trabajo indican **Edge TTS**, voz `en-US-AndrewNeural`, velocidad `-5%` y tono `-1Hz` para las cinco locuciones. La voz se describe en el proyecto como masculina y natural; “masculina” es una descripción perceptual/registrada, no un atributo acústico medido.

El repositorio no incluye el script de síntesis, la versión del cliente Python, el payload completo de cada solicitud ni una fecha de generación por archivo. El entorno auditado tampoco tiene `edge-tts` instalado. Los MP3 no contienen metadatos que certifiquen proveedor, identificador de voz o parámetros. En consecuencia:

1. El motor y los parámetros se documentan como **registro histórico del proyecto**.
2. No es posible regenerar bit a bit las voces a partir del repositorio.
3. No se afirma que se usara la API de Azure Speech.
4. No hay evidencia de clonación de una voz humana ni de una grabación humana.
5. Las condiciones vigentes de uso comercial/redistribución de la voz no se pudieron verificar; deben revisarse antes de distribuir el audio en otro contexto.

El [cliente `edge-tts`](https://github.com/rany2/edge-tts) se describe como una biblioteca y CLI de Python para el servicio online de voz de Microsoft Edge. La página es del proyecto comunitario; no constituye documentación contractual de Microsoft.

## Guiones conservados

### Escena 1 — texto escrito disponible

> Every field tells a story. But understanding what is happening across the land is not always easy. For small-scale farmers, the challenge is not just collecting information. It is knowing what that information means.

### Escena 2 — texto aprobado registrado

> Behind Colombian coffee are families managing small farms across complex terrain. Steep slopes, persistent clouds and limited field visits make it difficult to know where to start. TerraVida brings satellite observations and geospatial data together to identify areas that may deserve attention. It turns that evidence into a clear priority, explained in plain language, to help guide the next field visit.

### Escena 3 — transcripción no encontrada

Existe `public/vo-escena3.mp3` y la escena carga ese recurso a través de la prop `narrationSrc`. `GUION.md` no conserva el texto exacto de esta locución y no se encontró una transcripción fuente. Las frases visibles en pantalla no deben tratarse como una transcripción.

### Escena 4 — transcripción no encontrada

Existe `public/vo-escena4.mp3` y `TerraVidaScene4.tsx` lo carga directamente. No se encontró un texto narrado fuente en `GUION.md`; tampoco se reconstruye desde los textos en pantalla.

### Escena 5 — texto escrito disponible

> From satellite observations to clearer explanations, TerraVida brings environmental information closer to the people who work the land. It does not replace a farmer's knowledge. It helps put better evidence in their hands. TerraVida. Observe your crop with information from the land.

## Voz unificada y regeneraciones

El historial del proyecto registra que las locuciones 1, 3, 4 y 5 se regeneraron para usar la voz maestra de escena 2; posteriormente escena 2 se regeneró con la misma identificación y parámetros. `CREDITOS.md` registra la voz común para escenas 1–5. Es una declaración de trazabilidad, no una comparación perceptual independiente. La pista anterior de escena 2 no se encontró en `public/` y no se conserva aquí.

La coherencia entre pistas debe comprobarse escuchándolas en secuencia y con niveles igualados; un identificador de voz igual no garantiza pronunciación, emoción, timbre o prosodia idénticos entre generaciones.

## Qué hace un sistema TTS

Text-to-Speech (TTS) es la síntesis de una señal de habla a partir de texto y parámetros de voz. No es reconocimiento de voz: reconocimiento convierte una señal hablada en una hipótesis textual; TTS convierte texto en audio.

Un sistema moderno puede normalizar texto, segmentarlo, asignar pronunciación, estimar prosodia y generar una forma de onda mediante un modelo acústico y un vocoder. La prosodia incluye ritmo, acento, entonación y pausas. Los nombres propios, abreviaturas y términos regionales pueden requerir indicaciones de pronunciación o validación humana. Estos pasos describen familias generales de TTS; no se dispone de una descripción técnica del modelo `en-US-AndrewNeural` usado en este proyecto.

El archivo resultante codifica muestras discretas. La frecuencia de muestreo indica cuántas muestras por segundo se almacenan; la cuantización representa amplitud con precisión finita; el códec MP3 comprime la señal con pérdida. No se deduce naturalidad ni fidelidad perceptual únicamente del sample rate o del tamaño del archivo.

## Evaluación: lo que se midió y lo que no

Se verificaron los formatos y duraciones con `ffprobe`, y se midió sonoridad/true peak con el filtro `loudnorm` de FFmpeg 7.1. Las pistas originales dieron entre −16,70 y −16,18 LUFS integrados y picos verdaderos medidos de −1,43 a −1,25 dBTP. Véase [Activos de voz](voiceover-assets.md) para valores y hashes.

No hay registro de una prueba de escucha con usuarios, evaluación ciega, transcripción automática, evaluación formal de pronunciación ni encuesta de inteligibilidad. Una medición objetiva no reemplaza esos controles subjetivos.

## Uso y reproducción

Las pistas se integran en:

- [Escena 1](../src/TerraVidaOpening.tsx)
- [Escena 2](../src/TerraVidaScene2.tsx)
- [Escena 3](../src/TerraVidaScene3Architecture.tsx), mediante `narrationSrc`
- [Escena 4](../src/TerraVidaScene4.tsx)
- [Escena 5](../src/TerraVidaScene5.tsx)

Antes de regenerar una voz, conservar el texto exacto, la fecha, la herramienta y su versión, el identificador de voz, los parámetros, la pronunciación, el archivo fuente y el hash. No volver a generar una pista aprobada sin autorización explícita.
