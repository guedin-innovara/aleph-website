# I Need Help: textos exactos de Figma (Website 2.0)

Fuente: sección `I need Help` (873:5651) del archivo de Figma, leída el 2026-11-30. Los textos están copiados **tal como aparecen en Figma**. Las erratas y los problemas van marcados con ⚠︎. Las capturas de referencia están en `figma-ref/sections/need-help/`.

## Estructura (cómo está armado el diseño)

- **No existe una página "hub" aparte.** El frame `I Need Help — Unified Support` es la página de la situación **Just arrested** con la pestaña 1 activa. Las 6 páginas comparten el mismo hero, el mismo título "Find your support" y la misma fila de pestañas. Solo cambia el bloque de la situación que va debajo.
- **Las variantes de 1024 px de alto NO son versiones cortas de la página.** Muestran el **cajón "Request support"**:
  - Es un panel blanco de 600×1024 que entra desde la derecha (x = 840), con radio grande en las esquinas de la izquierda.
  - Detrás lleva un fondo de **#131313 al 50 %** que cubre toda la página.
  - Se abre con el botón "Request support" de cada situación.
  - Hay 2 versiones del formulario (ver más abajo).
- Slugs que propongo: `just-arrested`, `loved-one`, `family-support`, `reentry`, `religious-advocacy`, `international`.

## Partes compartidas por las 6 páginas

- **Header:** logo · carrito (contador "0") · "I Need Help" + hamburguesa
- **Breadcrumb:** ‹ Home / I Need Help
- **Título del hero:** We're here to help you find a way forward.
- **Texto del hero** (dentro de una caja con degradado blanco del 40 % al 10 %): Every situation is different. Find the guidance and support that fits your needs.
- **Sección:** Find your support · a la derecha: Choose the situation that fits your needs.
- **Pestañas, en orden:**
  1. Just arrested
  2. Loved One in Prison
  3. Family Support
  4. Reentry & Reintegration
  5. Religious & Humanitarian Advocacy
  6. International & Foreign Prisons

  La pestaña activa es la variante `Default` del componente `Selected category` (cápsula con fondo); las inactivas son `Variant2`. Al pasar el mouse cambian a `Variant3` sin animación.
- **Banda "Not sure where to begin?":**
  - Título: Not sure / where to begin?
  - Texto: We can help you find the right direction. Contact options pending verification and approval.
  - Botón: **Contact us**
- **Footer:** el mismo de la Home (ver `home-copy.md`).

## Situaciones

En todas, el acordeón muestra el **primer elemento abierto** (`Card_3` = Variant2) y los otros dos cerrados.

### 1. Just arrested · `just-arrested`. Pestaña activa: 1
- Título: **Just Arrested / Pre-Trial**
- Intro: If you or someone you love is facing arrest or pre-trial proceedings, explore how Aleph may be able to provide guidance and support.
- Acordeón:
  1. **Guidance & initial support** (icono de globo de chat). Help understanding available resources and navigating the legal process.
  2. **Connection to a chaplain** (icono de personas). Connect with a chaplain for spiritual guidance and emotional support.
  3. **Access to meaningful resources** (icono de libro). Find helpful resources and practical support for your situation.
- Botón: **Request support**
- Fotos: `just-arrested-1.jpg` (pasillo de prisión, 261×395) y `just-arrested-2.jpg` (hombre leyendo, 261×247, más abajo)

### 2. Loved One in Prison · `loved-one`. Pestaña activa: 2
- Título: **Loved One / in Prison**
- Intro: Having a loved one in prison can be challenging. Explore how Aleph may help you stay connected and find meaningful support during this time.
- Acordeón:
  1. **Family Connection**. Find guidance and resources to help maintain meaningful connections with your loved one.
  2. **Jewish & Educational Resources**. ⚠︎ sin texto en Figma
  3. **Visitation Support**. ⚠︎ sin texto en Figma
- Botón: **Request support**
- Fotos: `loved-one-1.jpg` (manos unidas) y `loved-one-2.jpg` (persona leyendo)

### 3. Family Support · `family-support`. Pestaña activa: 3. Tiene un diseño distinto a las demás.
- Título: **Family Support**
- Intro: When a loved one is facing difficult circumstances, the whole family can feel the impact. Explore how Aleph may provide guidance, care, and support during challenging times.
- **Tres pasos numerados en diagonal (escalera):**
  - **01 Tell Us**: Share what your family is facing.
  - **02 We listen**: We learn about your situation.
  - **03 Find support**: We help identify the right resources.
- Subtítulo: **How Aleph Can Help**
- **Support explorer.** A la izquierda, una lista de pestañas verticales: *Aleph Angels Program*, *Family Guidance* y *Advocacy & Support*. A la derecha, una imagen ancha con título, texto y botón. Las 3 variantes del componente:
  - **Aleph Angels Program:** Explore compassionate support and assistance for families facing difficult circumstances. Botón: **Request Support**. Imagen: `family-explorer-angels.jpg` (972×286).
  - **Family Guidance:** Explore the Aleph Angels program and advocacy and guidance for families. Etiquetas: *Aleph Angels* · *Advocacy & guidance*. Botón: **Request Support**. Imagen: `family-explorer-guidance.jpg` (972×220).
  - **Advocacy & Support:** el mismo texto y las mismas etiquetas que Family Guidance. ⚠︎ Texto de relleno repetido. Usa la misma imagen de Family Guidance.
- ⚠︎ El botón dice "Request **S**upport" con S mayúscula; en las otras situaciones es "Request support".
- En el componente `Navigation rest study` hay 4 estados para cada elemento de la lista: reposo, hover, activo y presionado. El activo es Variant3.

### 4. Reentry & Reintegration · `reentry`. Pestaña activa: 4
- Título: **Reentry & Reintegration**
- Intro: Returning home after incarceration is a new beginning filled with challenges and opportunities. Explore how Aleph may help individuals and families prepare for a successful transition back into their communities.
- **Línea de tiempo de 4 pasos en diagonal.** Es el elemento a medida que pide la especificación:
  - **01 · 6–4 months before release**: Identify priorities, questions, and potential support needs.
  - **02 · 3–2 months before release**: Explore community resources and prepare for the transition.
  - **03 · 1 month before release**: Review personal goals, available support, and next steps.
  - **04 · After release**: Continue exploring resources and opportunities for reconnection.
  - Nota a la derecha: **Preparing for Reentry**. An illustrative six-month planning journey. Specific activities and timelines require confirmation from Aleph.
- Subtítulo: **How Aleph Can Help**
- Acordeón:
  1. **Release Preparation**. Explore guidance and resources to help prepare for life after incarceration.
  2. **Community Reintegration**. ⚠︎ sin texto
  3. **Family Reconnection**. ⚠︎ sin texto
- Botón: **Request support**
- Fotos: `reentry-1.jpg` (abrazo) y `reentry-2.jpg` (hombre al aire libre)

### 5. Religious & Humanitarian Advocacy · `religious-advocacy`. Pestaña activa: 5
- Título: **Religious & Humanitarian Advocacy**
- Intro: Everyone deserves dignity, compassion, and the opportunity to have their needs heard. Explore how Aleph may provide religious and humanitarian advocacy for individuals facing challenging circumstances.
- Acordeón:
  1. **Religious Rights Advocacy**. Explore support for religious needs, accommodations, and freedom of religious practice.
  2. **Humanitarian Assistance**. ⚠︎ sin texto
  3. **Clemency Support**. ⚠︎ sin texto
- Botón: **Request support**
- Fotos: `religious-advocacy-1.jpg` (rabino conversando) y `religious-advocacy-2.jpg` (voluntarios con cajas)
- ⚠︎ En la variante de 1024 px de esta situación, la pestaña activa es la **4**, no la 5. Es un error del frame.

### 6. International & Foreign Prisons · `international`. Pestaña activa: 6
- Título: **International & Foreign Prisons**
- Intro: Having a loved one imprisoned abroad can bring uncertainty and unique challenges. Explore how Aleph may provide guidance, advocacy, and support for individuals and families navigating foreign prison systems.
- Acordeón:
  1. **International Advocacy**. Explore advocacy resources for individuals facing incarceration in foreign countries.
  2. **Family Guidance**. ⚠︎ sin texto
  3. **Support Coordination**. ⚠︎ sin texto
- Botón: **Request support**
- Fotos: `international-1.jpg` (hombre en un aeropuerto) y `international-2.jpg` (mujer con teléfono)

## Acordeón: estados (componente `Cards` → `Card_3`)

| Variante | Qué muestra |
|---|---|
| Default (alto 299) | Elemento 1 abierto, 2 y 3 cerrados |
| Variant2 | Elemento 2 abierto |
| Variant3 | Elemento 3 abierto |
| Variant4 (alto 243) | Los 3 cerrados |

- Se abre o cierra con clic, sin animación. Solo puede haber uno abierto a la vez.
- El elemento abierto muestra el icono **−** y su texto; los cerrados muestran **+**. Cada elemento tiene un icono a la izquierda y una línea divisoria debajo.
- ⚠︎ Los textos de los elementos 2 y 3 **solo existen para Just arrested**; en el resto de las situaciones hay que pedirlos a Aleph. Si se usa el componente tal cual, aparecerían los textos de Just arrested.
- Captura: `sections/need-help/07-component-accordion-Cards.png`

## Formulario "Request support" (cajón lateral)

- Título: **Request support**
- Texto: Tell us how we  can reach you and briefly describe ypur situation. ⚠︎ "ypur" → "your" y doble espacio en "we  can"
- **Versión 1** (Just arrested, Loved One, Family, Reentry):
  - First Name* (placeholder "First Name") · Last Name* (placeholder "Last Name")
  - Email* (placeholder "you@example.com") · Phone* (placeholder "(123) 356 -7689") ⚠︎ espacio de más en el formato del teléfono
  - How can we help* → menú desplegable con "Select an option". ⚠︎ Las opciones del menú no están definidas en Figma.
  - Tell us more about your situation (optional) → área de texto con "Share any relevant details..."
  - Preferred way to contact you* → opciones: (•) Phone · ( ) Email
  - Botón **Submit request →**, de color coral #FF7374 y ancho completo
  - 🔒 Your information is handled with care and confidentiality.
- **Versión 2** (Religious, International):
  - Empieza con **I am reaching out as:** con tres opciones: The person needing support · A family member or loved one · Someone helping on their behalf
  - Después: First/Last Name, Email/Phone, Tell us more (optional) y Preferred way to contact
  - **No tiene** el menú "How can we help"
- Hay que decidir si se unifican las dos versiones en una sola. Propuesta: la versión 2 con el menú "How can we help" incluido.
- Los asteriscos de campo obligatorio van en coral.
- Hay un botón de cerrar **✕** arriba a la izquierda del panel.
- Según la especificación, el envío debe apuntar a un endpoint configurable (sin integración con CRM en esta etapa).

## Imágenes (`public/img/need-help/`)

- `hero-photo.jpg`: foto original (1122×1402, vertical). En Figma rellena el frame de 1440×687 en modo FILL; recorta con `object-fit: cover; object-position: center 52%`.
- `hero-wash.png`: textura de acuarela (con transparencia) de la parte inferior izquierda del hero.
- `hero-reference-with-text.jpg`: el hero renderizado con sus textos. **Es solo referencia; no usarlo en el sitio.**
- `<slug>-1.jpg` (522×790) y `<slug>-2.jpg` (522×494): ya vienen recortadas desde Figma al doble de tamaño. Las esquinas redondeadas salen rellenadas de blanco, así que hay que aplicar `border-radius: 32px`.
- `family-explorer-angels.jpg` (1944×572) y `family-explorer-guidance.jpg` (1944×440), también al doble de tamaño.
