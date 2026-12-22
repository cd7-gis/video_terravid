# Fundamentos científicos y audiovisuales

## Alcance

La teoría cognitiva del aprendizaje multimedia (CTML) ofrece hipótesis y principios de diseño para materiales que combinan palabras e imágenes. No demuestra por sí sola que TerraVida enseñe mejor, cambie una decisión agrícola o mejore resultados. No se halló un estudio de usuarios, grupo de control, pre/postest ni evaluación de aprendizaje para este video.

Los principios siguientes sirven como lentes para analizar decisiones comprobables. La correspondencia entre un principio y un montaje es una interpretación de diseño; no es una prueba de eficacia.

## 1. Canales de procesamiento y capacidad limitada

**Concepto.** CTML propone que las personas procesan representaciones verbales y pictóricas mediante canales parcialmente diferenciados, con capacidad de procesamiento limitada, y que aprender requiere seleccionar, organizar e integrar información relevante. No es una afirmación de que existan dos canales completamente aislados ni de que el cerebro tenga una carga constante. La teoría se desarrolla en Mayer y Moreno (2003) y en el libro de Mayer.

**Aplicación observada.** La secuencia de TerraVida alterna imágenes del cafetal/familias con frases narradas y presenta después la interfaz y una jerarquía de evidencia, explicación y observación. En escenas 2 y 3 aparecen bloques de texto legibles en lugar de superponer todas las etiquetas a la vez: véanse [Escena 2](../src/TerraVidaScene2.tsx) y [Escena 3](../src/TerraVidaScene3Architecture.tsx).

**Límite.** No se midió cuánta información puede procesar la audiencia, ni si cada plano reduce carga. Una locución más texto completo en pantalla puede redundar o competir; no se hizo una evaluación perceptual con distintos públicos.

**Mejora futura.** Probar cortes con usuarios, registrar comprensión de ideas principales y observar si captions completos ayudan o distraen, incluyendo reproducción en pantalla pequeña.

## 2. Coherencia: evitar detalles que compiten con la idea

**Concepto.** La investigación sobre detalles irrelevantes y carga cognitiva plantea que elementos no necesarios para la explicación pueden desviar recursos atencionales en ciertas tareas de aprendizaje (Mayer, Heiser y Lonn, 2001). No implica que todo adorno sea perjudicial en todo género; interés estético y explicación tienen objetivos diferentes.

**Aplicación observada.** La dirección artística prohíbe cifras agrícolas inventadas, diagnósticos y HUD futuristas. En escena 3 se declara que la prioridad es experimental, que la evidencia recibida por la IA es estructurada y que los datos faltantes no se reemplazan por valores inventados. La escena usa capturas del producto y textos sobre límites, no decoraciones numéricas sin fuente.

**Límite.** Que una etiqueta diga “dato faltante” no garantiza que todas las personas entiendan el proceso técnico. No se ha medido si los elementos actuales son irrelevantes o excesivos para una audiencia real.

**Mejora futura.** Realizar una revisión de cada rótulo preguntando qué afirmación respalda y qué fuente la verifica; eliminar los que no ayuden a identificar el territorio, la evidencia o la cautela.

## 3. Contigüidad semántica y sincronización

**Concepto.** Los estudios de Mayer y Anderson (1991) y Mayer y Moreno (2002) analizan cómo combinar narración e imagen animada puede ayudar a formar conexiones entre palabras y representaciones cuando la información correspondiente se presenta de manera coordinada. Esto no equivale a que cualquier narración sobre cualquier imagen mejore comprensión.

**Aplicación observada.** Cada voz comienza al inicio de su secuencia de escena; los offsets globales son 0, 450, 1252, 2512 y 3202 frames. Las escenas asocian familias/cafetal con contexto, y capturas reales de la plataforma con la demostración. La medición de offsets y duración está en [Ingeniería de audio](audio-engineering.md).

**Límite.** No se documentaron marcas de tiempo palabra-a-palabra. Algunas voces terminan antes de que termine la secuencia visual; existe cola de imagen y no debe confundirse con desincronización. El plan de escena no aporta datos empíricos de comprensión.

**Mejora futura.** Crear un cue sheet frase/plano; verificar que cada sustantivo referido por la voz se vea en el mismo intervalo, y probar cortes con personas que no conozcan TerraVida.

## 4. Segmentación y control de ritmo

**Concepto.** El principio de segmentación propone dividir material complejo en unidades manejables y, en ciertas condiciones, permitir que el aprendiz procese a su ritmo. Mayer y Chandler (2001) investigan interacción simple y comprensión de mensajes multimedia. La evidencia es específica a las tareas y participantes estudiados; no establece una duración universal ideal para escenas.

**Aplicación observada.** El timeline separa la historia en cinco unidades: contexto humano, producto, interpretación, retorno al campo y cierre. Escena 3 añade seis bloques internos (4, 6, 6, 5, 9 y 12 segundos) para pasar del territorio a evidencia, explicación, validación y decisión.

**Límite.** La pieza exportada es lineal; no hay controles interactivos ni pausas elegidas por el espectador. Los cortes de escena no prueban que el ritmo sea apropiado para todas las audiencias.

**Mejora futura.** Probar una versión con pausas, capítulos o control de reproducción; medir comprensión y abandono en vez de asumir que una secuencia corta siempre funciona mejor.

## 5. Modalidad, señalización y personalización

**Concepto.** Los principios de modalidad y señalización de CTML describen resultados experimentales condicionales sobre narración, texto e indicios visuales. La personalización alude a formulaciones conversacionales frente a formulaciones excesivamente formales en contextos estudiados. No son instrucciones absolutas para omitir subtítulos, y no deben imponerse por encima de accesibilidad.

**Aplicación observada.** La pieza usa una voz en off y palabras clave cortas; títulos como “Python calcula. La IA explica.” señalan el cambio de etapa. No se encontró una pista de subtítulos completos.

**Límite.** El video conserva frases gráficas en inglés y no tiene subtítulos sincronizados; por tanto, un diseño que reduzca texto en pantalla puede aumentar barreras de acceso. El balance entre narración y texto no se ha probado.

**Mejora futura.** Mantener la voz original y proporcionar subtítulos revisados en inglés/español, sincronizados y seleccionables, con contraste, tamaño y ubicación verificados.

## 6. Narración, movimiento y densidad informativa

**Concepto.** La animación cambia continuamente y puede exigir seguimiento temporal; combinarla con narración simultánea puede crear asociaciones, pero también sobrecargar si hay demasiadas acciones. Mayer y Moreno (2002) revisan condiciones en las que la narración acompaña animaciones. Brame (2016) traduce evidencia y recomendaciones a videos educativos, no a una garantía de transferencia para cualquier video institucional.

**Aplicación observada.** El código calcula la escala, opacidad y traslación por frame mediante `interpolate`/`spring`. Se usan aproximaciones sutiles sobre material fotográfico y tarjetas de interfaz, y las secuencias tienen duraciones explícitas.

**Límite.** Las animaciones no se compararon con versiones estáticas. No hay medición de velocidad de lectura, atención visual ni recuerdo.

**Mejora futura.** Renderizar un corte de prueba por bloques, revisar lectura en 960×540 y en pantalla móvil y reducir movimiento si oculta información de la interfaz.

## 7. Estructura narrativa y convenciones profesionales

**Concepto.** Presentar contexto, dificultad, herramienta, interpretación y acción es una estrategia narrativa/editorial. Jerarquía, ritmo, continuidad de paleta y movimiento suave son convenciones de dirección de arte, no leyes científicas universales.

**Aplicación observada.** El film abre con el territorio y las familias, pasa al producto y cierra con una invitación a observar con información. La paleta forestal, cian y azul profundo se repite en los componentes.

**Límite.** No hay ensayo que compare esta estructura con otra. Las imágenes de stock no documentan el piloto de Naranjal y el código/rotulado mantiene esa distinción.

**Mejora futura.** Evaluar si la audiencia distingue observación satelital regional, información territorial disponible y verificación del cultivo; no inferir resultados agronómicos a partir de una metáfora visual.

## Matriz de decisión y evidencia

| Decisión audiovisual verificable | Principio relacionado | Evidencia del proyecto | Interpretación prudente | Limitación |
|---|---|---|---|---|
| Una historia de familias y terreno antecede al producto | Coherencia narrativa; contexto | `TerraVidaScene2.tsx`, secuencias 2A–2C | Prepara el problema antes de la herramienta | No se midió comprensión ni empatía |
| Rótulos cortos acompañan la voz | Señalización/modalidad | Textos de escena 2 y 3 en TSX | Destacan ideas seleccionadas | Sin subtítulos completos y evaluación de lectura |
| Escena 3 se segmenta en seis bloques | Segmentación | Sequences en `TerraVidaScene3Architecture.tsx` | Divide la demostración en etapas | Video lineal; duración no validada con audiencia |
| La interfaz se muestra junto a explicación y límites | Contigüidad/coherencia | Capturas y texto en `TerraVidaScene3Architecture.tsx` | Vincula explicación con evidencia visible | Capturas no son consulta en vivo |
| Animación de cámara digital moderada | Atención/movimiento | `interpolate` en escenas | Da continuidad y enfatiza un plano | No se comparó con versión estática |
| La voz termina antes de algunos cierres visuales | Pausa narrativa | Duraciones medidas en [ingeniería de audio](audio-engineering.md) | Deja espacio para cierre visual | No hay análisis del ritmo percibido |

## Conclusión

Las referencias justifican analizar coherencia, contigüidad, segmentación y densidad, pero no certifican los resultados del video. La única conclusión empírica sobre el artefacto actual es que la composición y los medios tienen las propiedades técnicas verificadas en las tablas de este repositorio. La eficacia comunicativa debe evaluarse con audiencia y tareas definidas.
