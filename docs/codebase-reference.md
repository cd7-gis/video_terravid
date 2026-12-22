# Referencia del código fuente

## Punto de entrada y registro

| Archivo | Responsabilidad | Dependencias y notas |
|---|---|---|
| [`src/index.ts`](../src/index.ts) | Carga Inter desde `public/fonts/Inter-Variable.ttf` mediante `loadFont()` y registra `RemotionRoot` con `registerRoot()`. | Es el entry point de Remotion. El registro espera a que la carga de fuente se resuelva. |
| [`src/Root.tsx`](../src/Root.tsx) | Declara la composición `TerraVida`: ID, dimensiones, fps, duración y props editables. | `logoWidth` y `logoHeight` predeterminados son 480. |
| [`src/TerraVida.tsx`](../src/TerraVida.tsx) | Distribuye las cinco escenas en el timeline global con `Sequence`. | Es la fuente de verdad para offsets y duraciones globales. No editar una duración sin revisar los inicios posteriores y `durationInFrames` del Root. |
| [`src/Composition.tsx`](../src/Composition.tsx) | Ejemplo de composición genérico de 1280 × 720 y 60 frames. | No está importado por `src/index.ts`; no es la composición activa. |
| [`remotion.config.ts`](../remotion.config.ts) | Configura Rspack, imagen de frame JPEG, sobrescritura y premount de 2 s. | La configuración CLI no sustituye opciones pasadas directamente a APIs Node. |

## Escenas y elementos

| Archivo | Responsabilidad | Entradas y recursos |
|---|---|---|
| [`src/TerraVidaOpening.tsx`](../src/TerraVidaOpening.tsx) | Escena 1: apertura de territorio, nubosidad regional, finca, recolección y marca. | Usa `vo-escena1.mp3`, texturas de la Tierra, clip NOAA, fotos del Eje Cafetero/Pitalito y logo proporcionado. |
| [`src/TerraVidaScene2.tsx`](../src/TerraVidaScene2.tsx) | Escena 2: familias, dificultad de observación, pregunta, parcela ilustrativa y cierre de marca. | Audio `vo-escena2.mp3`; clips `cosecha.mp4`, `nubes.mp4`, `cafetal.mp4`; fotos y logo. Importa `TerraVidaScene2.css`. |
| [`src/TerraVidaScene3Architecture.tsx`](../src/TerraVidaScene3Architecture.tsx) | Demostración visual del producto en seis bloques: territorio, datos, contexto, Python/IA, validación y decisión. | `narrationSrc` es una prop opcional; la composición pasa `vo-escena3.mp3`. Usa capturas proporcionadas por el usuario y el logo. |
| [`src/TerraVidaScene4.tsx`](../src/TerraVidaScene4.tsx) | Transición de paisaje y parcela a información e interpretación, y vuelta al agricultor. | Carga `vo-escena4.mp3`, `cafetal.mp4`, `cosecha.mp4`, foto CIAT y capturas. |
| [`src/TerraVidaScene5.tsx`](../src/TerraVidaScene5.tsx) | Recapitulación humana y cierre de marca con lema y firma. | `vo-escena5.mp3`, video de cosecha, foto CIAT, logo; acepta `logoWidth` y `logoHeight`. |
| [`src/EarthGlobe.tsx`](../src/EarthGlobe.tsx) | Malla esférica y capa de nubes en Three.js. | `useLoader(TextureLoader)` carga dos texturas; la rotación depende del frame local recibido como prop. |
| [`src/theme.ts`](../src/theme.ts) | Colores y familias tipográficas compartidas. | Constante tipada `as const`; los componentes también definen algunos estilos locales. |
| [`src/TerraVidaScene2.css`](../src/TerraVidaScene2.css) | Hoja CSS importada por escena 2. | Los estilos de movimiento principales están en TSX; no es una hoja global de todas las escenas. |

## Anatomía temporal

`Root.tsx` registra 3742 frames a 30 fps. `TerraVida.tsx` distribuye escenas en rangos semiabiertos `[inicio, fin)`:

| Escena | Inicio | Duración | Rango global | Tiempo |
|---|---:|---:|---|---|
| 1 | 0 | 450 | `[0, 450)` | 0–15 s |
| 2 | 450 | 802 | `[450, 1252)` | 15–41,733 s |
| 3 | 1252 | 1260 (`42 × fps`) | `[1252, 2512)` | 41,733–83,733 s |
| 4 | 2512 | 690 (`23 × fps`) | `[2512, 3202)` | 83,733–106,733 s |
| 5 | 3202 | 540 (`18 × fps`) | `[3202, 3742)` | 106,733–124,733 s |

Los rangos son contiguos: no existe hueco temporal entre escenas; el último frame renderizado es 3741.

## Patrón de componentes

Un plano suele ser un componente React que lee `useCurrentFrame()` y `useVideoConfig()`, calcula una propiedad con `interpolate()` o `spring()` y devuelve capas en `AbsoluteFill`. `Sequence` agrupa planos y asigna un inicio/duración local. Para imágenes y clips se usa `staticFile()` junto con `Img` o `Video`; el audio usa `Audio`.

Ejemplo equivalente al patrón de composición, simplificado:

```tsx
<Sequence from={1252} durationInFrames={42 * fps} layout="none">
  <TerraVidaScene3Architecture narrationSrc="vo-escena3.mp3" />
</Sequence>
```

`layout="none"` evita el `AbsoluteFill` automático de la secuencia; el componente de escena controla su propio layout. Los componentes dentro de la secuencia reciben frames relativos a su inicio, así que las interpolaciones internas empiezan en cero.

El `Audio` sin `from`, `trimBefore` o velocidad especial comienza en el frame local inicial de la escena. El recurso no se estira para llenar la secuencia: el audio puede terminar antes de la imagen.

## Props editables y valores por defecto

`TerraVidaScene5` acepta dimensiones del logo. `Root.tsx` establece `logoWidth=480` y `logoHeight=480`, que se propagan a escena 5. `TerraVida` también declara defaults locales 300; al renderizar por medio de la composición registrada prevalecen los `defaultProps` del Root. Revisar ambas capas al cambiar el valor predeterminado. No cambiar el asset del logo para ajustar escala.

Escena 3 acepta `narrationSrc?: string`; la prop evita acoplar la arquitectura al nombre del archivo. Actualmente `TerraVida.tsx` la pasa como `"vo-escena3.mp3"`.

## Dependencias entre archivos

```mermaid
flowchart TD
    Entry[src/index.ts] --> Root[src/Root.tsx]
    Root --> Timeline[src/TerraVida.tsx]
    Timeline --> Opening[src/TerraVidaOpening.tsx]
    Timeline --> S2[src/TerraVidaScene2.tsx]
    Timeline --> S3[src/TerraVidaScene3Architecture.tsx]
    Timeline --> S4[src/TerraVidaScene4.tsx]
    Timeline --> S5[src/TerraVidaScene5.tsx]
    Opening --> Globe[src/EarthGlobe.tsx]
    Opening --> Theme[src/theme.ts]
    S2 --> Css[src/TerraVidaScene2.css]
    Globe --> Textures[public/earth-daymap-8k.jpg + earth-clouds-8k.jpg]
    Opening --> Public1[public: fotos, NOAA, logo, voz 1]
    S2 --> Public2[public: clips, fotos, logo, voz 2]
    S3 --> Public3[public: capturas, logo, voz 3]
    S4 --> Public4[public: clips, capturas, foto CIAT, voz 4]
    S5 --> Public5[public: cosecha, foto CIAT, logo, voz 5]
    Config[remotion.config.ts] -. CLI/Rspack .-> Root
```

El diagrama refleja imports y recursos observados, no un diagrama de servicios en vivo. El inventario literal encontró 20 referencias `staticFile()` y ninguna faltante; escena 3 recibe su nombre de voz a través de una prop dinámica.

## Sistema temporal de Remotion

- **Frame:** unidad discreta de la composición. A 30 fps, un frame corresponde a `1/30 s`.
- **FPS:** frames por segundo; debe coincidir entre composición, montaje y codificación final.
- **`durationInFrames`:** longitud asignada a composición o secuencia.
- **`Sequence`:** desplaza el frame local de sus hijos. El `from` de una secuencia interna se suma al offset de sus ancestros.
- **`useCurrentFrame()`:** entrega frame relativo cuando el componente está anidado bajo una secuencia.
- **`interpolate()`:** mapea un rango de entrada a uno de salida; `extrapolateLeft/Right: "clamp"` evita que el valor se prolongue fuera del intervalo.
- **`spring()`:** calcula una curva temporal con fps y parámetros de masa, rigidez y amortiguación.
- **Easing:** transforma la evolución temporal para controlar la sensación de entrada/salida.

Cambiar los 802 frames de escena 2, por ejemplo, sin mover los inicios de escenas 3–5 dejaría frames sin cubrir o solaparían contenido. También puede cortar audio o hacer que las animaciones internas terminen antes. Después de cualquier ajuste de timeline, validar rangos semiabiertos, duración total, audio y límites de frame.

## Instalación, build y render

```powershell
npm ci
npm run dev
npx remotion compositions
npm run lint
npm run build
npx remotion render TerraVida out/TerraVida.mp4
```

`npm run build` empaqueta la composición; no equivale por sí mismo a exportar MP4. El render final requiere enumerar composición, preparar navegador y codificar. La salida completa a 1920 × 1080 agotó la memoria disponible en esta máquina durante el trabajo anterior. El MP4 final actual se ensambló desde segmentos a 960 × 540 con FFmpeg; no alterar la composición 1920 × 1080 basándose en esa limitación temporal.
