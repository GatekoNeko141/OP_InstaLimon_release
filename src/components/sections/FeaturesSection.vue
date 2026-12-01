<template>
  <section id="features" class="section bg-black/20" aria-labelledby="features-title">
    <div class="container-page">
      <UiSectionHeader
        id="features-title"
        eyebrow="Características"
        title="Lo que puedes hacer con Insta Limon"
        lead="Grabar justo lo que importa, con el formato y el sonido que necesitas."
      />

      <div class="flex flex-col gap-20 lg:gap-28">
        <article
          v-for="(feature, index) in highlights"
          :key="feature.title"
          class="reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div :class="index % 2 === 1 && 'lg:order-2'">
            <div class="flex flex-wrap gap-2">
              <UiBadge v-for="tag in feature.tags" :key="tag">{{ tag }}</UiBadge>
            </div>
            <h3 class="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">{{ feature.title }}</h3>
            <p class="lead mt-4 text-base">{{ feature.text }}</p>
            <ul class="mt-6 space-y-3">
              <li v-for="point in feature.points" :key="point" class="flex items-start gap-3 text-sm">
                <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <UiIcon name="check" class="size-3.5" />
                </span>
                {{ point }}
              </li>
            </ul>
          </div>

          <figure class="group relative">
            <div
              aria-hidden="true"
              class="absolute -inset-4 rounded-3xl bg-primary/10 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100"
            />
            <UiScreenshot
              :shot="feature.shot"
              class="screenshot-frame relative transition duration-500 group-hover:scale-[1.02]"
            />
          </figure>
        </article>
      </div>

      <ul class="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="extra in extras" :key="extra.title" class="reveal">
          <UiCard hover class="h-full">
            <span class="text-primary"><UiIcon :name="extra.icon" /></span>
            <h3 class="mt-4 font-semibold">{{ extra.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">{{ extra.text }}</p>
          </UiCard>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiBadge from '@/components/ui/UiBadge.vue'
import UiCard from '@/components/ui/UiCard.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import UiScreenshot from '@/components/ui/UiScreenshot.vue'
import UiSectionHeader from '@/components/ui/UiSectionHeader.vue'
import { screenshots } from '@/assets/images/screenshots'
import type { IconName, Screenshot } from '@/types'

/** Características principales, cada una apoyada en una captura real. */
const highlights: { tags: string[]; title: string; text: string; points: string[]; shot: Screenshot }[] = [
  {
    tags: ['Selección'],
    title: 'Graba exactamente lo que importa',
    text: 'Ves el tamaño en píxeles mientras arrastras y puedes bloquear la proporción para que el vídeo encaje donde lo vas a publicar.',
    points: [
      'Ancho × alto visibles mientras seleccionas',
      'Proporción Libre, 16:9, 9:16 o 1:1',
      'Tiradores para corregir el área',
    ],
    shot: screenshots.areaSelected,
  },
  {
    tags: ['MP4', 'GIF'],
    title: 'MP4 o GIF, según dónde lo compartas',
    text: 'MP4 cuando quieres calidad y sonido. GIF cuando quieres que se reproduzca solo en un chat, un ticket o una wiki.',
    points: ['MP4 en H.264 a 30 o 60 FPS', 'GIF con paleta personalizada', 'El formato activo se ve en la barra'],
    shot: screenshots.recordingToolbarDetail,
  },
  {
    tags: ['Audio del sistema', 'Micrófono'],
    title: 'Narra mientras enseñas',
    text: 'El audio del sistema y el micrófono se activan por separado: graba solo tu voz, solo el sonido del equipo o ambos.',
    points: ['Captura independiente de cada fuente', 'Volumen de hasta 200 %', 'Limitador para evitar la distorsión'],
    shot: screenshots.recordingToolbar,
  },
]

const extras: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'pen',
    title: 'Anotaciones en vivo',
    text: 'Marcos, flechas, líneas, trazo libre y texto. La barra de herramientas no sale en el vídeo.',
  },
  { icon: 'cursor', title: 'Marco móvil', text: 'Mueve el área desde su tirador sin detener la grabación.' },
  { icon: 'zap', title: 'Atajo configurable', text: 'Ctrl + Alt + R por defecto; cámbialo por el que prefieras.' },
  { icon: 'feather', title: 'Versión portable', text: 'Extrae el .zip y ejecuta InstaLimon.exe. Sin instalación.' },
]
</script>
