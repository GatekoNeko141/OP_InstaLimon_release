<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
    :class="{
      primary: 'border-primary/30 bg-primary/10 text-lime-300',
      neutral: 'border-line bg-white/5 text-muted',
      warning: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    }[tone]"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'primary' | 'neutral' | 'warning' }>(), { tone: 'primary' })
</script>
