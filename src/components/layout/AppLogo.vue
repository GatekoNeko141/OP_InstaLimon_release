<template>
  <RouterLink to="/" class="flex items-center gap-2.5 font-display text-lg font-bold">
    <img :src="logo" alt="" width="32" height="32" class="size-8" />
    <span>Insta <span class="text-primary">Limon</span></span>
  </RouterLink>
</template>

<script setup lang="ts">
import logo from '@/assets/icons/logo.svg'
</script>
