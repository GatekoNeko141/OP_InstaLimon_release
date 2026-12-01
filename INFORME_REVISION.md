# Informe de revisión — Insta Limon Website

Fecha: 30/11/2026 · Alcance: todo el sitio (Home, Download, Changelog, Privacy).
Fuentes de verdad usadas: las 3 capturas reales y las notas de la release v1.3.2 en GitHub.

---

## 1. Problemas encontrados

### 1.1 Afirmaciones inventadas o asumidas (eliminadas o corregidas)

| Texto original | Dónde | Problema | Acción |
| --- | --- | --- | --- |
| "Windows 10 / 11 (64 bits)" | Download → Requisitos | No aparece en ninguna fuente | Ahora dice "Windows" + `TODO(autor)` |
| "Recomendado" (instalador) | Download | Recomendación que el autor no ha hecho | Eliminado |
| "Herramientas probadas por millones de usuarios" | Tecnologías | No verificable | Eliminado |
| "Captura el sonido de apps, vídeos y juegos" | ¿Por qué? | "juegos" es una suposición | "El sonido de lo que se reproduce en tu equipo" |
| "compatible con todo" | ¿Por qué? | Exageración | "un formato que reproduce casi cualquier dispositivo" |
| "Capturas reales, sin retoques" | Galería | Una imagen es un recorte ampliado | "Capturas reales de la aplicación" + pie que lo indica |
| "Lo que ves aquí es exactamente lo que verás en tu escritorio" | Showcase | Promesa imposible (cada escritorio es distinto) | "Capturas reales de Insta Limon en Windows 11." |
| "La forma más rápida de grabar…" | Footer | Superlativo comparativo no verificable | "Selecciona, graba y exporta… en segundos." |
| "No requiere cuenta ni registro" | Privacidad | No confirmado | Eliminado + `TODO(autor)` |
| "La aplicación no incluye publicidad ni rastreadores" | Privacidad | No confirmado | Eliminado + `TODO(autor)` |
| "Tus grabaciones… nunca se suben a ningún servidor" | Privacidad | No confirmado | Sustituido por un hecho verificable: la codificación se hace localmente con FFmpeg incluido en el paquete |
| "Selector de formato a un clic" | Features | La captura muestra la etiqueta MP4, no cómo se cambia | "El formato activo se ve en la barra" |
| "Cada función está a un clic de distancia" | Features | No verificable | Eliminado |
| "¿Consume muchos recursos? No." | FAQ | Afirmación absoluta sin datos | Sustituida por "¿Necesito instalar algo más?" (verificable) |

### 1.2 Texto genérico de IA (reescrito)

"Tres pasos. Cero fricción." · "Todo lo que necesitas, nada que estorbe" · "Tu próxima grabación está a un clic" ·
"Construido sobre bases sólidas" · "Lo esencial para grabar, en una herramienta" · "Todo lo que esperas de un grabador de pantalla moderno" ·
"sin menús que te frenen" · "Diseñado para el escritorio de Windows, con la estética y el comportamiento que esperas".

### 1.3 Lighthouse (antes)

| Página | Perf. | A11y | Best Pr. | SEO | Problema |
| --- | --- | --- | --- | --- | --- |
| Home (móvil) | 99 | 100 | 100 | 100 | `label-content-name-mismatch` en el logo; imágenes de 1435 px servidas en móvil |
| Home (escritorio) | 100 | 100 | 100 | 100 | — |
| Download | 90 | 100 | 100 | 100 | **CLS 0.21** (ruta lazy: el footer se pintaba antes que la página) |
| Changelog | 94 | 98 | 100 | 100 | `heading-order` (h2 → h4 en las notas) |
| Privacy | 89 | 100 | 100 | 100 | **CLS 0.22** (misma causa) |

Detectados durante la revisión:
- El `h1` y la imagen del hero arrancaban con `opacity: 0` (animación) → retrasaba el LCP y, sin animaciones, el hero quedaba invisible.
- La animación `reveal` dejaba texto a opacidad parcial → fallo intermitente de contraste AA (Accessibility 97 en una pasada).
- Botones de la galería con `aria-label` que ocultaba el texto visible (`label-content-name-mismatch`).

### 1.4 Responsive

| Ancho | Problema |
| --- | --- |
| 390 px | Flecha suelta al final de línea en los pasos del hero; recorte panorámico de la guía ilegible (texto ≈ 7 px) |
| 768 px | Sin problemas |
| 1024 px | Cabecera "INSTA LIMON" de la tabla partida en dos líneas |
| 1440 px | Sin problemas |

---

## 2. Mejoras realizadas

- **Hero**: titular "Selecciona, graba y exporta en segundos.", tres pasos visuales (Selecciona → Graba → Exporta MP4 o GIF), CTA secundario hacia el Workflow, badge con la versión real de GitHub.
- **Nueva sección Workflow** (`#workflow`): timeline de 5 pasos (atajo → dibujar → ajustar → grabar y anotar → compartir), ilustrado con **recortes ampliados de las capturas reales** (guía, etiqueta de tamaño, tiradores, barra). Enlazada en el navbar.
- **Copywriting** orientado a beneficios en todas las secciones; cada dato técnico procede de las capturas o de las notas de la release.
- **Tecnologías** más discreta (2 tarjetas, beneficio primero, el nombre de la librería solo como enlace), según la regla de Marketing de CLAUDE.md.
- **Rendimiento**: `UiScreenshot` con `srcset`/`sizes` (variantes de 720 px, −65 % en móvil), hero sin animación de opacidad, rutas estáticas (CLS 0).
- **Accesibilidad**: orden de encabezados correcto (`heading-tag` en `ReleaseNotes`), nombres accesibles coherentes con el texto visible, pestañas del Showcase navegables con flechas (patrón WAI-ARIA), región con scroll enfocable con teclado, `reveal` solo con `transform`.
- **SEO**: title, description, Open Graph y Twitter alineados con el nuevo mensaje.
- **Orden de bloques**: todos los `.vue` ahora tienen `<template>` primero y `<script>` después.

### Lighthouse (después)

| Página | Perf. | A11y | Best Pr. | SEO | CLS |
| --- | --- | --- | --- | --- | --- |
| Home (móvil) | 98 | 100 | 100 | 100 | 0 |
| Home (escritorio) | 100 | 100 | 100 | 100 | 0 |
| Download | 94 | 100 | 100 | 100 | 0 |
| Changelog | 96 | 100 | 100 | 100 | 0 |
| Privacy | 100 | 100 | 100 | 100 | 0 |

Medido con Lighthouse (CLI) sobre `vite preview`, emulación móvil por defecto. Las cifras varían ±2 puntos entre pasadas.
Download y Changelog tienen un LCP de ~2.8 s porque su contenido principal depende de la API de GitHub; no se ha cambiado para no añadir complejidad (ver pendientes).

---

## 3. Archivos modificados

**Nuevos**
- `src/components/sections/WorkflowSection.vue`
- `src/components/ui/UiScreenshot.vue`
- `src/assets/images/screenshots/workflow-hint.webp`, `workflow-size.webp`, `workflow-handles.webp`
- `src/assets/images/screenshots/select-area-720.webp`, `area-selected-720.webp`, `recording-toolbar-720.webp`
- `INFORME_REVISION.md`

**Contenido / diseño**
- `src/components/sections/HeroSection.vue`, `BenefitsSection.vue`, `ProductShowcaseSection.vue`, `FeaturesSection.vue`,
  `ScreenshotsSection.vue`, `WhySection.vue`, `TechSection.vue`, `FaqSection.vue`, `DownloadSection.vue`
- `src/pages/Home/Home.vue`, `src/pages/Download/Download.ts`, `Download.vue`, `src/pages/Privacy/Privacy.ts`
- `src/components/layout/AppFooter.vue`, `AppNavbar.vue`, `AppLogo.vue`
- `index.html`

**Técnicos**
- `src/assets/images/screenshots/index.ts` (registro + variantes + recortes)
- `src/types/index.ts` (`Screenshot.srcSmall`)
- `src/router/index.ts` (rutas estáticas, meta SEO)
- `src/components/ui/ReleaseNotes.vue` (`heading-tag`), `src/pages/Changelog/Changelog.vue`
- `src/assets/styles/main.css` (`reveal-up` solo con transform)
- `CLAUDE.md` (convenciones nuevas)

**Solo orden template/script**
- `src/App.vue`, `UiBadge.vue`, `UiButton.vue`, `UiCard.vue`, `UiIcon.vue`, `UiSectionHeader.vue`, `src/pages/Privacy/Privacy.vue`

Dependencias: ninguna nueva (`package.json` sin cambios).

---

## 4. Pendiente de confirmar por el autor

1. Versiones de Windows y arquitectura soportadas → `src/pages/Download/Download.ts` (`TODO(autor)`).
2. Si la app usa red, telemetría o cuentas → `src/pages/Privacy/Privacy.ts` (`TODO(autor)`). Si no usa ninguna, decirlo ahí aporta confianza.
3. Capturas de **anotaciones** y de un **GIF exportado**: son las dos funciones que hoy se apoyan solo en texto.
4. Opcional: precargar la última versión en el build (JSON estático) para bajar el LCP de Download/Changelog.
