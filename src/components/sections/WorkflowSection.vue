<template>
  <section id="workflow" class="section" aria-labelledby="workflow-title">
    <div class="container-page">
      <UiSectionHeader
        id="workflow-title"
        eyebrow="Workflow"
        title="Del atajo al archivo, paso a paso"
        lead="Lo que verás en pantalla en cada momento. Cada imagen es un recorte ampliado de una captura real."
      />

      <ol class="relative mx-auto max-w-4xl">
        <!-- Línea vertical del timeline -->
        <span
          aria-hidden="true"
          class="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-primary/60 via-line to-transparent sm:left-6"
        />

        <li v-for="(step, index) in steps" :key="step.title" class="reveal relative pb-14 pl-14 last:pb-0 sm:pl-20">
          <span
            class="absolute top-0 left-0 grid size-10 place-items-center rounded-full border border-primary/40 bg-bg text-sm font-bold text-primary sm:size-12"
            aria-hidden="true"
          >
            {{ index + 1 }}
          </span>

          <div class="flex flex-wrap items-center gap-3">
            <h3 class="text-xl font-semibold">{{ step.title }}</h3>
            <kbd
              v-if="step.kbd"
              class="rounded-md border border-line bg-card px-2 py-0.5 font-mono text-xs text-text"
              >{{ step.kbd }}</kbd
            >
          </div>
          <p class="mt-2 max-w-2xl leading-relaxed text-muted">{{ step.text }}</p>

          <!-- Recortes muy panorámicos: ancho mínimo legible y scroll horizontal en móvil -->
          <figure
            v-if="step.shot"
            class="mt-5 max-w-2xl"
            :class="isWide(step.shot) && 'no-scrollbar overflow-x-auto rounded-xl'"
            :tabindex="isWide(step.shot) ? 0 : undefined"
          >
            <UiScreenshot
              :shot="step.shot"
              sizes="(min-width: 768px) 672px, 100vw"
              class="rounded-xl border border-line shadow-xl shadow-black/40"
              :class="isWide(step.shot) && 'min-w-[36rem]'"
            />
          </figure>

          <ul v-else-if="step.outputs" class="mt-5 grid max-w-2xl gap-3 sm:grid-cols-2">
            <li v-for="output in step.outputs" :key="output.title">
              <UiCard class="h-full p-5">
                <span class="flex items-center gap-2 font-semibold">
                  <span class="text-primary"><UiIcon :name="output.icon" /></span>
                  {{ output.title }}
                </span>
                <span class="mt-1 block text-sm text-muted">{{ output.text }}</span>
              </UiCard>
            </li>
          </ul>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiCard from '@/components/ui/UiCard.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import UiScreenshot from '@/components/ui/UiScreenshot.vue'
import UiSectionHeader from '@/components/ui/UiSectionHeader.vue'
import { screenshots } from '@/assets/images/screenshots'
import type { IconName, Screenshot } from '@/types'

interface WorkflowStep {
  title: string
  kbd?: string
  text: string
  shot?: Screenshot
  outputs?: { icon: IconName; title: string; text: string }[]
}

/** Imágenes con proporción > 4:1 se vuelven ilegibles en 390 px si se escalan al ancho. */
const isWide = (shot: Screenshot) => shot.width / shot.height > 4

/** Cada paso describe solo lo que se ve en las capturas o lo que dicen las notas de la release. */
const steps: WorkflowStep[] = [
  {
    title: 'Lanza la selección',
    kbd: 'Ctrl + Alt + R',
    text: 'La pantalla se oscurece y aparece esta guía. Si te arrepientes, Esc o clic derecho y vuelves a lo que estabas haciendo.',
    shot: screenshots.workflowHint,
  },
  {
    title: 'Dibuja el área',
    text: 'Mientras arrastras, una etiqueta te dice el ancho y el alto exactos en píxeles. Útil cuando el vídeo tiene que encajar en un sitio concreto.',
    shot: screenshots.workflowSize,
  },
  {
    title: 'Ajusta antes de grabar',
    text: 'Corrige el área con los tiradores de las esquinas y los lados. Si necesitas un formato fijo, bloquea la proporción: Libre, 16:9, 9:16 o 1:1.',
    shot: screenshots.workflowHandles,
  },
  {
    title: 'Graba y anota',
    text: 'Activa el audio del sistema, el micrófono o ambos y pulsa Grabar. Mientras grabas puedes dibujar flechas, marcos o texto, y mover el área desde su tirador sin parar el vídeo.',
    shot: screenshots.recordingToolbarDetail,
  },
  {
    title: 'Comparte el resultado',
    text: 'Te llevas un archivo en el formato que hayas elegido.',
    outputs: [
      { icon: 'film', title: 'MP4', text: 'H.264 a 30 o 60 FPS, con el audio que hayas activado.' },
      { icon: 'gif', title: 'GIF', text: 'Con paleta optimizada, para que se reproduzca solo.' },
    ],
  },
]
</script>
