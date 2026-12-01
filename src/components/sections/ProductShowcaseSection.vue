<template>
  <section id="showcase" class="section relative bg-black/20" aria-labelledby="showcase-title">
    <div class="container-page">
      <UiSectionHeader
        id="showcase-title"
        eyebrow="Así funciona Insta Limon"
        title="Selecciona, graba, exporta"
        lead="Capturas reales de Insta Limon en Windows 11."
      />

      <div class="grid items-center gap-10 lg:grid-cols-[22rem_1fr]">
        <div class="flex flex-col gap-3" role="tablist" aria-label="Pasos">
          <button
            v-for="(step, index) in steps"
            :id="`step-tab-${index}`"
            :key="step.title"
            type="button"
            role="tab"
            :aria-selected="active === index"
            :tabindex="active === index ? 0 : -1"
            aria-controls="step-panel"
            class="group flex w-full gap-4 rounded-2xl border p-5 text-left transition duration-300"
            :class="
              active === index
                ? 'border-primary/50 bg-card shadow-lg shadow-primary/10'
                : 'border-line bg-card/30 hover:border-primary/30 hover:bg-card/60'
            "
            @click="active = index"
            @keydown.down.prevent="move(1)"
            @keydown.right.prevent="move(1)"
            @keydown.up.prevent="move(-1)"
            @keydown.left.prevent="move(-1)"
          >
            <span
              class="grid size-10 shrink-0 place-items-center rounded-xl font-bold transition"
              :class="active === index ? 'bg-primary text-bg' : 'bg-white/5 text-muted group-hover:text-primary'"
            >
              {{ index + 1 }}
            </span>
            <span>
              <span class="flex items-center gap-2 font-semibold">
                {{ step.title }}
                <span class="text-primary"><UiIcon :name="step.icon" /></span>
              </span>
              <span class="mt-1 block text-sm leading-relaxed text-muted">{{ step.text }}</span>
            </span>
          </button>
        </div>

        <div
          id="step-panel"
          role="tabpanel"
          :aria-labelledby="`step-tab-${active}`"
          class="relative grid min-h-64 place-items-center"
        >
          <div aria-hidden="true" class="absolute inset-8 rounded-full bg-primary/15 blur-3xl" />
          <figure :key="active" class="animate-fade-in relative w-full">
            <UiScreenshot :shot="current.shot" class="screenshot-frame" sizes="(min-width: 1024px) 700px, 100vw" />
            <figcaption class="mt-4 text-center text-sm text-muted">{{ current.shot.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import UiScreenshot from '@/components/ui/UiScreenshot.vue'
import UiSectionHeader from '@/components/ui/UiSectionHeader.vue'
import { screenshots } from '@/assets/images/screenshots'
import type { IconName, Screenshot } from '@/types'

const steps: { icon: IconName; title: string; text: string; shot: Screenshot }[] = [
  {
    icon: 'crop',
    title: 'Selecciona el área',
    text: 'Pulsa Ctrl + Alt + R y arrastra sobre la zona que quieres grabar. Esc o clic derecho para cancelar.',
    shot: screenshots.selectArea,
  },
  {
    icon: 'record',
    title: 'Graba',
    text: 'Corrige el área con los tiradores, decide si quieres audio del sistema o micrófono y pulsa Grabar.',
    shot: screenshots.recordingToolbar,
  },
  {
    icon: 'film',
    title: 'Exporta MP4 o GIF',
    text: 'El formato activo se ve en la propia barra. Al terminar tienes un archivo listo para compartir.',
    shot: screenshots.recordingToolbarDetail,
  },
]

const active = ref(0)
const current = computed(() => steps[active.value]!)

/** Navegación con flechas entre pestañas (patrón WAI-ARIA tabs). */
function move(delta: number) {
  active.value = (active.value + delta + steps.length) % steps.length
  document.getElementById(`step-tab-${active.value}`)?.focus()
}
</script>
