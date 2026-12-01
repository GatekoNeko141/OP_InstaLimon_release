<template>
  <section class="relative overflow-hidden" aria-labelledby="hero-title">
    <!-- Fondo: gradientes suaves -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0">
      <div class="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      <div class="absolute top-80 -right-40 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl" />
      <div
        class="absolute inset-0 bg-[linear-gradient(to_right,rgb(148_163_184/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(148_163_184/0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
      />
    </div>

    <div class="container-page relative pt-14 pb-20 sm:pt-20 lg:pb-28">
      <div class="mx-auto max-w-3xl text-center">
        <UiBadge>
          <span class="size-2 rounded-full bg-red-500" aria-hidden="true" />
          {{ release ? `${release.version} disponible para Windows` : 'Grabador de pantalla para Windows' }}
        </UiBadge>

        <!-- Sin animación de opacidad: es el elemento LCP -->
        <h1
          id="hero-title"
          class="mt-6 font-display text-4xl font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          Selecciona, graba y exporta <span class="text-gradient">en segundos.</span>
        </h1>

        <p class="lead mx-auto mt-6 max-w-2xl">
          Pulsa
          <kbd class="rounded-md border border-line bg-card px-1.5 py-0.5 font-mono text-sm text-text">Ctrl + Alt + R</kbd>,
          arrastra sobre la parte de la pantalla que quieres enseñar y graba. Te llevas un MP4 o un GIF listo para
          pegar en un chat, un ticket o un documento.
        </p>

        <!-- Los tres pasos, como refuerzo visual del titular -->
        <ol
          class="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-2 text-sm font-semibold sm:gap-3"
          aria-label="Cómo funciona en tres pasos"
        >
          <template v-for="(step, index) in steps" :key="step.label">
            <li
              class="flex items-center gap-2 rounded-full border border-line bg-card/70 py-1.5 pr-4 pl-1.5 transition hover:border-primary/40"
            >
              <span class="grid size-7 place-items-center rounded-full bg-primary/15 text-primary">
                <UiIcon :name="step.icon" class="size-4" />
              </span>
              {{ step.label }}
            </li>
            <li v-if="index < steps.length - 1" aria-hidden="true" class="hidden text-muted/60 sm:block">
              <UiIcon name="arrow" class="size-4" />
            </li>
          </template>
        </ol>

        <div class="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <UiButton to="/download" size="lg">
            <UiIcon name="windows" />
            Descargar para Windows
          </UiButton>
          <UiButton href="#workflow" variant="secondary" size="lg">
            Ver el flujo completo
            <UiIcon name="arrow" />
          </UiButton>
        </div>
      </div>

      <!-- Captura principal flotante -->
      <div class="relative mx-auto mt-14 max-w-5xl sm:mt-16">
        <div
          aria-hidden="true"
          class="animate-glow absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-primary/30 via-violet-500/20 to-primary/10 blur-3xl"
        />
        <figure class="screenshot-frame relative ring-1 ring-white/10">
          <UiScreenshot :shot="hero" eager sizes="(min-width: 1024px) 1024px, 100vw" />
        </figure>

        <!-- Detalle de la barra, flotando -->
        <div class="animate-float absolute -bottom-8 left-1/2 hidden w-[26rem] -translate-x-1/2 md:block">
          <UiScreenshot
            :shot="toolbar"
            class="rounded-xl shadow-2xl ring-1 shadow-black/60 ring-white/10"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiButton from '@/components/ui/UiButton.vue'
import UiBadge from '@/components/ui/UiBadge.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import UiScreenshot from '@/components/ui/UiScreenshot.vue'
import { screenshots } from '@/assets/images/screenshots'
import type { IconName, Release } from '@/types'

defineProps<{ release: Release | null }>()

const hero = screenshots.recordingToolbar
const toolbar = screenshots.recordingToolbarDetail
const steps: { icon: IconName; label: string }[] = [
  { icon: 'crop', label: 'Selecciona' },
  { icon: 'record', label: 'Graba' },
  { icon: 'film', label: 'Exporta MP4 o GIF' },
]
</script>
