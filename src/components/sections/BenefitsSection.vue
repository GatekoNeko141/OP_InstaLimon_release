<template>
  <section class="section" aria-labelledby="benefits-title">
    <div class="container-page">
      <UiSectionHeader
        id="benefits-title"
        eyebrow="Beneficios"
        title="Menos pasos entre ver algo y compartirlo"
        lead="Para enseñar un error, explicar un paso o mandar una demo sin grabar la pantalla entera."
      />

      <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="benefit in benefits" :key="benefit.title" class="reveal">
          <UiCard hover class="h-full">
            <div class="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <UiIcon :name="benefit.icon" />
            </div>
            <h3 class="mt-5 text-lg font-semibold">{{ benefit.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ benefit.text }}</p>
          </UiCard>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiCard from '@/components/ui/UiCard.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import UiSectionHeader from '@/components/ui/UiSectionHeader.vue'
import type { IconName } from '@/types'

const benefits: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'zap',
    title: 'Empiezas desde cualquier ventana',
    text: 'Ctrl + Alt + R (configurable) abre la selección al instante. Insta Limon espera junto al reloj de Windows.',
  },
  {
    icon: 'cursor',
    title: 'Todo junto al área',
    text: 'Formato, proporción y audio están en una barra pegada a la selección, no en una ventana aparte.',
  },
  {
    icon: 'film',
    title: 'Un archivo listo para enviar',
    text: 'MP4 para vídeo con sonido, GIF para que se reproduzca solo en un chat o un ticket.',
  },
  {
    icon: 'feather',
    title: 'Nada más que instalar',
    text: 'No necesita .NET ni otras dependencias aparte. La versión portable funciona sin instalación.',
  },
]
</script>
