<template>
  <section class="relative overflow-hidden" aria-labelledby="download-title">
    <div aria-hidden="true" class="absolute -top-40 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

    <div class="container-page relative py-16 sm:py-24">
      <header class="animate-fade-up mx-auto max-w-2xl text-center">
        <p class="eyebrow">Descarga</p>
        <h1 id="download-title" class="heading mt-3 sm:text-5xl">Descargar Insta Limon</h1>
        <p class="lead mt-4">Instalador o versión portable. Siempre la última versión publicada en GitHub.</p>
      </header>

      <div class="mt-14 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <!-- Última versión -->
        <UiCard class="animate-fade-up p-8 [animation-delay:100ms]">
          <div v-if="loading" class="animate-pulse space-y-4" aria-busy="true" aria-label="Cargando versión">
            <div class="h-6 w-32 rounded bg-white/10" />
            <div class="h-10 w-64 rounded bg-white/10" />
            <div class="h-12 w-56 rounded-xl bg-white/10" />
          </div>

          <template v-else-if="release">
            <div class="flex flex-wrap items-center gap-2">
              <UiBadge>Última versión</UiBadge>
              <UiBadge v-if="release.prerelease" tone="warning">Pre-release</UiBadge>
            </div>
            <h2 class="mt-4 font-display text-3xl font-bold">{{ release.title }}</h2>
            <dl class="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <div class="flex items-center gap-2">
                <UiIcon name="tag" class="size-4" />
                <dt class="sr-only">Versión</dt>
                <dd>{{ release.version }}</dd>
              </div>
              <div class="flex items-center gap-2">
                <UiIcon name="calendar" class="size-4" />
                <dt class="sr-only">Fecha</dt>
                <dd>{{ formatDate(release.date) }}</dd>
              </div>
            </dl>

            <ul class="mt-8 grid gap-4 sm:grid-cols-2">
              <li v-for="file in files(release)" :key="file.name">
                <a
                  :href="file.url"
                  class="group flex h-full flex-col rounded-2xl border p-5 transition duration-300 hover:-translate-y-1"
                  :class="
                    file.primary
                      ? 'border-primary/50 bg-primary/10 hover:shadow-xl hover:shadow-primary/15'
                      : 'border-line bg-white/[0.03] hover:border-primary/40'
                  "
                >
                  <span class="flex items-center justify-between gap-3">
                    <span class="font-semibold">{{ file.label }}</span>
                    <span
                      class="grid size-9 place-items-center rounded-xl transition"
                      :class="file.primary ? 'bg-primary text-bg' : 'bg-white/5 text-primary group-hover:bg-primary group-hover:text-bg'"
                    >
                      <UiIcon name="download" />
                    </span>
                  </span>
                  <span class="mt-2 text-sm text-muted">{{ file.description }}</span>
                  <span class="mt-4 text-xs break-all text-muted/80">{{ file.name }} · {{ formatSize(file.size) }}</span>
                </a>
              </li>
            </ul>

            <UiButton :href="release.url" variant="ghost" class="mt-4">
              <UiIcon name="github" />
              Ver release en GitHub
            </UiButton>

            <div v-if="release.notes.length" class="mt-10 border-t border-line pt-8">
              <h3 class="font-semibold">Novedades de esta versión</h3>
              <ReleaseNotes :notes="release.notes" class="mt-4" />
            </div>
          </template>

          <div v-else class="text-center">
            <p class="text-muted">
              {{
                error
                  ? 'No hemos podido consultar la última versión ahora mismo.'
                  : 'Todavía no hay versiones publicadas.'
              }}
            </p>
            <UiButton :href="RELEASES_URL" size="lg" class="mt-6">
              <UiIcon name="github" />
              Ir a GitHub Releases
            </UiButton>
          </div>
        </UiCard>

        <!-- Requisitos e información técnica -->
        <div class="animate-fade-up flex flex-col gap-6 [animation-delay:200ms]">
          <UiCard>
            <h2 class="font-semibold">Requisitos</h2>
            <ul class="mt-5 space-y-4">
              <li v-for="item in requirements" :key="item.label" class="flex gap-3">
                <span class="mt-0.5 text-primary"><UiIcon :name="item.icon" /></span>
                <span>
                  <span class="block text-xs text-muted">{{ item.label }}</span>
                  <span class="text-sm font-medium">{{ item.value }}</span>
                </span>
              </li>
            </ul>
          </UiCard>

          <UiCard>
            <h2 class="font-semibold">Información técnica</h2>
            <dl class="mt-5 divide-y divide-line text-sm">
              <div v-for="item in techInfo" :key="item.label" class="flex justify-between gap-4 py-2.5">
                <dt class="text-muted">{{ item.label }}</dt>
                <dd class="text-right font-medium">{{ item.value }}</dd>
              </div>
            </dl>
          </UiCard>
        </div>
      </div>

      <figure class="reveal mx-auto mt-16 max-w-xl">
        <img
          :src="shot.src"
          :alt="shot.alt"
          :width="shot.width"
          :height="shot.height"
          loading="lazy"
          class="h-auto w-full rounded-xl shadow-2xl ring-1 shadow-black/50 ring-white/10"
        />
        <figcaption class="mt-3 text-center text-sm text-muted">{{ shot.caption }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiBadge from '@/components/ui/UiBadge.vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiCard from '@/components/ui/UiCard.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import ReleaseNotes from '@/components/ui/ReleaseNotes.vue'
import { screenshots } from '@/assets/images/screenshots'
import { useDownload } from './Download'

const { release, loading, error, requirements, techInfo, files, RELEASES_URL, formatDate, formatSize } = useDownload()
const shot = screenshots.recordingToolbarDetail
</script>
