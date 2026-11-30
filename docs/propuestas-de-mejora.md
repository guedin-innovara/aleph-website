# Aleph Institute: propuestas de mejora (UX, responsive y rendimiento)

Fecha: 2026-11-30. Se basan en la réplica fiel de Website 2.0 que ya está construida (Home, I Need Help e I Want to Help). Cada punto dice **qué pasa hoy**, **qué propongo** y **cuánto esfuerzo lleva** (S = horas, M = un día, L = varios días). Las cifras de contraste y peso se midieron sobre el código actual.

## Prioridad 1: accesibilidad y usuarios en crisis

### 1. El botón coral con texto blanco no cumple el contraste mínimo
- **Hoy:** "Submit request" y "Continue to Checkout" son blancos sobre #FF7374, con un contraste de **2.64:1**. La norma WCAG AA pide 4.5:1, así que esos botones son difíciles de leer para personas con baja visión.
- **Propuesta:** texto navy #0D2148 sobre el mismo coral, que da **5.99:1**. Es lo que ya usa el botón Donate del header. La otra opción es oscurecer el coral a ~#C93C3F manteniendo el texto blanco.
- **Esfuerzo:** S

### 2. Algunos textos son demasiado pequeños o les falta contraste
- **Hoy:**
  - Las etiquetas de las cifras de impacto miden 10 px y los subtítulos de sección y las descripciones de las tarjetas, 12 px.
  - El gris terciario #73757A sobre el fondo papel da **4.42:1**, por debajo del 4.5:1 que pide AA.
- **Propuesta:**
  - Subir el tamaño mínimo a 13–14 px.
  - Usar el gris #67696C (5.28:1) en lugar del terciario para el texto pequeño.
- **Esfuerzo:** S

### 3. En el móvil de I Need Help, la persona en crisis no ve las opciones sin hacer scroll
- **Hoy:** a 375 px, el hero ocupa toda la primera pantalla y las pestañas de situación empiezan debajo.
- **Propuesta:**
  - En móvil, un hero compacto (título + 1 línea) con las pestañas visibles sin hacer scroll.
  - Un acceso directo "¿No sabes por dónde empezar? → Contáctanos" arriba, en lugar de solo al final de la página.
- **Esfuerzo:** S

### 4. `/i-need-help/` abre directamente en "Just arrested"
- **Hoy:** como en Figma no hay hub, quien llega por otra situación ve primero un contenido que no es el suyo.
- **Propuesta:** mantener el diseño, pero sin ninguna pestaña preseleccionada en la URL base. Mostrar las 6 situaciones como tarjetas grandes de elección (la misma información, sin elegir por el usuario). Las URLs de cada situación no cambian.
- **Esfuerzo:** M

### 5. El formulario pide teléfono **y** email como obligatorios
- **Hoy:** a quien quiere que lo llamen se le pide también el email, y al revés. Cada campo obligatorio de más hace que más gente abandone el formulario.
- **Propuesta:** que solo sea obligatorio el canal elegido en "Preferred way to contact you", y mover esa pregunta arriba del todo. Además, añadir un campo trampa invisible (honeypot) contra el spam antes de conectar el endpoint.
- **Esfuerzo:** S

## Prioridad 2: elementos que hoy no hacen nada

| Elemento | Qué pasa hoy | Propuesta | Esfuerzo |
|---|---|---|---|
| Botones ▶ de Stories of light | Parecen un video, pero no reproducen nada. | Un modal con el video (YouTube o Vimeo cargado al hacer clic) o quitar el icono hasta que haya videos. | S–M |
| Noticias de "In the News" | Los 6 enlaces apuntan a `#`. | Enlazar a las notas reales u ocultar "View more" hasta tenerlas. | S |
| "View Current Campaign" | Lleva a `/i-want-to-help/campaign/`, que no existe. | Según la especificación, un pop-up de campaña de temporada que se puede activar o desactivar desde el contenido. | M |
| Favicon e imagen al compartir | No hay favicon ni imagen Open Graph. Al compartir un enlace en WhatsApp o redes no aparece imagen. | Un favicon hecho a partir del logo y una imagen OG por sección. | S |
| Textos pendientes | 13 textos de acordeón y del Support explorer muestran "pending confirmation from Aleph". | Pedírselos a Aleph. Mientras tanto, ocultar esos elementos en lugar de mostrar el aviso. | S |

## Prioridad 3: donaciones (conversión)

### 6. Monto libre y donación mensual en el carrito
- **Hoy:** solo se pueden sumar productos de $36.
- **Propuesta:**
  - Una línea "Add a custom amount" en "Your Gift".
  - Un selector "One-time / Monthly". La donación recurrente suele ser la palanca de ingresos más fuerte de una ONG, y cuesta poco añadirla al diseño actual.
- **Esfuerzo:** M (el front); el cobro depende de la pasarela.

### 7. El carrito no deja claro qué se compra
- **Propuesta:**
  - Escribir el precio unitario debajo del total de la línea ("$36 each").
  - Al bajar la cantidad a 0, mostrar "Removed. **Undo**" durante 5 s en lugar de borrar la línea sin aviso.
- **Esfuerzo:** S

### 8. Menos clics hasta Donate en escritorio
- **Hoy:** después del hero, el único acceso a I Need Help e I Want to Help es la hamburguesa (el Donate fijo ya está).
- **Propuesta:** en escritorio (≥1100 px), mostrar los 2 recorridos como enlaces en el header cuando ya es sólido, tal como pide la especificación del sitemap. En móvil todo queda como está.
- **Esfuerzo:** S

## Prioridad 4: rendimiento

Peso actual de las imágenes: **5.3 MB**. Todas son JPEG o PNG, en un solo tamaño y sin `srcset`. El CSS y el JS ya pesan poco (49 KB de CSS y 12 KB de JS sin comprimir).

| Qué | Hoy | Propuesta | Ahorro estimado | Esfuerzo |
|---|---|---|---|---|
| Formato de las imágenes | JPEG o PNG | AVIF/WebP con `<picture>` generados al compilar (por ejemplo, `vite-imagetools`) | 50–70 % del peso | M |
| Tamaños responsive | Un hero de 1672 px también en el teléfono | `srcset` en 480 / 960 / 1600 | ~200 KB menos en el primer render del móvil (mejora el LCP) | (incluido arriba) |
| `tefillin.png` | 556 KB (PNG con transparencia) | WebP con alfa | ~90 % | S |
| `wash.jpg` | 380 KB, mostrado al 16 % de opacidad | Versión de 800 px y baja calidad | ~85 % | S |
| Tipografías | Google Fonts externo; el texto se ve primero con la fuente del sistema y luego cambia | Alojar las fuentes en el sitio, precargar Hedvig y ajustar la fuente de respaldo (`size-adjust`) | Elimina el salto del texto (CLS) y una conexión externa | S |
| Hero de la Home | Animación en JS en cada scroll (`clip-path` + `transform`) | CSS scroll-driven animations (`animation-timeline: view()`), con el JS actual como respaldo para Safari | La animación sale del hilo principal y es más fluida en Android de gama media | M |
| `backdrop-filter` del header | Desenfoque constante al hacer scroll | Quitarlo en `(max-width: 720px)` y usar un fondo sólido al 96 % | Menos tirones en móviles de gama baja | S |

## Prioridad 5: pulido de animación

- **Pestañas de I Need Help en móvil:**
  - Añadir un degradado en el borde derecho para que se vea que hay más pestañas.
  - Al cambiar de situación, llevar el scroll al título (hoy la posición no se mueve). S
- **Apariciones al hacer scroll:** hoy aparece cada bloque con 70 ms de escalonado. En las secciones con muchas tarjetas se puede limitar a los primeros 3 elementos para que la página no se sienta lenta. S
- **Hero de la Home en móvil:** el efecto añade un 30 % de pantalla de scroll antes del primer contenido. Se puede reducir a ~115svh en móvil. S
- **Cajones:** en móvil, cerrar con un gesto de deslizar hacia abajo o hacia la derecha, con física de muelle. M

## Estado

- **Hecho (2026-11-30):**
  - Los puntos 1, 2, 3 y 5.
  - El favicon y la imagen OG de cada sección. Para producción hay que compilar con `SITE_URL` para que `og:image` sea una URL absoluta.
  - El formato y el tamaño de las imágenes: AVIF/WebP en 480, 960 y 1600 px con `<picture>`, `srcset` y una precarga del hero adaptada al tamaño de pantalla.
    - Home en móvil: unos **319 KB** de imágenes, frente a 2.3 MB de originales.
    - `tefillin.png` pasa de 556 KB a 20–32 KB.
    - `wash.jpg` pasa de 380 KB a 28 KB.
  - Las fuentes se sirven desde el propio sitio (Manrope y Hedvig variables, sin peticiones a Google), con fuentes de respaldo de métricas ajustadas para que el texto no salte al cargar.
  - El hero de la Home se anima con CSS ligado al scroll (`animation-timeline`), con el JS anterior como respaldo. En móvil, el recorrido extra baja del 30 % al 15 % de la pantalla.
  - El header ya no usa `backdrop-filter` en móvil.
  - **Elementos que no hacían nada:**
    - Quité los botones ▶ de Stories of light hasta que haya videos.
    - Los titulares de las noticias ya no son enlaces y quité "View more" hasta que existan las URLs.
    - La tarjeta de campaña solo aparece cuando hay una campaña activa (`campaign.active`).
    - Todos los botones Donate llevan a `DONATE_URL`; si no está definida, al catálogo de I Want to Help.
  - **Pestañas y filtros:** en móvil se difumina el borde que tiene más contenido, y al cambiar de situación las pestañas vuelven a quedar visibles.
  - **Header de escritorio:** al bajar muestra "I Need Help" e "I Want to Help".
  - **Carrito:** muestra el precio por unidad ("$36.00 each") y, al quitar una línea, ofrece "Undo" durante 5 s.

## Lo que propongo hacer primero

1. Los puntos 1, 2, 3 y 5 (accesibilidad y formulario), más el favicon y la imagen OG: medio día de trabajo con impacto directo en las personas que más lo necesitan.
2. El rendimiento de las imágenes (formatos, `srcset`, tefillin y wash): un día; reduce el peso del sitio a menos de la mitad.
3. Las decisiones que dependen de Aleph: el monto libre y la donación mensual, el hub neutral de I Need Help y los textos y precios pendientes.
