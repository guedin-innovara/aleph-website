# I Want to Help: textos exactos de Figma (Website 2.0)

Fuente: sección `I Want to Help — Giving Hub` (892:9464) y frame `Directory_And_Cart_Split` (901:3185), leídos el 2026-11-30. Los textos están copiados **tal como aparecen en Figma**. Las erratas y los problemas van marcados con ⚠︎. Las capturas de referencia están en `figma-ref/sections/want-to-help/`.

## Partes compartidas (Sponsor y Volunteer)

- **Header:** logo · botón del carrito (`Btn_cart`, contador "0") · "I Want to Help" + hamburguesa
- **Breadcrumb:** Home / I Want to Help. ⚠︎ No tiene el chevron "‹" que sí aparece en I Need Help.
- **Título del hero:** Your kindness can change someone's story.
- **Texto del hero:** There are many ways to make a difference. Find the opportunity to give, volunteer, or support a cause that matters to you.
- **Botón:** **Donate now ›** (primario)
- **Imagen del hero:** `hero-photo.jpg` (caja de donaciones). Es la misma foto que la tarjeta "I want to Help" de la Home. El frame mide 1440×566 y usa modo CROP: muestra el 33 % del alto de la foto a partir del 32 %. Equivale aproximadamente a `object-fit: cover; object-position: center 48%`.
  - Encima lleva un degradado lineal **blanco del 100 % al 0 %**, desde la izquierda, para que el texto se lea.
  - La acuarela del borde **ya viene dentro de la foto**.
- **Banda azul de exploración** (`Explorer introduction`, 1440×132, color sólido **#375B83**, sin textura):
  - A la izquierda, el título de la página actual en grande (Hedvig Letters Serif), con una línea vertical blanca delante.
  - A la derecha, las otras 3 secciones como enlaces (componente `Categories`), separadas por líneas verticales.
  - En reposo: borde blanco, sin relleno. En hover: relleno **#2E4F75**, sin animación.
  - En **Sponsor**: título "Sponsor a specific Need"; enlaces: Volunteer Opportunities · Corporate & Foundation Partnerships · Sponsor in Calendar.
  - En **Volunteer**: título "Volunteer Opportunities"; enlaces: Sponsor a specific Need · Corporate & Foundation Partnerships · Sponsor in Calendar.
- **Banda "Make a Donation"** (componente `Direct donation route`; caja azul #375B83 con radio grande):
  - Etiqueta: GIVE IN YOUR OWN WAY
  - Título: **Make a Donation**
  - Texto: Direct and maningfull way to support Aleph’s work around the world. ⚠︎ "maningfull" → "meaningful"
  - Botón: **Donate now ›** (botón blanco)
  - Acordeón de 4 elementos. En las páginas aparecen **los 4 cerrados**. El componente tiene una variante para cada elemento abierto:
    1. **Sponsor a specific Need**: Support meaningful needs through targeted contributions to Aleph's programs.
    2. **Volunteer Opportunities**: Make a difference by sharing your time, skills, and compassion.
    3. **Corporate & Foundation Partnerships**: Partner with Aleph to create meaningful and lasting impact.
    4. **Sponsor in Calendar**: Honor a special date or promote your business through sponsorship.
- **Footer:** el mismo de la Home.

## Sponsor a specific Need (`852:3763`, 1440×2834)

**Filtros de categoría** (componente `Selected category`, el mismo de I Need Help), en este orden:
1. **All Needs** ← activo (variante Default, cápsula con fondo)
2. Religious
3. Family & Reentry
4. Education
5. General Support

⚠︎ En Figma ninguna tarjeta tiene asignada una categoría. Esta es la asignación que propongo; hay que confirmarla con Aleph:

| Tarjeta | slug | Descripción (tal cual) | Precio | Botón | Categoría propuesta |
|---|---|---|---|---|---|
| **Tefillin** | `tefillin` | Help provide tefillin to these who need them. ⚠︎ "these" → "those" | $36 | Add to Giving | Religious |
| **Camp** | `camp` | Support life changing camp experience ⚠︎ falta el punto final y el guion en "life-changing" | $36 | Add to Giving | Education |
| **Family Aid** | `family-aid` | Provide essential support for families. | $36 | Add to Giving | Family & Reentry |
| **Education** | `education` | Support religious and educational programs. | $36 | Add to Giving | Education |
| **Reentry Support** | `reentry-support` | Help individuals rebuild their lives. | $36 | Add to Giving | Family & Reentry |
| **Other Ways to Give** | `other-ways` | Support Aleph’s broader mission. | $36 | Add to Giving | General Support |

⚠︎ Todas valen $36 (relleno; en el carrito el precio por unidad aparece como $180). Hay que pedir los precios reales.

**Tarjeta del catálogo** (`Catalog_Card`): fondo blanco, radio 24 y borde de 1 px **#0D2148** (con transparencia baja, se ve gris claro).
- Imagen (373×258 o 373×140), título, descripción, precio y botón "Add to Giving" a lo ancho, con borde y forma de cápsula.
- ⚠︎ Las tarjetas tienen alturas distintas porque las imágenes son de tamaños distintos. En código conviene usar una proporción fija.
- ⚠︎ El botón "Add to Giving" **no tiene interacción** en Figma, ni estado "añadido". Propuesta: al pulsarlo pasa a "Added ✓" con cantidad, el contador del carrito sube y se abre el panel lateral.

## Volunteer Opportunities (`905:4390`, 1440×2492)

- Título: **Ways to get involved**
- Intro, a la derecha: Discover volunteer opportunities that bring encouragement, connection, and practical support to those we serve.
- Collage de 2 fotos (`volunteer-1.jpg` 522×790, `volunteer-2.jpg` 522×494, ya recortadas al doble de tamaño). ⚠︎ **Son las mismas fotos de "Loved One in Prison"** (relleno).
- Acordeón (el mismo componente `Cards` de I Need Help; el elemento 1 abierto):
  1. **Pen Pal Program** (icono de globo de chat). Offer encouragement and friendship through meaningful correspondence.
  2. **Visitation Support** (icono de personas). ⚠︎ sin texto
  3. **Other Opportunities** (icono de caja). ⚠︎ sin texto
- Botón: **Request support** ⚠︎ en una página de voluntariado debería decir algo como "Get involved"

### Formulario de voluntariado (`910:4874`, variante de 1024 px de alto: el mismo cajón lateral derecho que en I Need Help)
- Título: **Let's Make a Difference Together.**
- Texto: Tell us a little about yourself and how you'd like to get involved.
- Campos:
  - **I'm Interested In*** → menú desplegable con "Select an option". ⚠︎ Las opciones no están definidas; propongo Pen Pal Program, Visitation Support y Other Opportunities.
  - First Name* · Last Name*
  - Email* (you@example.com) · Phone* ((123) 356 -7689)
  - Tell us more about your situation (optional) → "Share any relevant details..." ⚠︎ en voluntariado sería mejor "Tell us about yourself (optional)"
  - Preferred way to contact you* → (•) Phone · ( ) Email
  - Botón: **Submit request →** (coral)
  - 🔒 Your information is handled with care and confidentiality.

## Carrito: `Directory_And_Cart_Split` (901:3185, 1280×808)

A la izquierda, el catálogo en 3 columnas (840 px de ancho); a la derecha, una columna de 400 px con dos tarjetas.

**Panel "Your Gift"** (`Your_Giving_Cart`, 400×520, **fondo transparente**, borde 1 px #D2D5DC, radio 24):
- ⚠︎ **Corrección respecto a la auditoría:** el panel no es oscuro. Se veía oscuro por el fondo del lienzo de Figma. En la página va sobre blanco, así que los textos oscuros sí se leen.
- Título: **Your Gift** (Manjari Regular 36, #2A2B2E)
- **Cada producto** (tarjeta gris claro): miniatura (108 px), nombre (Manjari Bold 20), precio (Manjari Regular 24) y control de cantidad **− [1] +** a la derecha (dos botones cuadrados blancos con el número en medio).
  - Ejemplos en Figma: Tefillin · $180 · 1 / Camp · $180 · 1
- Separador, después **Total Gift** (Bold 20) y **$136.00** alineado a la derecha (Regular 24, #375B83). ⚠︎ El total no cuadra: 180 + 180 = 360, y además el precio de catálogo es $36.
- Botón: **Continue to Checkout**, a lo ancho, fondo coral **#FF7374**, texto blanco Manjari Bold 16.

**Tarjeta de campaña** (400×248, fondo **#EEF7FF**, radio 24):
- Icono de regalo en un cuadro azul claro
- Título: **Looking for a especific campaign?** ⚠︎ "especific" → "specific" (Manjari Bold 26, #2D3D5E)
- Texto: Support our current seasonal drive and make an immediate impact.
- Enlace: **View Current Campaign ›** (Bold 20, #0D2148)

⚠︎ **Tipografía:** el carrito está hecho en **Manjari** (los estilos de texto de Figma) y el resto del sitio en Manrope. Siguiendo la decisión que ya se tomó (Hedvig Letters Serif + Manrope), aquí hay que usar Manrope.

### Estados
- **Botón del carrito (`Btn_cart`):**
  - Default: cápsula #F5F5F5, icono del carrito y contador **0** en un círculo gris.
  - Variant2 (con productos): contador **3** en un **círculo rojo/coral** con número blanco.
  - Variant3 (hover): fondo **#EAEAEA**. El cambio a hover es instantáneo; en código, una transición de 150 ms.
- **Carrito vacío:** no está diseñado. Propuesta: el panel muestra "Your gift is empty" y un enlace a las categorías, con el botón de checkout desactivado.
- **Añadido al carrito:** no está diseñado (ver la propuesta en la tarjeta del catálogo).
- **Cómo se abre el carrito:** en Figma no hay ninguna interacción en el botón del carrito. El split muestra el panel fijo a la derecha del catálogo. Propuesta: en escritorio, panel fijo en la página Sponsor; en móvil, un cajón lateral.

### A dónde lleva el checkout (según la especificación)
La sección "Donate & Giving Hub" de la especificación dice:
- *"Open item: no payment integration in this build — design the cart/checkout UI, wired to a placeholder. The gateway connects separately."*
- *"Seasonal drives surface via pop-up, not a takeover of this page."* El enlace "View Current Campaign" debe abrir un pop-up o la plantilla de campaña (`/i-want-to-help/campaign/<slug>`), según la especificación de Campaign Landing.

Por lo tanto, **Continue to Checkout** debe llevar a una URL de prueba configurable (por ejemplo `/checkout`, una página de "Checkout coming soon") o a un endpoint por definir. No se integra ninguna pasarela de pago.

## Imágenes (`public/img/want-to-help/`)

| Archivo | Origen | Notas |
|---|---|---|
| `hero-photo.jpg` | 1122×1402 original | Recortar con cover; la acuarela ya viene en la foto |
| `tefillin.png` | 800w, **con transparencia** | Se deja en PNG para no perder la transparencia |
| `camp.jpg` | 800w | |
| `family-aid.jpg` | 800w | |
| `education.jpg` | 800w | |
| `reentry-support.png` | **265×153, con transparencia** | ⚠︎ **Resolución muy baja** en Figma; hay que pedir el original |
| `other-ways.jpg` | 800w | Es la captura de pantalla de una menorá ("Captura de pantalla 2026-09-11…") ⚠︎ conviene pedir el original |
| `volunteer-1.jpg`, `volunteer-2.jpg` | recortes de 522×790 y 522×494 | Las mismas fotos de Loved One |

Las miniaturas del carrito usan las mismas imágenes del catálogo.

## Nota sobre `need-help/hero-wash.png`

En Figma **no existe una capa de textura separada**. El hero de I Need Help (y el de I Want to Help) es un frame cuyo relleno es la foto, con la acuarela ya incluida, más un degradado blanco. El archivo `hero-wash.png` era una miniatura compuesta y conviene **borrarlo**. Para el efecto alcanza con `hero-photo.jpg` y el degradado CSS `linear-gradient(to right, #fff 0%, rgba(255,255,255,0) …)`, ajustado con la captura.
