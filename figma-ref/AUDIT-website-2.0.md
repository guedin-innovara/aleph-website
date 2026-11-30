# Auditoría — Figma "Website 2.0" (Aleph Institute)

Fuente: archivo Figma `UcPcleuJ6z6aoZaRmbTB5R`, página `Website 2.0` (842:1993). Auditoría de solo lectura del 2026-11-30.
Capturas de referencia en esta carpeta: `hero.png`, `home-full.png`, `need-help-hub.png`, `giving-sponsor.png`, `directory-cart.png`.

## 1. Qué está diseñado (y qué no)

La especificación del sitemap (frame `Sitemap — Build Spec`) pide **27 páginas más Home**, organizadas en 3 recorridos y 5 secciones de navegación. En Website 2.0 solo hay diseño para:

| Área | Frames | Notas |
|---|---|---|
| Home | `Hero - Homepage` (1440×950), `Homepage` (1440×7840) | Secciones: hero de foto a sangre → "Where would you like to start?" (3 tarjetas de recorrido) → Our mission → Our impact (banda oscura con 4 cifras) → Our Departments (lista de 7 elementos con flecha) → Stories of light (carrusel) → Our story → Our initiatives (Aleph Military, Project 432, AIW) → In the News → Footer |
| I Need Help | Hub "Unified Support" + 5 situaciones, cada una en versión larga y en una variante de 1024 de alto | Pestañas de categoría, título grande, collage de 2 fotos, acordeón de 3 elementos, botón "Request support", banda "Not sure where to begin?" |
| I Want to Help | `Sponsor a specific Need` (catálogo + carrito), `Volunteer Opportunities` | Filtros de categoría, cuadrícula de tarjetas a $36 con "Add to Giving", banda azul con acordeón "Make a Donation" |
| Carrito | `Directory_And_Cart_Split` | Catálogo a la izquierda y panel lateral oscuro "Your Gift" a la derecha (con cantidad −/+, total y botón de checkout coral) |
| Componentes | Btn, Btn_Primary, Btn_Secundary(_white), Btn_Nav, Nav_menu, Btn_cart, Categories, Selected category, Cards, Support explorer, Navigation rest study, Direct donation route | Variantes = estados hover/abierto |

**No hay diseño para:** About Aleph (7 páginas), Resources (hub y 3 herramientas), Advocacy & Policy, Media, Story Tiles, Campaign template, Partnerships, Sponsor in Calendar, Search, **ninguna vista móvil** ni el flujo de checkout. Tampoco hay **ningún elemento 3D**.

## 2. Tokens (variables de Figma)

- **Colores:**
  - Marca: `brand/primary #375B83` y `brand/dark #0D2148`.
  - Texto: `text/primary #2A2B2E`, `secondary #67696C` y `tertiary #73757A`.
  - Acentos: `coral #FF7374`, `sage #90996F` y `teal #85B9C0`.
  - Superficies: `surface/dark #222324` y `background/subtle #DFE1E3 al 20 %`.
- **Espaciado:** 4, 8, 10, 16, 20, 24, 32, 40, 48 y 76.
- **Radio:** `sm` 16, `md` 32, `lg` 48, `xl` 76 y `full` 999.
- **Estilos de texto definidos:**
  - Display: Hedvig Letters Serif en 60, 52 y 48.
  - Heading: Manjari Bold en 24, 20 y 16.
  - Body: Manjari Regular en 32, 20 y 14.

## 3. Hallazgos de consistencia (hay que decidirlos antes de pasar a código)

1. **La tipografía de las pantallas no coincide con los estilos definidos.** En la Home predominan Manrope (Regular y Medium) y **Hiragino Mincho Pro W3** para los títulos de 52 a 96 px. Hiragino es una fuente de sistema de macOS: no tiene licencia web y en Windows o Android se vería reemplazada por otra. Los estilos de texto, en cambio, definen Hedvig Letters Serif y Manjari. Propuesta: Hedvig Letters Serif para títulos (está en Google Fonts) y Manrope para el texto. Esto hay que confirmarlo.
2. **El carrito parece inacabado.**
   - El título "Your Gift" y la etiqueta "Total Gift" casi no se ven sobre el fondo oscuro.
   - El total ($136.00) no cuadra con los productos (180 + 180).
   - Usa otra tipografía redondeada y un botón coral que no aparece en ninguna otra parte.
3. **Faltan elementos que la especificación pide en el header.** No hay botón Donate persistente, ni icono de búsqueda, ni los 3 botones de recorrido en el header. El diseño usa la etiqueta de la página actual con un menú hamburguesa.
4. **Erratas en el texto:** "Our iniciative", "especific campaign", "streght", "meaningfull". Además, la segunda cifra de impacto repite la etiqueta "Serving communities since".
5. Hay espaciados sueltos que no son tokens (por ejemplo 28, 90 y 212). En código se ajustan a la escala.

## 4. Flujo y transiciones del prototipo

El prototipo tiene un solo flow ("Flow 1"), que empieza en *Sponsor a specific Need*, y 268 nodos con interacciones. No hay animaciones por keyframes.

| Interacción | Cómo está en Figma | Cómo se traduce a código |
|---|---|---|
| Hover de los botones (unas 130 veces) | `ON_HOVER → CHANGE_TO` a Variant2 o Variant3, **instantáneo** | Transición CSS de 150–200 ms (color, fondo, desplazamiento de la flecha) |
| Abrir el menú (Nav_menu y Btn_Nav) | `ON_HOVER → CHANGE_TO`, **Smart Animate 300 ms ease-out** | Panel desplegable con transición de 300 ms ease-out; en móvil y teclado se abre con clic |
| Pestañas de categoría en I Need Help | `ON_CLICK → NAVIGATE` entre las 6 páginas de situación, instantáneo | Una sola plantilla con una URL por situación (`/i-need-help/just-arrested`, …) y cambio de contenido con un fundido breve |
| Acordeón de apoyo (Card_3) | `ON_CLICK → CHANGE_TO` Variant2, 3 o 4 (abre un elemento cada vez) | `<details>` o un acordeón accesible con animación de altura |
| Hero → Home | `MOUSE_ENTER` sobre un rectángulo invisible (opacidad 0.01) en la esquina inferior derecha → **Smart Animate de 1022–1150 ms con spring "Gentle"**. La foto a sangre se reorganiza en el hero de la Home | Transición ligada al scroll: la foto se encoge y el contenido entra al bajar. Usar hover para esto sería un truco de prototipo que no funciona en táctil |
| Botón "Request support" | Navega a la variante "Request" de la situación | Formulario independiente que apunte a un endpoint configurable (la especificación pide que las integraciones queden aparte) |
| Chevron "back" | `NAVIGATE` hacia atrás | Breadcrumb y enlace de volver |
| Carrito | Las categorías navegan entre Sponsor y Volunteer; el −/+ no tiene interacción | Carrito con estado local, panel lateral y checkout que apunta a un placeholder (la especificación aclara que no hay pasarela de pago) |

## 5. Preguntas abiertas para el usuario

- **¿Arquitectura actual y modelos o escenas 3D?** La carpeta del proyecto está vacía y en Figma no hay ningún elemento 3D. ¿Dónde están ese repositorio y esos assets? ¿O empezamos un stack nuevo?
- **Tipografías:** ¿Hedvig Letters Serif + Manrope, Hiragino o Manjari?
- **Alcance de esta fase:** ¿solo las pantallas diseñadas (Home, I Need Help, I Want to Help con carrito) o también las páginas de plantilla de la especificación?
- **Header:** ¿se respeta el diseño (hamburguesa) o la especificación (Donate persistente, búsqueda y 3 botones de recorrido)?

## 6. Decisiones del usuario (2026-11-30)

- **Stack:** nuevo con Vite + HTML/CSS/JS. Three.js se añade solo cuando haya un modelo 3D que integrar.
- **Tipografía:** Hedvig Letters Serif para títulos y Manrope para el texto.
- **Alcance:** solo lo diseñado (Home, I Need Help con hub + 5 situaciones, I Want to Help con carrito). Las vistas móviles se derivan del sistema.
- **Header:** el del diseño (etiqueta de la página + hamburguesa) más un botón Donate siempre visible.
