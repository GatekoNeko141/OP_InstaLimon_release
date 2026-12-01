<template>
  <section class="section" aria-labelledby="cta-title">
    <div class="container-page">
      <div
        class="reveal relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-card to-primary/10 px-6 py-14 text-center sm:px-12 sm:py-20"
      >
        <div
          aria-hidden="true"
          class="animate-glow absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
        />

        <div class="relative">
          <UiBadge v-if="release">
            <UiIcon name="tag" class="size-3.5" />
            {{ release.version }} · {{ formatDate(release.date) }}
          </UiBadge>
          <h2 id="cta-title" class="heading mx-auto mt-5 max-w-2xl sm:text-5xl">
            Tu próxima grabación empieza con <span class="text-gradient">Ctrl + Alt + R</span>
          </h2>
          <p class="lead mx-auto mt-5 max-w-xl">
            Descarga Insta Limon para Windows: instalador o versión portable, sin dependencias aparte.
          </p>

          <div class="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <UiButton v-if="release?.installer" :href="release.installer.url" size="lg">
              <UiIcon name="download" />
              Descargar {{ release.version }}
            </UiButton>
            <UiButton v-else to="/download" size="lg">
              <UiIcon name="download" />
              Descargar para Windows
            </UiButton>
            <UiButton to="/download" variant="secondary" size="lg">Ver opciones y requisitos</UiButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiBadge from '@/components/ui/UiBadge.vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import { formatDate } from '@/services/releases'
import type { Release } from '@/types'

defineProps<{ release: Release | null }>()
</script>
