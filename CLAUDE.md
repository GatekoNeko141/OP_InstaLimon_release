# CLAUDE.md — Insta Limon Website

Landing oficial de **Insta Limon**, grabador de pantalla ligero para Windows.
Sitio estático (SPA) desplegado en GitHub Pages: `https://gatekoneko141.github.io/OP_InstaLimon_release/`

---

## Filosofía

- La simplicidad tiene prioridad sobre la complejidad. Esto **no** es una aplicación empresarial.
- Mensaje central (ver `PROJECT_VISION.md`): *"Insta Limon es la forma más rápida de grabar una parte de tu pantalla."*
- Vender **velocidad, simplicidad y productividad**. La tecnología (FFmpeg, NAudio) es secundaria: solo aparece en la sección Tecnologías, Download y footer.
- Las capturas reales del producto son el principal activo de marketing.
- No atacar ni comparar con competidores. Solo beneficios propios.
- No inventar características: todo dato técnico debe venir de las capturas o de las notas de GitHub Releases.

## Stack

Vue 3 (Composition API, `<script setup>`) · TypeScript estricto · Vite · TailwindCSS v4 (`@tailwindcss/vite`) · vue-router.

Comandos:

```bash
npm install
npm run dev        # desarrollo
npm run build      # vue-tsc + vite build + scripts/postbuild.mjs
npm run preview    # servir dist/
```

## Restricciones arquitectónicas

Prohibido: Pinia, Vuex, Redux, EventBus, DDD, CQRS, Clean Architecture, frameworks UI externos,
librerías de animación, librerías de iconos, servicios singleton complejos.

- Nuevas dependencias de runtime: **no**, salvo justificación muy fuerte. Hoy solo existen `vue` y `vue-router`.
- Estado compartido: no hace falta. Cada página carga sus datos en su `.ts`.
- Animaciones: **solo CSS** (definidas en `src/assets/styles/main.css`).

## Estructura

```
public/                  favicon.svg, apple-touch-icon.png, og-image.jpg, robots.txt, sitemap.xml, .nojekyll
scripts/postbuild.mjs    copia index.html a /download, /changelog, /privacy y 404.html
.github/workflows/       deploy.yml → GitHub Pages en cada push a main
src/
├── assets/
│   ├── images/screenshots/   capturas reales (.webp) + index.ts (registro único)
│   ├── icons/                logo.svg
│   ├── styles/main.css       Tailwind + tema + animaciones
│   └── videos/               (reservado)
├── components/
│   ├── layout/   AppNavbar, AppFooter, AppLogo
│   ├── ui/       UiButton, UiCard, UiBadge, UiIcon, UiScreenshot, UiSectionHeader, ReleaseNotes
│   └── sections/ HeroSection, BenefitsSection, ProductShowcaseSection, WorkflowSection,
│                 FeaturesSection, ScreenshotsSection, WhySection, TechSection, FaqSection,
│                 DownloadSection
├── pages/        Home/, Download/, Changelog/, Privacy/   (Page.vue + Page.ts)
├── router/       rutas + meta SEO por ruta
├── services/     releases.ts (GitHub Releases)
├── types/        index.ts
├── App.vue
└── main.ts
```

## Convenciones Vue

- **Páginas**: exactamente dos archivos, `Page.vue` + `Page.ts`.
  - `Page.ts` exporta un composable `usePage()` con **toda** la lógica y el contenido (datos, fetch, helpers).
  - `Page.vue` solo importa componentes, llama a `usePage()` y pinta la vista.
- **Orden de bloques en todos los `.vue`: primero `<template>`, después `<script setup lang="ts">`.**
- **Componentes**: `<script setup lang="ts">`, props tipadas con `defineProps<...>()`. Contenido estático de la sección dentro del propio componente; sin lógica de negocio.
- Componentes de layout con prefijo `App`, de UI con prefijo `Ui`, secciones con sufijo `Section`.
- Todas las rutas se importan de forma estática (no lazy): son ligeras y el lazy-load provocaba CLS (~0.22) al pintar el footer antes que la página.
- Imágenes de producto siempre con `UiScreenshot` (gestiona `srcset`, `sizes`, `loading` y `fetchpriority`). Solo la imagen del hero lleva `eager`.
- `ReleaseNotes` recibe `heading-tag` (`h3`/`h4`) para respetar el orden de encabezados de cada página.
- Nada de `v-html`: las notas de release se convierten a bloques (`NoteBlock`) en el servicio.
- Accesibilidad: un `h1` por página, secciones con `aria-labelledby`, `alt` descriptivo, foco visible, `prefers-reduced-motion` respetado, FAQ con `<details>` nativo, visor de galería con `<dialog>` nativo.

## Convenciones TypeScript

- `strict`, sin `any`. Tipos compartidos en `src/types/index.ts`.
- Alias `@/` → `src/`.
- Funciones pequeñas y puras; nada de clases.
- Errores de red: capturar en la página y mostrar un fallback (enlace a GitHub Releases). La web nunca debe romperse si la API falla.

## Diseño visual

Inspiración: Lightshot, ShareX, ScreenToGif, OBS Studio. Estética oscura, moderna, minimalista, profesional. Desktop-first pero responsive.

Colores (tokens Tailwind definidos en `@theme`):

| Token           | Valor     | Uso                          |
| --------------- | --------- | ---------------------------- |
| `primary`       | `#84CC16` | CTAs, acentos, iconos        |
| `primary-hover` | `#65A30D` | hover de CTAs                |
| `bg`            | `#0F172A` | fondo                        |
| `card`          | `#1E293B` | tarjetas                     |
| `text`          | `#F8FAFC` | texto principal              |
| `muted`         | `#CBD5E1` | texto secundario             |
| `line`          | slate 16% | bordes                       |

El violeta (`violet-*`) solo como acento de fondo: es el color del borde de selección de la app.
Tipografía: pila de sistema (Segoe UI Variable en Windows), sin webfonts.
Clases utilitarias propias: `container-page`, `section`, `eyebrow`, `heading`, `lead`, `text-gradient`, `screenshot-frame`, `reveal` (desplazamiento al hacer scroll con `animation-timeline: view()`).

Reglas de animación:
- `reveal` anima **solo `transform`**, nunca la opacidad: un texto a opacidad parcial falla el contraste AA en Lighthouse.
- El `h1` y la imagen del hero **no** se animan (son el LCP).

## Estrategia de screenshots

Fuente: capturas reales en la raíz (`Screenshot_1..3.png`), convertidas a WebP en `src/assets/images/screenshots/`:

| Archivo                          | Origen          | Muestra                                                     |
| -------------------------------- | --------------- | ----------------------------------------------------------- |
| `select-area.webp`               | Screenshot_1    | Pantalla atenuada + guía "Arrastra para seleccionar…"       |
| `area-selected.webp`             | Screenshot_2    | Selección con borde violeta y tamaño `1136 × 778`           |
| `recording-toolbar.webp`         | Screenshot_3    | Área con tiradores + barra (Grabar, MP4, Libre, audio, mic) |
| `recording-toolbar-detail.webp`  | recorte de 3    | Detalle ampliado de la barra de grabación                   |
| `workflow-hint.webp`             | recorte de 1    | Guía de selección ampliada                                  |
| `workflow-size.webp`             | recorte de 2    | Etiqueta de tamaño `1136 × 778` ampliada                    |
| `workflow-handles.webp`          | recorte de 3    | Tiradores del borde superior ampliados                      |
| `*-720.webp`                     | 1, 2 y 3        | Variantes de 720 px para `srcset` en móvil                  |

Uso: Hero → `recording-toolbar` + detalle flotante · Showcase paso 1/2/3 → select-area / recording-toolbar / detalle ·
Workflow → recortes `workflow-*` + detalle de la barra ·
Features → area-selected, detalle, recording-toolbar · Galería → todas · Download → detalle · OG image → recorte de Screenshot_3.

Reglas:
- Nunca placeholders, stock ni mockups inventados.
- Para añadir una captura: convertir a `.webp`, copiarla a `screenshots/` y registrarla en `screenshots/index.ts` (con `alt`, `title`, `caption`, `width`, `height`). La galería la recoge sola.
- Recortes con proporción > 4:1 (guía, barra) se muestran con ancho mínimo y scroll horizontal en móvil (`WorkflowSection`), para que el texto siga siendo legible.
- Pendiente: no hay captura de **anotaciones** ni de un **GIF exportado**; cuando existan, añadirlas y usarlas en Features.

## Integración GitHub Releases

`src/services/releases.ts`:

- `getLatestRelease()` → `GET /repos/GatekoNeko141/OP_InstaLimon_release/releases/latest` (null si no hay releases).
- `getReleases()` → `GET /repos/GatekoNeko141/OP_InstaLimon_release/releases` (sin borradores).
- Normaliza a `Release`: versión, título, fecha, notas (`NoteBlock[]`), url, `installer` (.exe/.msi) y `portable` (.zip).
- Caché de 10 min en `sessionStorage` + promesa en memoria (límite API anónima: 60 peticiones/hora/IP).
- Helpers `formatDate` y `formatSize`.

Publicar una nueva versión en GitHub Releases actualiza la web automáticamente, sin redeploy.

## SEO y despliegue

- Meta base, Open Graph, Twitter cards y JSON-LD en `index.html`; title/description/canonical por ruta en `router.afterEach`.
- `base: '/OP_InstaLimon_release/'` en `vite.config.ts`. Si cambia el repo, actualizar también `index.html`, `public/robots.txt`, `public/sitemap.xml` y `SITE_URL` en el router.
- Rutas nuevas: añadir en `router/index.ts`, en `scripts/postbuild.mjs` y en `public/sitemap.xml`.
- GitHub Pages: Settings → Pages → Source: **GitHub Actions**.

## Reglas para futuras modificaciones

1. Antes de añadir algo, preguntarse si puede hacerse con lo que ya existe.
2. Respetar el patrón Page.vue + Page.ts.
3. Reutilizar `Ui*` antes de crear componentes nuevos; si se crea uno, debe ser genérico y pequeño.
4. Textos en español, tono directo y orientado a beneficios.
5. Cualquier dato técnico nuevo debe salir de las notas de release o de capturas reales.
   No escribir superlativos ni comparaciones ("la más rápida", "millones de usuarios", "cualquier dispositivo"),
   ni afirmaciones sobre cuentas, telemetría o requisitos de Windows que no estén confirmadas por el autor.
   Las pendientes de confirmar están marcadas con `TODO(autor)` en `Download.ts` y `Privacy.ts`.
6. Mantener `npm run build` sin errores ni warnings de tipos.
7. Mantener Lighthouse alto: imágenes WebP con `width`/`height`, `loading="lazy"` salvo el hero, sin fuentes externas, sin JS innecesario.

## Marketing

La web existe para vender simplicidad.

No destacar FFmpeg.

No destacar NAudio.

No destacar la arquitectura interna.

Mensaje principal:

"Captura una parte de tu pantalla y grábala en segundos."

El beneficio siempre tiene prioridad sobre la tecnología.