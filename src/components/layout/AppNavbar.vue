<template>
  <header class="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-lg">
    <nav class="container-page flex h-16 items-center justify-between gap-6" aria-label="Principal">
      <AppLogo />

      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-text"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <UiButton to="/download" class="hidden sm:inline-flex">
          <UiIcon name="download" />
          Descargar
        </UiButton>
        <button
          type="button"
          class="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-text lg:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? 'Cerrar menú' : 'Abrir menú'"
          @click="open = !open"
        >
          <UiIcon :name="open ? 'close' : 'menu'" />
        </button>
      </div>
    </nav>

    <div v-show="open" id="mobile-menu" class="animate-fade-in border-t border-line bg-bg lg:hidden">
      <ul class="container-page flex flex-col py-3">
        <li v-for="link in links" :key="link.to">
          <RouterLink :to="link.to" class="block rounded-lg px-3 py-3 text-muted hover:bg-white/5 hover:text-text">
            {{ link.label }}
          </RouterLink>
        </li>
        <li class="pt-2 sm:hidden">
          <UiButton to="/download" class="w-full">
            <UiIcon name="download" />
            Descargar para Windows
          </UiButton>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppLogo from './AppLogo.vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiIcon from '@/components/ui/UiIcon.vue'

const links = [
  { label: 'Cómo funciona', to: '/#showcase' },
  { label: 'Workflow', to: '/#workflow' },
  { label: 'Características', to: '/#features' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Changelog', to: '/changelog' },
]

const open = ref(false)
const route = useRoute()
watch(
  () => route.fullPath,
  () => (open.value = false),
)
</script>
