---
description: Reglas obligatorias de diseño, marca, scroll y arquitectura para la web fenix.ninja.
---

# Reglas de Diseño y Arquitectura — fenix.ninja

## 1. Paleta de marca estricta (CSS e imágenes generadas)
- **Fondo principal (`--bg`):** `#0F0F0F`
- **Superficies elevadas / tarjetas (cristal ahumado):** `rgba(16, 16, 18, 0.56)` (`--bg-elevated`) y `rgba(22, 22, 26, 0.46)` (`--bg-card`) con `--glass-blur: blur(18px) saturate(118%)` y `--glass-bevel: inset 0 1px 0 rgba(242, 242, 240, 0.08)` (`blur(10px)` en `<= 960px`).
- **Texto:** `#F2F2F0` (`--text`) y `rgba(242, 242, 240, 0.68)` (`--text-muted`)
- **Bordes:** `rgba(242, 242, 240, 0.11)` (`--border`) y hover `rgba(242, 92, 31, 0.48)` (`--border-accent`)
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

## 5. Reglas de Voz, Copywriting y Diseño de Audio (`fenix.ninja` y subdominios)
- **Copywriting para el oído (español natural, cercano y con humor ligero):**
  - **Prohibido** escribir siglas toscas o literales en los guiones (nunca decir `ROI-AI`, `PDF`, `HTML`, `SEO`, `AEO`, `GEO`, `MCP`, `JSON-LD`, `URL` ni `guía`). Expresar el concepto de forma directa y humana (*«calcular el retorno real de implementar inteligencia artificial en tus equipos»*, *«optimización para motores de respuesta»*, *«quinta herramienta local»*, *«cuatrocientos tres»*).
  - **Receta oficial `eleven_v4`:** `ELEVENLABS_VOICE_ID=go2sPdhRA6jSLdwGHf8d`, `mp3_44100_128`, `language_code: "es"`, `stability: 0.50`, `similarity_boost: 0.78`, usando el endpoint `/with-timestamps` para generar el `.json` palabra a palabra.
  - **Ritmo y Audio Tags:** combinar `[warmly]`, `[playful]`, `[curious]`, `[confident]`, `[dramatic]` y `[softly]` en cada cambio de idea, con frases cortas, enumeraciones (*«Primero… Segundo… Tercero…»*) y un toque de ironía amigable de ingeniero (*«la parte de magia la pone el unicornio; aquí venimos a hacer ingeniería»*). Limpiar siempre `[...]` en subtítulos karaoke y transcripciones.
- **Diseño visual del reproductor (minimalista ejecutivo):**
  - **Prohibido** mostrar badges redundantes o cutres como `VOZ FENIX` o pills de estado (`HOVER / FOCUS`) en el reproductor, chips, specs o métricas. En metadatos usar solo *Audio Briefing* o *Cápsulas de audio*.
  - Composición obligatoria de cabecera: botón circular **Play/Pause** (`#F25C1F`) + **micro-ecualizador animado de 3 barras** (`.voice-eq` en `#F25C1F`) + título limpio.
  - Controles: barra de progreso a 60 fps, `-10s`, `+10s`, velocidad (`1x / 1.25x / 1.5x / 2x`), `CC` (subtítulos karaoke Reel con palabra activa en `#F25C1F`) y `Texto` desplegable.
  - Comportamiento: motor singleton global (nunca se solapan dos voces) con **Hover + Focus estricto (hold)**, reanudación en el segundo exacto donde se pausó y fijado manual al pulsar Play.

## 6. Sistema Responsive Fluido (`fenix-shell`, `360px` → `2560×1440` / 4K) para subdominios
- **Contenedor fluido único:** usar `.fenix-shell` (`width: 100%; max-width: min(1840px, 95vw); margin-inline: auto; padding-inline: clamp(14px, 2.2vw, 40px);`) y `overflow-x: clip` en `html, body`. Nunca fijar `1240px / 1280px` dejando huecos muertos en QHD/4K.
- **5 tramos de densidad:** `<=640px` (móvil 1 col), `641–1024px` (tablet 2 cols), `1025–1599px` (FHD 2–3 cols), `>=1600px` (QHD `2560×1440` 3–4 cols + tipografía fluida `clamp()`), `>=2200px` (Ultrawide/4K).
- **Header compacto (`<=64px`) + Drawer móvil:** en `<=1024px`, la navegación multipestaña se despliega desde un botón menú / drawer limpio (patrón `europa.fenix.ninja`); nunca bloquear `130–210px` con un header sticky gigante ni poner heroes de `500px+` sobre la barra de navegación.
- **SVGs y tablas legibles:** `min-width` legible en móvil dentro de `.svg-wrap` / `.table-wrap` con pista visual táctil (`← desliza →`); en QHD escalan con tope `max-width` limpio (`640–960px`) para evitar textos sobredimensionados y usando siempre pistas oscuras (`rgba(242,242,240,0.08)`), nunca `#F1F5F9` claro bajo texto `#F2F2F0`.
- **Botones de navegación y filtros cuadrados:** usar `border-radius: 8px` (nunca píldoras `999px`) y logo oficial `src/logo_unicorn-bg.png` en las cabeceras de todos los subdominios.
- **Verificación obligatoria:** auditoría Playwright en 6 resoluciones (`360×800`, `390×844`, `768×1024`, `1280×720`, `1920×1080`, `2560×1440`) con `0px` de overflow y `0` errores JS.

## 7. CV Interactivo — Capacidades & Stack 2026 (`#cv-slide-stack`)
- Definido en `js/cv-data.js` (`stackDomains` y `stackConcepts`, 27 conceptos curados en 6 dominios) y renderizado por `initCvStackInspector()` en `js/app.js`.
- **Patrón obligatorio:** panel inspector dividido — arriba filtros de dominio + botones de conceptos (`8px`) y abajo visor fijo de 3 bloques (*Qué es · Impacto en producción · Prueba viva* con enlace directo a la suite live o repo correspondiente).
- Para añadir o actualizar un concepto basta editar `stackConcepts` en `js/cv-data.js` y subir `?v=YYYYMMDDx` en `index.html`.

## 8. Regla de Copy en Botones, Filtros y Tarjetas
- **Filtros de categoría (`.skills-filter`, toolbars):** **1 palabra** (máx. `12–14` caracteres), sin cadenas con `&` ni comas (`Todos`, `MCP`, `Compliance`, `IA`, `WhatAuth`, `Apps`, `Hardware`).
- **Botones de acción y enlaces en tarjetas (`.project-btn`, `extraLinks`, `videos`):** **máx. 2–3 palabras** (`<= 18` caracteres), **sin emojis** y sin fechas, páginas, países o duraciones entre paréntesis (usar `SlidesLive ↗`, `Revista Fedro ↗`, `CESEDEN / IEEE ↗`, `Demo`, `Ver vídeo`).
- **Excepción:** el detalle completo (título largo, año, revista, DOI o duración) vive en el `title` o `summary` de la tarjeta, nunca en el botón.
- **Geometría obligatoria:** `border-radius: 8px` en todos los botones y filtros (nunca píldoras `999px`).

## 9. Sistema Visual Ejecutivo — Cristal Ahumado & Blueprint Táctico
- **Transparencia sobre canvas:** las tarjetas principales (`.view-card`, `.cv-top-timeline`, `.cv-slide`, `.project-card`, `.skill-card`) usan cristal ahumado (`--bg-elevated` / `--bg-card` + `--glass-blur` + `--glass-bevel`). Las subtarjetas internas (`.placeholder-box`, `.contact-pillar`) usan `rgba(15, 15, 18, 0.36)` para evitar apilar opacidad.
- **Viñeta de vistas:** `body.has-view .ai-canvas-wrapper::after` mantiene `rgba(15, 15, 15, 0.16)` (centro) → `rgba(15, 15, 15, 0.64)` (borde) para que las partículas respiren detrás de las tarjetas sin perder legibilidad.
- **Textura física:** `.ai-canvas-wrapper::before` (y `body::before` en subdominios) combina `src/whitenoise.png` (`220px`) y una micro-rejilla arquitectónica `64px` (`rgba(242, 242, 240, 0.022)`, `opacity: 0.42`, `mix-blend-mode: soft-light`, `pointer-events: none`). En subdominios, `body` añade `radial-gradient` ambiental (`rgba(242, 92, 31, 0.11)` arriba-izquierda y `rgba(242, 242, 240, 0.03)` arriba-derecha) junto a `--accent-glow: rgba(242, 92, 31, 0.28)` y `--border-strong: rgba(242, 242, 240, 0.22–0.24)`.
- **Corchetes tácticos en esquinas:** `background-image` con `linear-gradient` (14×1px / 1×14px) en esquina superior izquierda (`#F25C1F`) e inferior derecha (`rgba(242, 242, 240, 0.22)`), sin ocupar `::before`/`::after`. Al hacer `:hover`, las cuatro marcas y un barrido diagonal sutil (`rgba(242, 92, 31, 0.07)`) se activan en `#F25C1F`.
- **Indicadores de estado (`#F25C1F` único):** prohibido usar verde (`#2ecc71`) o azul (`#60a5fa`). Estado `live` y marca usan `#F25C1F` con `@keyframes fenixPulse` (desactivado en `prefers-reduced-motion: reduce`); estado `standby` usa neutro `rgba(242, 242, 240, 0.42)`.
- **Caché:** subir `?v=YYYYMMDDx` en `index.html` cada vez que se modifique `css/styles.css` o cualquier `js/*.js`.
