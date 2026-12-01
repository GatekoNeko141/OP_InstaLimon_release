<template>
  <RouterLink v-if="to" :to="to" :class="classes"><slot /></RouterLink>
  <a
    v-else-if="href"
    :href="href"
    :class="classes"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
  <button v-else type="button" :class="classes"><slot /></button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'md' | 'lg'
    to?: RouteLocationRaw
    href?: string
  }>(),
  { variant: 'primary', size: 'md' },
)

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition duration-200 hover:-translate-y-0.5 active:translate-y-0',
  props.size === 'lg' ? 'px-6 py-3.5 text-base' : 'px-4 py-2.5 text-sm',
  {
    primary: 'bg-primary text-bg shadow-lg shadow-primary/25 hover:bg-primary-hover hover:shadow-primary/40',
    secondary: 'border border-line bg-card/70 text-text hover:border-primary/50 hover:bg-card',
    ghost: 'text-muted hover:bg-white/5 hover:text-text',
  }[props.variant],
])

const isExternal = computed(() => !!props.href && /^https?:/.test(props.href))
</script>
