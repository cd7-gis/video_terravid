# Inventario y trazabilidad de locuciones

## Resultado de inspección

Fecha de inspección: 2026-12-22. Las cinco pistas presentes en `public/` son MP3, códec MPEG Audio Layer III, 48.000 Hz y mono. `ffprobe` informó bitrates medios de aproximadamente 87–91 kbit/s. El archivo comprimido no expone una profundidad PCM fija.

Los hashes SHA-256 se calcularon sobre los archivos presentes. Son identificadores de integridad; cualquier cambio de bytes debe producir otro hash.

| Archivo relativo | Tamaño | Duración | Canales | Bitrate medio | SHA-256 |
|---|---:|---:|---:|---:|---|
| [`public/vo-escena1.mp3`](../public/vo-escena1.mp3) | 142.748 B | 12,960 s | 1 | 88.116 bit/s | `643F67716AC09E1F2F5897357F321DE6B3A0313210C9499D631277135ACAD019` |
| [`public/vo-escena2.mp3`](../public/vo-escena2.mp3) | 274.796 B | 24,432 s | 1 | 89.979 bit/s | `8D04379024FCCBCE3B4B5A67807DAF2298558BBF406482390D77FB13446E73D8` |
| [`public/vo-escena3.mp3`](../public/vo-escena3.mp3) | 467.900 B | 41,424 s | 1 | 90.363 bit/s | `1E7BB128D2370CA8D7240BBFDB150A3852C308DA06CE5920A7ECC9AA53B95AA1` |
| [`public/vo-escena4.mp3`](../public/vo-escena4.mp3) | 184.916 B | 16,488 s | 1 | 89.721 bit/s | `49AD63E295F76A4E077A9FC26E0854E051483107DC277C273059FE289824E893` |
| [`public/vo-escena5.mp3`](../public/vo-escena5.mp3) | 186.548 B | 17,112 s | 1 | 87.212 bit/s | `459BE8590562B0CC7BD0D8B2ECFD6C04D07B67DC6C244EFE9861C5CC4C7359C7` |

Bitrate de la tabla: promedio del contenedor reportado por `ffprobe`, no una afirmación de CBR. No se observa un campo confiable que permita clasificar cada archivo como CBR o VBR.

## Asignación por escena

| Archivo | Componente | Inicio global | Fin de voz global | Función |
|---|---|---:|---:|---|
| `vo-escena1.mp3` | `TerraVidaOpening` | frame 0 / 0 s | frame temporal equivalente a 12,960 s | Presenta el reto de comprender el territorio y la información. |
| `vo-escena2.mp3` | `TerraVidaScene2` | frame 450 / 15 s | 39,432 s globales | Enmarca familias cafeteras, barreras de observación y el apoyo informativo de TerraVida. |
| `vo-escena3.mp3` | `TerraVidaScene3Architecture`, prop `narrationSrc` | frame 1252 / 41,733 s | 83,157 s globales | Acompaña la demostración de la plataforma, sus evidencias, explicación y validación. El texto exacto no está preservado. |
| `vo-escena4.mp3` | `TerraVidaScene4` | frame 2512 / 83,733 s | 100,221 s globales | Acompaña el paso del paisaje y la parcela a información e interpretación. El texto exacto no está preservado. |
| `vo-escena5.mp3` | `TerraVidaScene5` | frame 3202 / 106,733 s | 123,845 s globales | Recapitula la relación entre observaciones, explicaciones y criterio humano; cierra con lema. |

La tabla de sincronía completa, incluidos los intervalos visuales, está en [Ingeniería de audio](audio-engineering.md).

## Origen, aprobación y limitaciones

`CREDITOS.md` y los registros de trabajo atribuyen las cinco pistas a Edge TTS, voz `en-US-AndrewNeural`, `rate=-5%`, `pitch=-1Hz`. La integración continua y el mismo identificador son el objetivo documentado de la voz maestra. Los MP3 no contienen metadatos que demuestren generador, modelo o parámetros; el script exacto de síntesis, su versión y la fecha por pista no están en el árbol actual. No es posible reconstruir bit a bit el proceso.

`GUION.md` conserva el texto de las escenas 1, 2 y 5. Las escenas 3 y 4 tienen archivos de voz y puntos de integración, pero no transcripciones guardadas. Se debe obtener el texto aprobado antes de generar subtítulos o nuevas versiones. No se debe sustituir o regenerar una pista aprobada sin autorización.

## Archivo final incluido

El MP4 aprobado está disponible en [`renders/TerraVida-final-definitivo-960.mp4`](../renders/TerraVida-final-definitivo-960.mp4). Se copió byte por byte desde el archivo final de la sesión; no se volvió a renderizar, recomprimir ni modificar. SHA-256: `A8C5254AC38DD4C5AB3B495D79002ABA1E0FA12658A71C7D8F80B96A9C6143D4`.

Metadatos verificados: 960 × 540, 30 fps, 3742 frames, 124,733 s, H.264 + AAC, AAC estéreo a 48 kHz, tamaño 21.139.223 bytes. El FFmpeg incluido decodificó completamente las pistas de video y audio sin error. El render final se conserva en `renders/`, no en `public/`.

La pista AAC final fue remezclada fuera de la composición. Según los comandos guardados en el historial de trabajo, cada MP3 se convirtió a estéreo/48 kHz, se retrasó a su offset global, se mezcló sin música, se extendió con silencio hasta la duración de imagen y se codificó en AAC. No se conserva un script de esta operación dentro del repositorio.
