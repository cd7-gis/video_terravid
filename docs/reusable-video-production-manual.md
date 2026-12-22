# Manual reutilizable para producir videos con Remotion

Este manual describe un flujo general aplicable a documentales, demostraciones de producto, explicadores y videos de presentación. No requiere usar el tema, la paleta ni los medios de TerraVida.

## 1. Definir el problema comunicativo

Antes del storyboard, escribir una oración que indique qué debería poder explicar, decidir o recordar la audiencia tras ver el video. Evitar objetivos vagos como “que se vea profesional”. Definir también qué no se afirmará.

## 2. Audiencia y contexto

Identificar conocimiento previo, idioma, dispositivos, accesibilidad, lugar de reproducción y contexto de decisión. No asumir que todas las personas pueden escuchar el video o leer texto pequeño en la misma pantalla.

## 3. Duración, formato y criterios

Definir duración, formato de entrega, relación de aspecto, resolución, fps, codec, subtítulos y tamaño máximo. Calcular el presupuesto total de frames antes de programar:

```text
total_frames = duración_segundos × fps
segundos = frames / fps
```

Redondear y documentar cómo se distribuyen los frames entre escenas; no aceptar silenciosamente diferencias.

## 4. Guion y storyboard

Escribir el guion con voz, títulos en pantalla y datos en columnas separadas. Marcar pronunciación, silencios, fuentes y afirmaciones que requieren evidencia. Diseñar un storyboard con:

- objetivo narrativo por escena;
- frase o dato principal;
- imagen que sustenta esa idea;
- fuente/licencia del recurso;
- tiempo aproximado y transición;
- limitaciones o etiqueta de “ilustrativo”.

No usar una visualización ilustrativa como si fuera un resultado medido.

## 5. Diseño visual

Definir tipografía, contraste, safe areas, paleta, escalas y reglas de movimiento. Cada movimiento debe reforzar la lectura o transición. Probar los textos en la resolución final y en una previsualización reducida.

## 6. Recursos y derechos

Mantener inventario con ruta, autor, fuente, licencia, restricciones, transformaciones, escenas y evidencia del permiso. Revisar derechos de imagen, marcas, datos personales y cláusulas de stock además de la licencia de copyright.

## 7. Diseño sonoro y voz

Decidir si habrá locución, música, ambientes o efectos. Para TTS, registrar proveedor real, modelo/voz, texto, pronunciación, configuración, fecha, formato y licencia. Para voz humana, documentar consentimiento y cadena de grabación cuando exista permiso. No recrear una voz aprobada sin permiso.

## 8. Especificar y construir la composición

Crear la composición con una única fuente de verdad para resolución, fps y duración. Registrar cada escena como rango de frames semiabierto `[inicio, fin)`. Usar componentes modulares; mantener textos, datos y medios cerca de la escena que los usa.

En Remotion, el patrón de base es:

1. `Composition` registra ID, fps, dimensiones y `durationInFrames`.
2. `Sequence` asigna offset/duración.
3. `useCurrentFrame()` obtiene el frame local a la secuencia.
4. `interpolate()` o `spring()` determinan propiedades por frame.
5. `Img`, `Video` y `Audio` reproducen recursos en el timeline.

No acoplar una escena a datos supuestos; pasar por props lo que deba ser editable.

## 9. Integrar voz e imagen

Confirmar la duración real del audio y convertir su inicio a frame. Dejar silencios narrativos solo si son intencionales; no acelerar voz para que “quepa”. Alinear contenido visual con la frase semántica y conservar las colas necesarias al final de escena.

Ejemplo de cálculo:

```text
inicio_frame = inicio_segundos × fps
fin_frame = inicio_frame + duración_segundos × fps
```

Verificar si `Audio` está dentro de una secuencia padre; los offsets anidados se acumulan.

## 10. Render y gestión de recursos

1. Instalar según lockfile.
2. Enumerar composiciones.
3. Renderizar stills y rangos pequeños.
4. Revisar memoria, tiempos y codecs disponibles.
5. Renderizar la composición completa solo después de comprobar escenas y medios.
6. Para render por partes, definir límites exactos, mismas dimensiones/fps/codec, y conservar una lista de ensamblaje reproducible.
7. No sobrescribir entregas previas.

## 11. Control de calidad

**Técnico:** build, lint, tipos, asset paths, frame count, fps, dimensión, streams, duración, decode completo, hash y sincronía.

**Editorial:** ortografía, claridad, claims, continuidad, ritmo, legibilidad, identidad y cierre.

**Audio:** inteligibilidad, pausas, picos, true peak, loudness, canal, codec y escucha completa.

**Legal/accesibilidad:** atribuciones, permisos de personas, subtítulos, contraste, idioma, contexto y términos de uso.

No convertir una ejecución exitosa de build en prueba de que el MP4 está correcto; validar el artefacto final.

## 12. Publicación y preservación

Conservar fuentes aprobadas, licencias y versiones. Entregar el archivo principal, checksum, codec/dimensiones/duración, subtítulos y créditos. Indicar pruebas que faltan. Evitar publicar secretos, capturas con datos personales o licencias no confirmadas.

## Plantillas

- [Especificación de proyecto de video](../templates/video-project-spec.md)
- [Especificación de escena](../templates/scene-spec.md)

## Criterio de adaptación

El método es independiente del tema; la paleta, narrativa, recursos, licencias, APIs y composición se deben decidir para cada proyecto. No copiar a otro video nombres de producto, datos agrícolas, voz, stock ni afirmaciones de TerraVida.
