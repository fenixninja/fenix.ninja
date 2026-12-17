---
description: Reglas obligatorias de diseño, marca, scroll y arquitectura para la web fenix.ninja.
---

# Reglas de Diseño y Arquitectura — fenix.ninja

## 1. Paleta de marca estricta (CSS e imágenes generadas)
- **Fondo principal (`--bg`):** `#0F0F0F`
- **Superficies elevadas / tarjetas:** `rgba(18, 18, 20, 0.88)` y `rgba(24, 24, 28, 0.82)`
- **Texto:** `#F2F2F0` (`--text`) y `rgba(242, 242, 240, 0.62)` (`--text-muted`)
- **Bordes:** `rgba(242, 242, 240, 0.1)` (`--border`) y hover `rgba(242, 92, 31, 0.45)` (`--border-accent`)
- **Único color de acento (`--accent`):** Naranja Fénix **`#F25C1F`** (y `--accent-soft: rgba(242, 92, 31, 0.14)`).
- **Prohibido:** introducir otros colores de acento (cyan, azul neón, morado, etc.) tanto en CSS como en cualquier portada o diagrama generado para la web.

## 2. Tipografías
- **Display / títulos:** `'Ethnocentric'` (`--font-display`)
- **Cuerpo:** `'Inter'` (`--font-sans`)
- **Badges, chips, metadatos, specs y botones:** `'JetBrains Mono'` (`--font-mono`)

## 3. Reglas de scroll y layout responsivo
- **Sin scroll global de documento:** `html, body` mantienen siempre `height: 100%; overflow: hidden;`.
- **Escritorio (`> 960px`) — Vistas de carrusel (`#cv`, `#skills`, `#projects`, `#finetune`):**
  - `.views-shell` bloquea scroll vertical (`overflow: hidden`) y usa padding lateral `0` mediante `body.route-<ruta> .views-shell`.
  - `#view-<ruta>.view-panel` y `#view-<ruta> #<ruta>-root` ocupan `width: 100%; max-width: 100%; height: 100%;` (*edge-to-edge*).
  - El track horizontal (`.skills-track` / `.cv-track`) usa `overflow-x: auto; overflow-y: hidden;` con scrollbar fino `--border-accent`.
  - El listener `wheel` traduce `deltaY` vertical a `track.scrollLeft += e.deltaY * 1.25` (`{ passive: false }`), pero **respeta primero el scroll vertical interno** de la tarjeta (`.project-card` / `.cv-slide`) cuando `scrollHeight > clientHeight + 4`, devolviendo el control al carrusel horizontal al llegar a `atTop` o `atBottom`.
  - No interceptar `wheel` cuando el lightbox esté abierto o sobre `.skills-toolbar` / `.nav-chips`.
  - Teclado: `ArrowLeft` / `ArrowRight` desplazan el carrusel.
- **Tablet y móvil (`<= 960px`):**
  - `.views-shell` recupera `overflow-y: auto`.
  - Los tracks pasan a `flex-direction: column; overflow: visible;` y las tarjetas a `flex: none; width: 100%; overflow-y: visible;` (nunca scroll anidado dentro de tarjetas en móvil).
- **Reset de scroll:** al cambiar de ruta `viewsShell.scrollTop = 0`; al cambiar de filtro `track.scrollLeft = 0`.

## 4. Checklist obligatorio al añadir una nueva sección de carrusel (`#<ruta>`)
1. **`index.html`**: `<section id="view-<ruta>" class="view-panel">`, chip `<button class="nav-chip" data-route="<ruta>">#<ruta></button>`, actualizar `placeholder` de `#ai-input`, cargar `js/<ruta>-data.js` y subir `?v=YYYYMMDDx` en CSS/JS.
2. **`js/app.js`**: registrar en `ROUTES` y `ALIASES`, añadir `state.<ruta>Category` y `dom.<ruta>Root`, añadir `route-<ruta>` en `dom.body.classList.toggle(...)` y en `dom.body.classList.remove(...)`, implementar `render<Ruta>()`, `wheel`, teclado `ArrowLeft`/`ArrowRight` y lightbox si tiene imágenes.
3. **`css/styles.css`**: añadir `body.route-<ruta> .views-shell`, `#view-<ruta>.view-panel` y `#view-<ruta> #<ruta>-root` dentro de `@media (min-width: 961px)`.
4. **Botones de tarjetas**: siempre opcionales/configurables por ítem (no forzar botones cuya URL sea `null` o no esté definida).
5. **Verificación**: revisar `grep` de las rutas hermanas (`route-projects`, `view-projects`) para no dejar ninguna regla CSS/JS atrás antes de entregar.
