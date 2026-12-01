<template>
  <section class="container-page max-w-3xl py-16 sm:py-24" aria-labelledby="privacy-title">
    <header class="animate-fade-up text-center">
      <span class="mx-auto grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
        <UiIcon name="shield" class="size-6" />
      </span>
      <h1 id="privacy-title" class="heading mt-5 sm:text-5xl">Política de privacidad</h1>
      <p class="mt-4 text-sm text-muted">Última actualización: {{ lastUpdated }}</p>
    </header>

    <UiCard class="animate-fade-up mt-12 p-8 [animation-delay:100ms] sm:p-10">
      <article class="space-y-10">
        <section v-for="section in sections" :key="section.title">
          <h2 class="text-xl font-semibold">{{ section.title }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph" class="mt-3 leading-relaxed text-muted">
            {{ paragraph }}
          </p>
        </section>

        <p class="border-t border-line pt-8 text-sm text-muted">
          Consulta también la
          <a :href="githubPrivacyUrl" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline">
            declaración de privacidad de GitHub</a
          >.
        </p>
      </article>
    </UiCard>
  </section>
</template>

<script setup lang="ts">
import UiCard from '@/components/ui/UiCard.vue'
import UiIcon from '@/components/ui/UiIcon.vue'
import { usePrivacy } from './Privacy'

const { lastUpdated, sections, githubPrivacyUrl } = usePrivacy()
</script>
