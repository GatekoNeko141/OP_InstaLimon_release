<template>
  <div class="space-y-2 text-sm leading-relaxed text-muted">
    <template v-for="(note, index) in notes" :key="index">
      <component :is="headingTag" v-if="note.type === 'heading'" class="pt-2 font-semibold text-text">
        {{ note.text }}
      </component>
      <p v-else-if="note.type === 'item'" class="flex gap-2.5">
        <span class="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
        <span>{{ note.text }}</span>
      </p>
      <p v-else>{{ note.text }}</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { NoteBlock } from '@/types'

/** headingTag: nivel de encabezado según dónde se usen las notas (orden correcto de headings). */
withDefaults(defineProps<{ notes: NoteBlock[]; headingTag?: 'h3' | 'h4' }>(), { headingTag: 'h4' })
</script>
