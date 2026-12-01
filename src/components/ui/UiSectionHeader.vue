<template>
  <header class="reveal mx-auto mb-14 max-w-2xl text-center">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h2 :id="id" class="heading mt-3">{{ title }}</h2>
    <p v-if="lead" class="lead mt-4">{{ lead }}</p>
  </header>
</template>

<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; lead?: string; id?: string }>()
</script>
