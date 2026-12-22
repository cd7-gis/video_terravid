# Créditos y licencias

## Recursos proporcionados por el usuario

El inventario actual de `public/chat-attachments/` contiene cuatro capturas PNG
y un logo WebP. Su uso se limita a la autorización del usuario; no se les
atribuye una licencia externa. La mención histórica de 57 adjuntos no
corresponde al contenido presente en la carpeta auditada.

## Texturas de la Tierra

Archivos locales:

- `public/earth-daymap-8k.jpg` — Earth Day Map, 8K.
- `public/earth-clouds-8k.jpg` — Earth Clouds, 8K.

Fuente: [Solar System Scope — Solar Textures](https://www.solarsystemscope.com/textures/).
La página indica que las texturas se distribuyen bajo [Creative Commons
Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)
y permite su uso, adaptación y distribución, incluso comercial, con atribución.
La atribución requerida es: **Solar System Scope, Earth Day Map y Earth Clouds,
CC BY 4.0**. El sitio indica que las texturas se basan en datos de elevación e
imágenes de NASA.

## Modelo del satélite Terra (referencia histórica, no incluido ni usado)

`public/terra-satellite.glb` no está en el árbol actual y no se encontró una
referencia activa en `src/`. Esta sección conserva información de procedencia
histórica y no describe un recurso de la composición actual.

Fuente: [NASA 3D Resources — Terra](https://science.nasa.gov/3d-resources/terra/).
NASA presenta sus recursos 3D como gratuitos para descargar y usar; aplica
también la [guía de uso de imágenes y medios de NASA](https://www.nasa.gov/nasa-brand-center/images-and-media/).
La guía requiere atribuir NASA como fuente cuando corresponda y prohíbe sugerir
respaldo de NASA a un producto. No se encontró una licencia Creative Commons
específica para este modelo.

Se descargó e inspeccionó el [paquete Terra.zip de NASA](https://assets.science.nasa.gov/content/dam/science/cds/3d/resources/model/terra/Terra.zip?emrc=6b296057e0298),
desde la [página oficial del modelo](https://science.nasa.gov/3d-resources/terra/).
El ZIP contiene únicamente `Terra.fbx`; no contiene texturas TGA.

**Dependencias pendientes:** el GLB referencia `..\Terra.fbm\Side_Panels_TERRA.tga`
y `..\Terra.fbm\solarpanels.tga`. Esos archivos no están incluidos en el GLB ni
en el ZIP oficial revisado. Por tanto, el modelo no está listo para renderizar
con sus materiales originales. No se sustituyeron las texturas faltantes.

## Fotografías de cafetales y recolección

Las siguientes fotografías fueron descargadas tras aprobación del usuario.
Las páginas de origen indican [Creative Commons Attribution 2.0 Generic
(CC BY 2.0)](https://creativecommons.org/licenses/by/2.0/), que permite
adaptaciones y uso comercial con atribución:

- `public/coffee-triangle-006.jpg` — 1.024 × 683 px. mckaysavage,
  [Colombia – Coffee Triangle 006](https://www.flickr.com/photos/56796376@N00/8795646733).
- `public/coffee-triangle-012.jpg` — 1.024 × 683 px. mckaysavage,
  [Colombia – Coffee Triangle 012](https://www.flickr.com/photos/56796376@N00/8808037070);
  la descripción indica que muestra recolección de café.
- `public/coffee-triangle-049.jpg` — 683 × 1.024 px. mckaysavage,
  [Colombia – Coffee Triangle 049](https://www.flickr.com/photos/56796376@N00/8806269330);
  la descripción indica cerezas de café rojas y verdes.

La atribución de estas tres imágenes es: **mckaysavage, vía Flickr, CC BY 2.0**,
con enlace a la página de cada imagen y a la licencia.

`public/coffee-farmer-ciat.jpg` — 1.023 × 681 px. CIAT,
[Coffee Farmer 2](https://www.flickr.com/photos/38476503@N08/5867723356),
marcada [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/).
La licencia exige atribución y compartir las adaptaciones bajo la misma
licencia. La página no informa una autorización de imagen del retratado; no
usar en el anuncio sin verificar esos derechos.

## Paisaje cafetero de Pitalito

`public/finca-pitalito-huila.jpg` — 3.909 × 2.578 px.
Autor: Jhysus, [Finca cafetera en Pitalito, Huila, Colombia](https://commons.wikimedia.org/wiki/File:Finca_cafetera_en_Pitalito,_Huila,_Colombia.jpg).
Licenciada bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
Se debe atribuir al autor y a la fuente, enlazar la licencia e indicar cambios.
Cualquier adaptación debe compartirse bajo la misma licencia o una compatible.

## Transición satelital de nubes sobre los Andes

`public/andes-wave-clouds-noaa.webm` — 5,4 s, 1.440 × 1.080 px.
Fuente: [A multitude of mountain wave clouds on the lee of the Andes](https://commons.wikimedia.org/wiki/File:A_multitude_of_mountain_wave_clouds_on_the_lee_of_the_Andes_(CIRA_2019-07-16).webm).
Imágenes de CSU/CIRA y NOAA, capturadas por GOES-16. Commons la identifica
como dominio público bajo la política de obras del gobierno de EE. UU./NOAA.
El clip es una vista satelital de nubes andinas regionales, no nubes sobre una
parcela cafetera concreta; solo se usa en la transición regional.

## Videos de cafetales, cosecha y nubes de montaña

Los siguientes clips se descargaron de Pexels después de aprobación del
usuario. Sus páginas los identifican como videos de stock libres de regalías.
Se incluyen autores y enlaces como crédito:

- `public/cafetal.mp4` — **Lush Coffee Plantation in Costa Rica**, Mario Spencer
  3, [Pexels](https://www.pexels.com/video/lush-coffee-plantation-in-costa-rica-34695412/).
- `public/cosecha.mp4` — **Hand-Picking Coffee Cherries on Plantation**, Diego
  Castro Calderon,
  [Pexels](https://www.pexels.com/video/hand-picking-coffee-cherries-on-plantation-35048079/).
- `public/nubes.mp4` — **Dramatic Clouds Rolling Over Mountain Peaks**, Nui
  MALAMA,
  [Pexels](https://www.pexels.com/video/dramatic-clouds-rolling-over-mountain-peaks-35284316/).

La página principal de [licencia de Pexels](https://www.pexels.com/license/)
devolvió HTTP 403 al consultarla. El [centro de ayuda oficial](https://help.pexels.com/hc/en-us/articles/360042295174-What-is-the-license-of-the-photos-and-videos-on-Pexels)
indica uso personal y comercial gratuito; sus [reglas de uso](https://help.pexels.com/hc/en-us/articles/360042332714-What-are-the-rules-for-using-Pexels-photos-or-videos)
prohíben vender copias sin alterar y redistribuirlas en otras plataformas de
stock o fondos de pantalla. Se mantienen los créditos y enlaces originales.
La Escena 2 usa los tres clips como material de archivo; en pantalla se aclara
que no documentan el piloto de Naranjal. El clip de cafetal se identifica en
su fuente como una plantación en Costa Rica.

La Escena 2 también usa `coffee-triangle-006.jpg`, `coffee-triangle-012.jpg`
y `coffee-triangle-049.jpg`, acreditadas arriba bajo **Fotografías de
cafetales y recolección**. Son imágenes del Eje Cafetero, no del piloto de
Naranjal.

## Tipografía de la Escena 2

`public/fonts/Inter-Variable.ttf` — Inter Variable, obtenida de
[Google Fonts](https://github.com/google/fonts/tree/main/ofl/inter).
Se distribuye bajo SIL Open Font License 1.1; el texto de la licencia está en
`public/fonts/OFL.txt`.

## Capturas de la interfaz de TerraVida en la Escena 3

La Escena 3 usa capturas proporcionadas por el usuario, sin modificarlas:

- `public/chat-attachments/Captura de pantalla 2026-12-20 155329.png` —
  editor de parcela y mapa con `naranjal_demo_02`.
- `public/chat-attachments/Captura de pantalla 2026-12-20 155538.png` —
  indicadores espectrales y calidad de datos en la interfaz.
- `public/chat-attachments/Captura de pantalla 2026-12-20 155403.png` —
  respuesta capturada del asistente y sus limitaciones.
- `public/chat-attachments/Captura de pantalla 2026-12-20 155724.png` —
  guía de uso de TerraVida.

Los valores visibles se conservan tal como aparecen en las capturas del estado
de demostración; no se calcularon de nuevo ni se presentan como verificación
independiente en campo. La escena no lanza consultas en vivo.

La secuencia de escena 3 combina capturas del producto con gráficos creados en
código. Los gráficos de proceso son esquemáticos: no ejecutan una consulta y
no representan una parcela ni un resultado en vivo. La carpeta de este video
no contiene el backend de la aplicación; por ello, esta atribución no valida
implementaciones o servicios fuera del proyecto audiovisual.

## Locución y recursos de las escenas finales

Las Escenas 1–5 reutilizan o presentan exclusivamente recursos documentados
en este proyecto:

- `public/cafetal.mp4` — Pexels, Mario Spencer 3.
- `public/cosecha.mp4` — Pexels, Diego Castro Calderon.
- `public/coffee-farmer-ciat.jpg` — CIAT, CC BY-SA 2.0.
- Capturas de pantalla reales de TerraVida proporcionadas por el usuario.

No se presentan valores adicionales, resultados agrícolas, coordenadas ni
diagnósticos como datos vivos. Las etiquetas de evidencia, explicación y
observación humana describen el flujo real sin sustituir el criterio del usuario.

## Voz maestra de las Escenas 1–5

Los registros del proyecto atribuyen los archivos
`public/vo-escena1.mp3` a `public/vo-escena5.mp3` a Edge TTS, voz
`en-US-AndrewNeural`, rate `-5%` y pitch `-1Hz`. El árbol actual no contiene el
script de generación, versión de cliente ni fecha por pista, y los MP3 no
incluyen metadatos que certifiquen estos parámetros. No se afirma que el uso o
redistribución comercial esté autorizado. Para metadatos y huellas SHA-256,
consulta [`docs/voiceover-assets.md`](docs/voiceover-assets.md).

## Derechos y límites

Los clips Pexels son recursos de stock y no representan el piloto de Naranjal.
La página principal de licencia devolvió HTTP 403; el centro de ayuda oficial
proporcionó el resumen y las restricciones citadas arriba. Esto no es una
opinión legal ni una autorización adicional del autor. Las licencias de
imágenes no sustituyen autorizaciones de privacidad o imagen de personas. Los
términos aplicables a Edge TTS no se verificaron. El inventario y las
incertidumbres están en
[`docs/assets-and-licenses.md`](docs/assets-and-licenses.md).
