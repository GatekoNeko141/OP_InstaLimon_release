<template>
  <img
    :src="shot.src"
    :srcset="shot.srcSmall ? `${shot.srcSmall} 720w, ${shot.src} ${shot.width}w` : undefined"
    :sizes="shot.srcSmall ? sizes : undefined"
    :alt="shot.alt"
    :width="shot.width"
    :height="shot.height"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
    class="h-auto w-full"
  />
</template>

<script setup lang="ts">
import type { Screenshot } from '@/types'

withDefaults(defineProps<{ shot: Screenshot; eager?: boolean; sizes?: string }>(), {
  eager: false,
  sizes: '(min-width: 1024px) 50vw, 100vw',
})
</script>
