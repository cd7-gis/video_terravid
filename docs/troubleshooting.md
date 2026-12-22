# Diagnóstico y problemas conocidos

## Render completo: falta de memoria

**Síntoma observado:** Chromium agotó la memoria disponible al intentar renderizar la composición completa; el fallo ocurrió incluso con una salida de preview reducida. Un render aislado de escenas 2 y 5 sí finalizó.

**Interpretación:** no es evidencia de que los MP4 fuente o el proyecto estén corruptos. El proyecto conserva una composición 1920 × 1080; la exportación final disponible se ensambló en 960 × 540 para ajustarse a la memoria observada.

**Qué comprobar antes de reintentar:**

1. Consultar memoria libre y procesos del equipo.
2. Ejecutar `npx remotion compositions` y confirmar ID `TerraVida`, fps y duración.
3. Probar primero uno o varios frames de cada escena.
4. Probar una sola escena a resolución de preview.
5. Si vuelve a fallar, usar exportación por segmentos con rangos no solapados y parámetros idénticos; conservar el MP4 previo.
6. Documentar la resolución real, codecs, duración y resultado de decodificación.

No presentar el resultado 960 × 540 como un render a 1920 × 1080. No eliminar ni sobrescribir un render de referencia.

## FFmpeg incluido y filtros limitados

El ejecutable del compositor es FFmpeg n7.1, compilado como una versión reducida. Su lista de filtros está restringida; durante el ensamblaje se rechazó `setsar` porque no estaba incluido. Al usar la salida `null`, el encoder automático tampoco pudo seleccionar un encoder predeterminado; especificar un encoder compatible (`rawvideo`/`pcm_s16le`) permitió validar una decodificación completa.

Antes de copiar un comando de FFmpeg:

```powershell
$ff = "node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe"
& $ff -version
& $ff -filters
& $ff -encoders
```

No asumir que un filtro listado en documentación upstream está disponible en esta compilación. No instalar otro FFmpeg ni cambiar herramientas del proyecto sin necesidad y autorización.

## MP3 no coincide con valores escritos en prompts antiguos

Los cinco archivos actuales se verificaron como 48 kHz mono. `vo-escena2.mp3` dura 24,432 s, no 26,72 s. Los valores antiguos describían una etapa anterior o un requisito deseado; para el estado actual siempre se usan metadatos de `ffprobe`.

## Falta un archivo multimedia

1. Comprobar si la ruta de `staticFile()` está bajo `public/`.
2. Comparar mayúsculas, extensión y espacios de la ruta.
3. Ejecutar la verificación de referencias descrita en `assets-and-licenses.md`.
4. No reemplazar un recurso ausente con una imagen inventada ni descargar un reemplazo sin autorización cuando la licencia o narrativa cambie.

En la auditoría actual, las 20 referencias literales a `staticFile()` se resolvieron; la voz de escena 3 se pasa mediante una prop dinámica y el archivo existe.

## Voz o escena parece desincronizada

1. Verificar inicio y duración en `src/TerraVida.tsx`.
2. Verificar duración real del MP3 con `ffprobe`.
3. Convertir `frames / 30` a segundos; inspeccionar el frame local, no solo el frame global.
4. Revisar si hay `from`, `trimBefore`, `durationInFrames` o una secuencia padre.
5. No acelerar, recortar o regenerar una locución aprobada para ocultar un error de offset.

Los offsets actuales están en `audio-engineering.md`; la tabla SHA/duración está en `voiceover-assets.md`.

## No hay transcripción de escena 3 o 4

Las voces existen, pero `GUION.md` no conserva su texto. Las frases visibles en pantalla no son un sustituto seguro de una transcripción. Recuperar el texto aprobado desde una fuente del productor antes de traducirlo o crear subtítulos.

## Git o historial no disponible

La carpeta actual no se reconoce como un repositorio Git y no contiene `.git`. Por ello no se pueden usar `git diff`, `git log`, ramas o remotos para recuperar el origen de decisiones. No ejecutar `git init` o publicar la carpeta sin autorización.

## Licencias de medios

La consulta automatizada de Pexels devolvió HTTP 403. No significa que la licencia sea inválida ni que esté confirmada. Conservar atribuciones y verificar las condiciones vigentes directamente antes de redistribuir clips o usar imágenes de personas en publicidad.
