# Copia de la tienda en vivo

Foto de cómo está **www.tiendaslupe.cl** (`0viv7s-w8.myshopify.com`), bajada el **2026-11-26**.
Sirve para trabajar cambios aquí en el repo **sin tocar la tienda en vivo**.

## Qué hay

| Carpeta / archivo | Contenido |
|---|---|
| `tema/` | Tema publicado: **"Lupe — FIX Z-INDEX MENU (publicar este)"** (`gid://shopify/OnlineStoreTheme/189583032471`, última modificación 2026-11-25). |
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

- En Shopify hay un **cambio sin guardar** en `snippets/lupe-portada-beneficios.liquid` del tema en vivo. Aquí está la versión **guardada**, no ese borrador.
- Los `.json` de `templates/` y `config/` vienen formateados por la API de Shopify. Tienen el mismo contenido, pero el espaciado puede ser distinto al del editor.
- `deliverables/lupe-cro-theme/` es un tema CRO antiguo y parcial. **No** es lo que está en vivo.

## Para actualizar esta copia

Pídele a Claude: *"actualiza la copia de la tienda en vivo"*. La vuelve a bajar con la conexión de Shopify y muestra qué cambió.
