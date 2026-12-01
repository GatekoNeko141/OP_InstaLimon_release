<template>
  <component
    :is="as"
    class="rounded-2xl border border-line bg-card/60 p-6 backdrop-blur-sm"
    :class="hover && 'transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5'"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ hover?: boolean; as?: string }>(), { hover: false, as: 'div' })
</script>
