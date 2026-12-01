<template>
  <!-- Sección discreta a propósito: la web vende el beneficio, no la tecnología. -->
  <section class="py-16 sm:py-20" aria-labelledby="tech-title">
    <div class="container-page max-w-4xl">
      <div class="reveal text-center">
        <p class="eyebrow">Tecnologías</p>
        <h2 id="tech-title" class="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          Formatos estándar y audio limpio
        </h2>
      </div>

      <ul class="mt-10 grid gap-4 sm:grid-cols-2">
        <li v-for="tech in technologies" :key="tech.name" class="reveal">
          <UiCard class="flex h-full gap-4 p-5">
            <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-white/5 text-primary">
              <UiIcon :name="tech.icon" />
            </span>
            <div>
              <h3 class="font-semibold">{{ tech.benefit }}</h3>
              <p class="mt-1 text-sm leading-relaxed text-muted">
                {{ tech.text }}
                <a
                  :href="tech.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-medium whitespace-nowrap text-primary hover:underline"
                  >{{ tech.name }}<span class="sr-only"> (sitio oficial, se abre en una pestaña nueva)</span></a
                >.
              </p>
            </div>
          </UiCard>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiCard from '@/components/ui/UiCard.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import type { IconName } from '@/types'

const technologies: { icon: IconName; benefit: string; text: string; name: string; url: string }[] = [
  {
    icon: 'film',
    benefit: 'MP4 y GIF, formatos estándar',
    text: 'La codificación a MP4 (H.264) y GIF la hace',
    name: 'FFmpeg',
    url: 'https://ffmpeg.org',
  },
  {
    icon: 'volume',
    benefit: 'Sistema y micrófono, cada uno por su lado',
    text: 'La captura de audio vía WASAPI la hace',
    name: 'NAudio',
    url: 'https://github.com/naudio/NAudio',
  },
]
</script>
