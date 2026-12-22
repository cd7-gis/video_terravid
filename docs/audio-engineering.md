# Ingeniería de audio y accesibilidad

## Formatos, códecs y parámetros

| Término | Significado | Aplicación en TerraVida |
|---|---|---|
| Archivo | Secuencia de bytes guardada en una ruta. | `public/vo-escenaN.mp3` son cinco archivos independientes. |
| Formato | Organización del contenido y sus metadatos; puede nombrar un formato de flujo o contenedor. | MP3 es el formato de las locuciones; MP4 es el contenedor del video final. |
| Códec | Algoritmo que codifica/decodifica audio o video. | MP3/MPEG Audio Layer III y AAC para audio; H.264 para video final. |
| Contenedor | Estructura que multiplexa una o más pistas y metadatos. | El MP4 final contiene una pista H.264 y una AAC. |
| Frecuencia de muestreo | Número de muestras por segundo, en Hz. | MP3 fuente: 48.000 Hz mono; mezcla final: 48.000 Hz estéreo. |
| Canales | Número de señales simultáneas. | Mono: 1. Estéreo: 2, habitualmente izquierda y derecha. |
| Bitrate | Tasa media o configurada de bits por segundo. | Los MP3 fuente promedian aproximadamente 87–91 kbit/s; es un promedio informado por `ffprobe`. |
| Profundidad de bits | Precisión de amplitud de PCM por muestra. | No hay un valor PCM fijo equivalente que se pueda atribuir a los MP3/AAC comprimidos. El decodificador produce PCM temporalmente. |

MP3 no es un códec de video. MP4 no identifica por sí solo un códec: puede contener distintas combinaciones de pistas. En el resultado observado, `ffprobe` identificó H.264 y AAC.

## Muestreo y cuantización

Una señal analógica se representa midiendo amplitud en instantes discretos. Para una señal estrictamente limitada en banda a `f_max`, el teorema de muestreo de Nyquist–Shannon requiere una frecuencia de muestreo mayor que dos veces la frecuencia máxima para reconstrucción ideal. Los sistemas reales emplean filtros anti-aliasing; los detalles del filtro, la fuente y el procesamiento importan. Subir el sample rate por sí solo no garantiza una mejora audible.

La cuantización asigna cada amplitud a un nivel discreto. En PCM lineal, más bits permiten más niveles teóricos y reducen el error de cuantización, aunque el ruido, la cadena analógica y el nivel de grabación también influyen. MP3 y AAC aplican compresión perceptual con pérdida; no se describen correctamente como audio PCM de 16 o 24 bits.

## Mono, estéreo y conversión

Una voz centrada puede grabarse o sintetizarse en mono: ocupa un solo canal y evita duplicar una señal idéntica. La mezcla de esta producción convierte cada voz mono a dos canales estéreo a 48 kHz. Esto no crea información espacial real; suele producir una voz centrada si ambos canales reciben la misma señal.

La composición Remotion incluye las pistas de voz por escena. El MP4 entregado se creó con una mezcla final y el resultado inspeccionado es AAC, estéreo, 48 kHz. No se añadió música.

## Bitrate, compresión y tamaño

- **CBR** mantiene una tasa nominal fija; **VBR** la ajusta al contenido. El bitrate medio de un archivo no demuestra por sí solo el modo CBR/VBR.
- **Compresión con pérdida** descarta información para reducir tamaño (MP3, AAC, H.264). Las sucesivas recomprensiones pueden acumular artefactos; conviene conservar los originales aprobados.
- **Compresión sin pérdida** permite reconstruir exactamente las muestras originales, a costa de mayor tamaño que un códec perceptual comparable.
- El tamaño depende de duración, bitrate, número de pistas, resolución, complejidad visual y ajustes de codificación.

El MP3 fuente está comprimido con pérdida. La salida AAC vuelve a codificar la mezcla; el proceso no reemplaza los MP3 originales. Los datos no permiten certificar CBR/VBR para cada MP3.

## Ganancia, dinámica y sonoridad

- **Ganancia** escala una señal; no equivale a compresión.
- **Pico de muestra** es el valor máximo de las muestras digitales.
- **True peak** estima picos inter-muestra que pueden superar el pico de muestra al reconstruir la señal.
- **RMS** resume energía cuadrática promedio; no modela por sí solo la sensibilidad perceptual.
- **LUFS/LKFS** son medidas de sonoridad de programa con ponderación y gating especificados en ITU-R BS.1770.
- **Rango dinámico** describe variación de nivel bajo una métrica definida; no es intercambiable con sonoridad integrada.
- **Compresión dinámica** reduce variación según umbral/ratio/tiempos; **limitación** es una forma extrema de control de picos.
- **Normalización de pico** ajusta el pico a un techo. **Normalización de sonoridad** ajusta loudness integrado a un objetivo. Una no implica la otra.

La recomendación ITU-R BS.1770 define algoritmos para medir loudness de programas y true peak. EBU R 128 usa estas medidas y recomienda un objetivo de sonoridad para su ámbito de radiodifusión. El objetivo EBU no debe trasladarse automáticamente a una publicación web, un festival o una plataforma: definir objetivo, true peak y loudness-range según canal de distribución.

### Mediciones de las cinco locuciones

Auditoría con FFmpeg 7.1 `loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json`. Los valores `input_i` y `input_tp` son mediciones de entrada; el filtro se usó como medidor y su salida se descartó.

| Archivo | LUFS-I medidos | True peak medido (dBTP) | LRA medido | Interpretación |
|---|---:|---:|---:|---|
| `vo-escena1.mp3` | −16,38 | −1,39 | 1,20 LU | Dentro del entorno de nivel registrado. |
| `vo-escena2.mp3` | −16,70 | −1,25 | 2,70 LU | No coincide exactamente con −16 LUFS; no implica una avería. |
| `vo-escena3.mp3` | −16,26 | −1,37 | 2,00 LU | Dentro del entorno de nivel registrado. |
| `vo-escena4.mp3` | −16,19 | −1,43 | 1,30 LU | Dentro del entorno de nivel registrado. |
| `vo-escena5.mp3` | −16,18 | −1,39 | 1,20 LU | Dentro del entorno de nivel registrado. |

Estas mediciones son técnicas y reproducibles sobre los archivos actuales. No son una evaluación perceptual ni certifican que todos los dispositivos reproduzcan la voz al mismo nivel. La mezcla final decodificó completamente sin errores; no se documentó una medición de loudness independiente del AAC final.

## Sincronización con el timeline

La composición es de 30 fps. Para convertir entre tiempo y frames:

```text
frame = tiempo_en_segundos × FPS
duración_en_segundos = duración_en_frames / FPS
```

En Remotion, una pista `Audio` dentro de una escena hereda el offset de la `Sequence` que la contiene. La pista empieza en el frame local 0, salvo que se indique `from`, `trimBefore` u otro control. Los inicios de escenas se verificaron en `src/TerraVida.tsx`; las duraciones de las pistas provienen de `ffprobe`.

| Locución | Escena | Frame global de inicio | Inicio (s) | Duración de voz | Final de voz (s) | Secuencia visual termina en (s) | Relación visual |
|---|---:|---:|---:|---:|---:|---:|---|
| `vo-escena1.mp3` | 1 | 0 | 0,000 | 12,960 s | 12,960 | 15,000 | La secuencia deja ~2,04 s al final. |
| `vo-escena2.mp3` | 2 | 450 | 15,000 | 24,432 s | 39,432 | 41,733 | ~2,301 s de cola visual. |
| `vo-escena3.mp3` | 3 | 1252 | 41,733 | 41,424 s | 83,157 | 83,733 | ~0,576 s de cola visual. |
| `vo-escena4.mp3` | 4 | 2512 | 83,733 | 16,488 s | 100,221 | 106,733 | ~6,512 s de cola visual. |
| `vo-escena5.mp3` | 5 | 3202 | 106,733 | 17,112 s | 123,845 | 124,733 | ~0,888 s de cola visual. |

El último frame de la composición es 3741; el primer frame es 0. La duración es `3742 / 30 = 124,733… s`. Los finales de voz no se fuerzan a coincidir con el final de una escena: el espacio posterior funciona como cola visual y/o silencio.

Para comprobar sincronía semántica se revisa el mismo mensaje hablado y la acción visual en frames cercanos a las frases; se inspeccionan inicios, pausas, cambios de escena y el cierre. La simple coincidencia temporal no demuestra que la imagen represente fielmente una afirmación.

## Protocolo de calidad auditiva propuesto

**Controles objetivos:** integridad de decodificación; formato, sample rate y canales; duración; pico y true peak; LUFS-I/LRA; clipping; sincronía de offsets; comparación de niveles entre pistas.

**Controles de escucha:** comprensión sin leer subtítulos; pronunciación de TerraVida y nombres propios; naturalidad; ritmo y pausas; consistencia del narrador; fatiga tras reproducción completa; ruido, artefactos y distorsión; traducción emocional de la voz; relación voz/música cuando corresponda.

No hay evidencia de que se haya realizado una escucha ciega o evaluación con usuarios. La lista anterior es un protocolo futuro, no un resultado.

## Accesibilidad audiovisual

WCAG 2.2 distingue varios requisitos para medios pregrabados. El criterio 1.2.2 trata subtítulos para audio pregrabado en medios sincronizados; 1.2.3 trata alternativa textual o audiodescripción en los casos previstos; 1.2.5 exige audiodescripción para cierto contenido de video pregrabado en nivel AA. El criterio 1.4.3 trata contraste de texto. Aplicabilidad depende de cómo se publique y de la conformidad objetivo.

En el repositorio no se halló un archivo `.srt`, `.vtt`, pista de subtítulos ni audiodescripción. Los textos gráficos visibles no equivalen a subtítulos completos y sincronizados. No se afirma conformidad WCAG: hace falta revisar la versión publicada, subtítulos, contraste, legibilidad, reproducción sin audio y necesidades de audiodescripción.

Referencias: [ITU-R BS.1770-5](https://www.itu.int/rec/R-REC-BS.1770-5-202311-I/en), [EBU R 128](https://tech.ebu.ch/docs/r/r128.pdf), [WCAG 2.2](https://www.w3.org/TR/2024/REC-WCAG22-20241212/), [Web Audio API](https://www.w3.org/TR/webaudio/).
