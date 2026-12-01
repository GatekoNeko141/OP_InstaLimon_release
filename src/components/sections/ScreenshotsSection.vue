<template>
  <section id="gallery" class="section" aria-labelledby="gallery-title">
    <div class="container-page">
      <UiSectionHeader
        id="gallery-title"
        eyebrow="Galería"
        title="Capturas reales de la aplicación"
        lead="Pulsa una imagen para verla a tamaño completo."
      />

      <!-- Mobile: carrusel táctil con scroll-snap · Desktop: grid -->
      <ul
        class="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0"
        aria-label="Capturas de Insta Limon"
      >
        <li v-for="shot in gallery" :key="shot.title" class="w-[85%] shrink-0 snap-center md:w-auto">
          <button
            type="button"
            class="group block h-full w-full overflow-hidden rounded-2xl border border-line bg-card text-left transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
            @click="open(shot)"
          >
            <div class="grid aspect-[16/10] place-items-center overflow-hidden bg-bg">
              <UiScreenshot
                :shot="shot"
                sizes="(min-width: 768px) 50vw, 85vw"
                class="h-full! object-contain transition duration-500 group-hover:scale-105"
              />
            </div>
            <div class="p-5">
              <h3 class="font-semibold"><span class="sr-only">Ampliar: </span>{{ shot.title }}</h3>
              <p class="mt-1 text-sm text-muted">{{ shot.caption }}</p>
            </div>
          </button>
        </li>
      </ul>
      <p class="mt-2 text-center text-xs text-muted md:hidden" aria-hidden="true">Desliza para ver más →</p>
    </div>

    <dialog
      ref="dialog"
      class="m-auto max-h-[92vh] w-[min(96vw,80rem)] overflow-visible bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      aria-label="Visor de capturas"
      @click="onBackdrop"
      @close="selected = null"
    >
      <figure v-if="selected" class="animate-fade-in relative">
        <button
          type="button"
          class="absolute -top-12 right-0 rounded-lg bg-card p-2 text-text hover:bg-primary hover:text-bg"
          aria-label="Cerrar visor"
          @click="close"
        >
          <UiIcon name="close" />
        </button>
        <img
          :src="selected.src"
          :alt="selected.alt"
          :width="selected.width"
          :height="selected.height"
          class="mx-auto h-auto max-h-[80vh] w-auto rounded-xl ring-1 ring-white/10"
        />
        <figcaption class="mt-3 text-center text-sm text-muted">{{ selected.caption }}</figcaption>
      </figure>
    </dialog>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import UiScreenshot from '@/components/ui/UiScreenshot.vue'
import UiSectionHeader from '@/components/ui/UiSectionHeader.vue'
import { gallery } from '@/assets/images/screenshots'
import type { Screenshot } from '@/types'

const dialog = ref<HTMLDialogElement | null>(null)
const selected = ref<Screenshot | null>(null)

function open(shot: Screenshot) {
  selected.value = shot
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

/** Cierra el visor al hacer clic fuera de la imagen. */
function onBackdrop(event: MouseEvent) {
  if (event.target === dialog.value) close()
}
</script>
