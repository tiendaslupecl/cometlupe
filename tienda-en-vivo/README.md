# Copia de la tienda en vivo

Foto de cómo está **www.tiendaslupe.cl** (`0viv7s-w8.myshopify.com`). Tema actualizado el **2026-12-03**; menús y colecciones son del 2026-11-26.
Sirve para trabajar cambios aquí en el repo **sin tocar la tienda en vivo**.

## Qué hay

| Carpeta / archivo | Contenido |
|---|---|
| `tema/` | Tema publicado: **"Lupe — EN USO (desde 30-nov)"** (`gid://shopify/OnlineStoreTheme/190767661207`). Igual al tema en vivo del 2026-12-03, **más** `templates/robots.txt.liquid`, que todavía no está en la tienda. |
| `menus.md` | Menú principal, inferior, barra superior y filtros. |
| `colecciones.md` | Las 57 colecciones con handle y cantidad de productos. |

Dentro de `tema/` están todos los archivos de código: `layout/`, `templates/`, `sections/`, `snippets/`, `blocks/`, `config/`, los CSS/JS/SVG de `assets/` y los idiomas `es` y `en`.

**No se bajaron:** las imágenes y fuentes de `assets/` (png, jpg, woff, etc.) ni los idiomas que no se usan (de, fr, ja…). Ninguno se edita a mano.

## Archivos personalizados de Lupe

- `tema/snippets/lupe-portada-*.liquid` — bloques de la portada (hero, categorías, envío, FAQ, mayorista, blog, tienda, beneficios).
- `tema/snippets/lupe-shipping-bar.liquid` — barra de envío gratis.
- `tema/sections/lupe-cart-sugerencias.liquid` — sugerencias en el carro.
- `tema/assets/lupe-custom.css` — estilos propios.
- `tema/templates/index.json` — portada (editada el 2026-11-17).
- `tema/templates/llms.txt.liquid`, `llms-full.txt.liquid` — editados el 2026-11-25.

## Ojo

- `templates/robots.txt.liquid` está **solo en el repo**. Hay que crearlo a mano en Shopify (Editar código → templates → Nuevo archivo) con este mismo contenido.
- Desde el 27-nov el tema en vivo tiene botones de subcategoría en las colecciones (`sections/lupe-subcategorias.liquid`), filtros limitados a Disponibilidad/Precio/Marca/Categoría (`snippets/facets.liquid`) y cambios en la portada (Novedades → "Nuevos Ingresos", sección "Telas de temporada").
- Los `.json` de `templates/` y `config/` vienen formateados por la API de Shopify. Tienen el mismo contenido, pero el espaciado puede ser distinto al del editor.
- `deliverables/lupe-cro-theme/` es un tema CRO antiguo y parcial. **No** es lo que está en vivo.

## Para actualizar esta copia

Pídele a Claude: *"actualiza la copia de la tienda en vivo"*. La vuelve a bajar con la conexión de Shopify y muestra qué cambió.
