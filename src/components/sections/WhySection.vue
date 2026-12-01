<template>
  <section class="section bg-black/20" aria-labelledby="why-title">
    <div class="container-page">
      <UiSectionHeader
        id="why-title"
        eyebrow="¿Por qué Insta Limon?"
        title="Todo lo necesario para grabar, narrar y compartir"
        lead="Las funciones de la versión actual, explicadas por lo que te aportan."
      />

      <div class="reveal mx-auto max-w-3xl overflow-hidden rounded-2xl border border-line bg-card/60">
        <table class="w-full text-left text-sm">
          <caption class="sr-only">
            Características incluidas en Insta Limon
          </caption>
          <thead class="border-b border-line bg-white/[0.03] text-xs tracking-wider text-muted uppercase">
            <tr>
              <th scope="col" class="px-5 py-4 font-semibold">Característica</th>
              <th scope="col" class="hidden px-5 py-4 font-semibold sm:table-cell">Qué te aporta</th>
              <th scope="col" class="px-5 py-4 text-center font-semibold whitespace-nowrap text-primary">Insta Limon</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-line">
            <tr v-for="row in rows" :key="row.feature" class="transition hover:bg-white/[0.03]">
              <th scope="row" class="px-5 py-4 font-semibold">
                <span class="flex items-center gap-3">
                  <span class="text-primary"><UiIcon :name="row.icon" /></span>
                  {{ row.feature }}
                </span>
                <!-- En móvil el beneficio va bajo el nombre -->
                <span class="mt-1 block pl-8 text-xs font-normal text-muted sm:hidden">{{ row.benefit }}</span>
              </th>
              <td class="hidden px-5 py-4 text-muted sm:table-cell">{{ row.benefit }}</td>
              <td class="px-5 py-4 text-center">
                <span class="inline-grid size-7 place-items-center rounded-full bg-primary text-bg">
                  <UiIcon name="check" class="size-4" />
                  <span class="sr-only">Incluido</span>
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiIcon from '@/components/ui/UiIcon.vue'
import UiSectionHeader from '@/components/ui/UiSectionHeader.vue'
import type { IconName } from '@/types'

const rows: { icon: IconName; feature: string; benefit: string }[] = [
  { icon: 'film', feature: 'MP4', benefit: 'H.264 a 30 o 60 FPS, un formato que reproduce casi cualquier dispositivo.' },
  { icon: 'gif', feature: 'GIF', benefit: 'Se reproduce solo, sin pulsar play, en chats, tickets y documentación.' },
  { icon: 'volume', feature: 'Audio del sistema', benefit: 'El sonido de lo que se reproduce en tu equipo.' },
  { icon: 'mic', feature: 'Micrófono', benefit: 'Tu voz, para explicar mientras grabas.' },
  { icon: 'pen', feature: 'Anotaciones', benefit: 'Flechas, marcos y texto en vivo; la barra no aparece en el vídeo.' },
  { icon: 'feather', feature: 'Ligero', benefit: 'Sin dependencias que instalar y con versión portable.' },
]
</script>
