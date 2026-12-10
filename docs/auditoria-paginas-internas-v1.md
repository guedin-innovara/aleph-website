# Aleph: auditoría UX/UI de páginas internas (v1)

**Fecha:** 10 dic 2026.

**Base revisada:** main 71abc11, compilado en local. Revisé 12 páginas a 1440, 820 y 390 px:
- I Need Help: el selector, dos situaciones y el callback;
- I Want to Help y Volunteer;
- Give;
- Our Story;
- Programs;
- Resources;
- Contact;
- News.

**Verificado en las 12 páginas:**
- No hay desborde horizontal en ningún ancho.
- Cada página tiene un único H1.
- Todas las imágenes tienen el atributo `alt`.

**Referencia:** la guía `/borradores/guia-de-estilos/`.

## Resumen

El sitio ya tiene un lenguaje editorial propio, que se usa en Give, Our Story, Programs, Resources, Contact y News:
- un raíl con etiquetas mono;
- filetes;
- títulos serif cerrados;
- filas con un círculo de flecha.

**Las páginas que necesitan un refinamiento real de composición son tres:**
- **I Need Help**, porque es la única en columna estrecha y sin imagen en el selector.
- **I Want to Help y Volunteer**, por las acuarelas pegadas sobre fondo blanco, las tarjetas de producto genéricas y los huecos.
- **Our Story**, con un problema menor de ritmo.

El resto pide ajustes de mantenimiento, no rediseño.

## Hallazgos por prioridad

| # | Página | Hallazgo | Impacto | Prioridad |
|---|---|---|---|---|
| 1 | I Need Help (selector y situaciones) | **Es la única sección en una columna de 760 px.** En 1440 deja ~45 % de pantalla vacía y no comparte el raíl del resto. **Selector:** no tiene imagen; la tarjeta de arresto subraya su título como si fuera un enlace suelto; "Not sure?" y las promesas quedan al final, después de toda la lista. **Situaciones:** la foto mide 260 px y no hay índice de secciones. | Alto. Es la página de crisis. | **P1** |
| 2 | I Need Help | Entre situaciones solo se navega volviendo al selector. | Medio | **P1** |
| 3 | I Need Help | Los textos entre corchetes ("[Aleph to confirm]") son visibles en las horas, en el plazo del callback y en dos notas. Son contenido pendiente de Aleph: **no se tocan sin su texto**. | Alto (confianza) | P1 · depende de Aleph |
| 4 | I Want to Help | En el héroe, las acuarelas flotan sobre el papel con el blanco del escaneo y se leen "pegadas". Las tarjetas de catálogo (los $36) son genéricas: la ilustración dentro de un recuadro blanco y una rejilla de 5 + 1 huérfana. | Medio-alto (conversión) | **P2** |
| 5 | Volunteer | El héroe a sangre con foto rompe el patrón de las demás cabeceras. "Ways to get involved" tiene huecos grandes y un acordeón con poco contenido. | Medio | P2 |
| 6 | Donar | El carrito usa `data-checkout` = `VITE_CHECKOUT_URL`, que no está definido, así que el enlace cae en `/donate/checkout/`, que no existe. Es anterior a este trabajo. **No se inventa pasarela:** hace falta la URL real de Aleph. | Alto si se activa el carrito | P2 · depende de Aleph |
| 7 | Our Story | La sección de misión es un párrafo serif enorme seguido de otro bloque largo. La foto histórica es pequeña frente al texto. Las citas no tienen un respiro visual. | Medio | P3 |
| 8 | News | El índice de 30 filas no tiene paginación ni filtro. Una fila no tiene imagen (hueco gris). | Bajo-medio | P3 |
| 9 | 3 artículos de News | Contienen shortcodes de WordPress; detalle abajo. | Medio (contenido roto visible) | Fase 4 |
| 10 | Global | `.rail-layout` y `.rail-label` viven en home.css (la hoja de la home anterior, ahora borrador). `.rail-label` usa 0.06em en lugar de `--track-label`. El rojo de error #c4383a está escrito a mano. | Mantenimiento | P3 |
| 11 | Global | El enlace "Get help" de la cabecera apunta siempre a `/i-need-help/`. Correcto. | — | OK |

### Accesibilidad (verificado)

- El contraste del texto secundario es 5.28:1 y el del botón Donate 4.51:1, así que ambos pasan AA. El coral del logo con texto blanco da 2.64:1, pero no se usa con texto.
- El foco es visible en toda la navegación por teclado del selector.
- El formulario de callback:
  - marca los errores con `aria-invalid`;
  - muestra un mensaje enlazado al campo;
  - mueve el foco al primer error;
  - anuncia el estado con `role="status"`.
- `prefers-reduced-motion` se respeta en los tokens, en `.reveal`, en el menú y en la historia de la home.

## Inventario de shortcodes (solo lectura, sin modificar)

Afectan a **3 artículos**. Las 6 menciones de `fusion_` corresponden a la apertura y el cierre en cada uno.

| Artículo | Etiquetas | Qué representan | ¿Se pueden quitar sin riesgo? |
|---|---|---|---|
| rvs-rabbis-and-rosh-hashana-2 | `[fusion_text]…[/fusion_text]` (también en el extracto) | El envoltorio de un bloque de texto de Avada/Fusion | Sí: se quitan las dos etiquetas y el texto queda intacto |
| nearly-200-judges… (Georgetown) | `[fusion_text]`, `[one_full …]`, `[images …]` con **10 `[image]`**, `[/one_full]` | Texto, más una **galería de 10 fotos** alojadas en aleph-institute.org/wp-content (todas con `alt=""`) | `fusion_text` sí. **La galería no se puede recuperar con certeza** ([ver decisión](#decisión-pendiente-antes-de-limpiar)). |
| heroes-of-hope-gala | igual, con **6 `[image]`** | Texto, más una galería de 6 fotos remotas | Igual |

### Decisión pendiente antes de limpiar

Las dos galerías tienen 16 fotos remotas en total. Hay tres opciones:
- **(a)** descargarlas y alojarlas en el sitio, con un `alt` que tendría que redactar Aleph;
- **(b)** enlazar las URL remotas tal cual;
- **(c)** quitar la galería y dejar solo el texto.

No modifico nada hasta que se elija una.

## Recomendación de orden

1. **I Need Help**, con la versión de prueba ya lista para revisar.
2. **I Want to Help, Volunteer y Give** (Fase 4, tras la aprobación).
3. **Our Story.**
4. La limpieza de shortcodes, como una intervención aparte.
