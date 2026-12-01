<template>
  <footer class="border-t border-line bg-black/20">
    <div class="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
      <div class="lg:col-span-2">
        <AppLogo />
        <p class="mt-4 max-w-sm text-sm leading-relaxed text-muted">
          Selecciona, graba y exporta una parte de tu pantalla en segundos. Para Windows.
        </p>
        <a
          :href="REPO_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-5 inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
        >
          <UiIcon name="github" />
          GitHub Releases
        </a>
      </div>

      <nav v-for="column in columns" :key="column.title" :aria-label="column.title">
        <h2 class="text-sm font-semibold text-text">{{ column.title }}</h2>
        <ul class="mt-4 space-y-3">
          <li v-for="link in column.links" :key="link.to">
            <RouterLink :to="link.to" class="text-sm text-muted transition hover:text-primary">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="border-t border-line">
      <p class="container-page py-6 text-xs text-muted/80">
        © {{ year }} Insta Limon. Grabación y codificación con FFmpeg · Audio con NAudio. Windows es una marca de
        Microsoft Corporation.
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import AppLogo from './AppLogo.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import { REPO_URL } from '@/services/releases'

const year = new Date().getFullYear()

const columns = [
  {
    title: 'Producto',
    links: [
      { label: 'Características', to: '/#features' },
      { label: 'Galería', to: '/#gallery' },
      { label: 'Descargar', to: '/download' },
      { label: 'Changelog', to: '/changelog' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Preguntas frecuentes', to: '/#faq' },
      { label: 'Privacidad', to: '/privacy' },
    ],
  },
]
</script>
