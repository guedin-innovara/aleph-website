# Aleph: plan para elevar la interfaz a partir de Melius y Pryzm

Fecha: 2026-11-30. Revisé ambos sitios en vivo a 1440 px, recorriendo todo el scroll, y medí sus estilos con el inspector. **Todavía no se ha tocado ningún código.**

## 1. Patrones de los referentes

| Aspecto | Melius (melius.com) | Pryzm (pryzm.design) |
|---|---|---|
| **Estructura y ritmo** | Contenedor de 1280–1352 px. Secciones claras y oscuras alternadas para marcar capítulos. Dos secciones quedan **fijadas** mientras haces scroll (`sticky; h-lvh`): una imagen fija a la izquierda y el contenido avanzando a la derecha. | Fondo negro continuo. Las secciones se presentan con un **encabezado de una sola fila**: etiqueta pequeña + título a la izquierda y CTA a la derecha. El FAQ va en 2 columnas, con el título a la izquierda y las preguntas a la derecha. |
| **Tipografía** | Una serif editorial (Reckless) a 56 px, peso 400, con interletraje −0.02em y alto de línea de 1.0. El cuerpo es una sans a 16/24. **El mismo esquema que Aleph** (Hedvig + Manrope). | Poppins 600 a 48 px con −0.02em. Etiquetas en monoespaciada de 11 px ("Pearl Grid, Iridescent · Halftone"). |
| **Espacio negativo** | Mucho aire alrededor de un titular centrado. Cada sección tiene una sola idea. | Hero dividido abajo: titular a la izquierda, texto y CTAs a la derecha, y la parte de arriba libre para la imagen. |
| **Tarjetas** | Radios de 16–24 px, borde fino, imagen dentro con un radio menor. Pestañas en cápsula para cambiar de caso de uso. | Tarjetas con la imagen primero y un pie de 2 líneas debajo. Radios de 14–18 px. |
| **Microinteracciones** | Scroll suavizado con Lenis. Secciones fijadas. Duraciones de 150–450 ms. FAQ en acordeón con "+" y líneas. | Aparición al hacer scroll (`opacity 0.7s` + `transform 0.5s`, ease-out). Hover de color en 150 ms. Banda final de CTA grande y centrada antes del footer. |

## 2. Filtro con la marca de Aleph

Aleph le habla a personas en crisis y a donantes. La marca es cálida y editorial, con fotos de personas reales, acuarela y serif. El criterio para cada patrón: **¿da más claridad o más calidez sin restar seriedad?**

**Se adoptan:**
1. **El tratamiento serif de Melius:** el display más grande, el interletraje más cerrado y el alto de línea más ajustado. Es el mismo sistema que ya tiene Aleph, solo que más afinado.
2. **El encabezado de sección de Pryzm** (título a la izquierda, acción a la derecha): da a cada bloque una salida clara.
3. **La banda final de CTA de Pryzm:** hoy la Home termina en noticias sin una última llamada a la acción.
4. **Un solo momento fijado al hacer scroll, como en Melius:** en Our Departments, para que la lista de 7 elementos se lea con calma.
5. **Tarjetas con la imagen primero y un pie claro (Pryzm), más radios coherentes (Melius).**
6. **Las curvas de aparición de Pryzm** (opacidad 0.7 s, desplazamiento 0.5 s): son muy parecidas a las actuales, pero más rápidas en las tarjetas.

**Se descartan:**
- **Los fondos oscuros continuos y la estética "tech" de Pryzm,** con etiquetas monoespaciadas y textura de grano: alejan el tono humano y cálido.
- **El collage de miniaturas flotando alrededor del hero de Melius:** distrae a alguien que llega buscando ayuda y compite con la foto.
- **El scroll suavizado con Lenis:** cambia el control del scroll, perjudica la accesibilidad y el rendimiento en móvil, y no aporta nada a una ONG.
- **El muro de logos de "Trusted by":** Aleph no tiene logos de prensa verificados, y no usamos logos inventados.
- **Las pestañas en cápsula para casos de uso:** las 3 tarjetas de "Where would you like to start?" ya son más claras.
- **El wordmark gigante en el footer:** no suma claridad y el logo de Aleph no tiene una versión pensada para ese uso.

## 3. Plan por sección (para aprobar)

### Hero (Home)
- **Composición dividida, inspirada en Pryzm:** el titular abajo a la izquierda, en 2 líneas; el texto y los dos CTAs en una columna a la derecha, alineados con la base del titular.
  - *Por qué:* hoy los tres elementos se apilan en una sola columna y tapan la cara del niño en pantallas medianas. Al dividirlos, la foto respira y el ojo va del mensaje a la acción.
  - En móvil no cambia nada: todo sigue apilado.
- **Titular:** de 72 a 88 px en escritorio, con interletraje −0.02em y alto de línea 1.0. *Por qué:* el estándar editorial de Melius da más presencia sin añadir elementos.
- **Se mantienen** la animación del hero al hacer scroll y el botón Donate fijo.

### Bloques de contenido
- **Encabezados de sección:** título a la izquierda y, si aplica, un enlace de acción a la derecha en la misma fila.
  - Our Departments → "All departments ›", Stories of light → "More stories ›" y In the News → "All news ›". Los enlaces aparecen solo si existen las páginas destino; si no, no se muestran.
  - En móvil el enlace pasa debajo del título.
- **Our Departments, sección fijada al hacer scroll:** la imagen queda fija a la izquierda mientras la lista avanza a la derecha.
  - Cada elemento de la lista gana una línea de descripción y el hover actual (la línea se desplaza y se pone turquesa).
  - Si Aleph entrega una foto por departamento, la imagen cambia con un fundido al pasar por cada elemento.
  - *Por qué:* 7 elementos en una lista larga se leen mejor con un ancla visual.
- **Tarjetas** (inicio, iniciativas, catálogo, historias):
  - Radios unificados: **24 px** para la tarjeta y **16 px** para la imagen interior. Hoy hay 16, 24 y 32 mezclados.
  - Borde de 1 px al 8 % en lugar de sombras distintas.
  - Hover: la imagen hace un zoom de 1.03 en 500 ms, la tarjeta no se mueve y el enlace avanza su chevron.
  - *Por qué:* con una sola regla, el conjunto se ve más cuidado.
- **Banda final de CTA en la Home, antes del footer:** fondo papel con la acuarela, la frase "No one alone. No one forgotten." en serif grande y centrada, y los botones **I Need Help** e **I want to Help**.
  - *Por qué:* cierra el recorrido con las dos acciones principales; hoy la página termina en una lista de noticias.
- **Ritmo:** el espacio entre secciones pasa a dos medidas fijas, **96 px** en móvil y **160 px** en escritorio. Dentro de cada sección: título → 48 px → contenido. La única banda oscura (Impact + Departments) se mantiene como el capítulo central, como hace Melius.

### Navegación
- **Escritorio:** los recorridos "I Need Help" e "I Want to Help" se ven **siempre**, también sobre el hero en blanco, y no solo cuando el header ya es sólido. *Por qué:* Melius mantiene la navegación principal a la vista, y la hamburguesa por sí sola esconde las dos rutas más importantes.
- **El menú desplegable gana un texto corto por destino,** como los menús de Melius: "I Need Help: Find support for your situation". *Por qué:* ayuda a elegir sin tener que abrir cada página.
- **Sin cambios:** el botón Donate fijo, el carrito y el comportamiento en móvil.

### Animaciones
- **Aparición al hacer scroll:** opacidad en 600 ms y desplazamiento de 12 px en 500 ms, con ease-out. El escalonado se limita a 3 elementos por grupo.
- **Our Departments fijada:** con `position: sticky` en CSS, sin librerías.
- **Hover de las tarjetas:** zoom de la imagen en 500 ms y chevron en 150 ms.
- **Cifras de impacto:** la cuenta ascendente se mantiene, sincronizada con la aparición de la banda.
- **Todo respeta `prefers-reduced-motion`.** No se añade scroll suavizado ni parallax.

### Responsive
- **El hero dividido** vuelve a apilarse por debajo de 900 px.
- **Departments fijada:** solo por encima de 1024 px. En tablet y móvil, la imagen pasa arriba como una franja de 16:9 y la lista debajo.
- **Banda final:** en móvil, los dos botones a todo el ancho, uno encima del otro, con una altura mínima de 52 px.
- **Enlaces de acción de sección:** debajo del título, alineados a la izquierda.
- **Verificación:** a 375, 768, 1024 y 1440 px, sin scroll horizontal y con capturas de cada sección.

## 4. Alcance y esfuerzo

- **Afecta a:** sobre todo la Home. Los encabezados, las tarjetas, la navegación y las animaciones son reglas compartidas, así que también se aplican a I Need Help e I Want to Help.
- **Esfuerzo estimado:** 1 día, más la verificación.
- **Depende de Aleph:** las fotos por departamento (opcionales) y las páginas destino de los enlaces de sección.
