<template>
  <section class="container-page max-w-3xl py-16 sm:py-24" aria-labelledby="changelog-title">
    <header class="animate-fade-up text-center">
      <p class="eyebrow">Changelog</p>
      <h1 id="changelog-title" class="heading mt-3 sm:text-5xl">Historial de versiones</h1>
      <p class="lead mt-4">Todas las novedades, mejoras y correcciones de Insta Limon.</p>
    </header>

    <div v-if="loading" class="mt-14 space-y-6" aria-busy="true" aria-label="Cargando versiones">
      <div v-for="n in 3" :key="n" class="h-40 animate-pulse rounded-2xl bg-card/60" />
    </div>

    <UiCard v-else-if="error || !releases.length" class="mt-14 text-center">
      <p class="text-muted">
        {{ error ? 'No hemos podido cargar el historial ahora mismo.' : 'Todavía no hay versiones publicadas.' }}
      </p>
      <UiButton :href="RELEASES_URL" class="mt-6">
        <UiIcon name="github" />
        Ver en GitHub Releases
      </UiButton>
    </UiCard>

    <ol v-else class="relative mt-14 border-l border-line pl-8">
      <li v-for="(release, index) in releases" :key="release.version" class="reveal relative pb-12 last:pb-0">
        <span
          aria-hidden="true"
          class="absolute top-1.5 -left-[2.4rem] size-4 rounded-full border-4 border-bg"
          :class="index === 0 ? 'bg-primary shadow-[0_0_0_4px_rgb(132_204_22/0.25)]' : 'bg-slate-500'"
        />
        <article>
          <header class="flex flex-wrap items-center gap-3">
            <h2 class="font-display text-2xl font-bold">{{ release.version }}</h2>
            <UiBadge v-if="index === 0">Última</UiBadge>
            <UiBadge v-if="release.prerelease" tone="warning">Pre-release</UiBadge>
            <time :datetime="release.date ?? undefined" class="text-sm text-muted">{{ formatDate(release.date) }}</time>
          </header>
          <p v-if="release.title !== release.version" class="mt-1 font-medium">{{ release.title }}</p>

          <UiCard class="mt-4">
            <ReleaseNotes v-if="release.notes.length" :notes="release.notes" heading-tag="h3" />
            <p v-else class="text-sm text-muted">Sin notas para esta versión.</p>
            <div class="mt-5 flex flex-wrap gap-3">
              <UiButton v-if="release.installer" :href="release.installer.url">
                <UiIcon name="download" />
                Instalador
              </UiButton>
              <UiButton v-if="release.portable" :href="release.portable.url" variant="secondary">
                <UiIcon name="download" />
                Portable
              </UiButton>
              <UiButton :href="release.url" variant="ghost">
                Ver en GitHub
                <UiIcon name="external" class="size-4" />
              </UiButton>
            </div>
          </UiCard>
        </article>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import UiBadge from '@/components/ui/UiBadge.vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiCard from '@/components/ui/UiCard.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import ReleaseNotes from '@/components/ui/ReleaseNotes.vue'
import { useChangelog } from './Changelog'

const { releases, loading, error, RELEASES_URL, formatDate } = useChangelog()
</script>
