<template>
  <section id="faq" class="section bg-black/20" aria-labelledby="faq-title">
    <div class="container-page max-w-3xl">
      <UiSectionHeader id="faq-title" eyebrow="FAQ" title="Preguntas frecuentes" />

      <div class="flex flex-col gap-3">
        <details
          v-for="faq in faqs"
          :key="faq.q"
          class="reveal group rounded-2xl border border-line bg-card/50 transition open:border-primary/40 open:bg-card"
        >
          <summary
            class="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden"
          >
            {{ faq.q }}
            <span class="text-muted transition duration-300 group-open:rotate-180 group-open:text-primary">
              <UiIcon name="chevron" />
            </span>
          </summary>
          <p class="px-5 pb-5 text-sm leading-relaxed text-muted">{{ faq.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import UiIcon from '@/components/ui/UiIcon.vue'
import UiSectionHeader from '@/components/ui/UiSectionHeader.vue'

/** Respuestas basadas solo en las capturas y en las notas de la release. */
const faqs = [
  {
    q: '¿Cómo empiezo una grabación?',
    a: 'Pulsa Ctrl + Alt + R, arrastra para seleccionar el área y pulsa “Grabar” en la barra que aparece junto a la selección.',
  },
  {
    q: '¿Puedo cambiar el atajo de teclado?',
    a: 'Sí. Ctrl + Alt + R es el atajo por defecto y se puede configurar.',
  },
  {
    q: '¿Puedo fijar una proporción concreta?',
    a: 'Sí: Libre, 16:9, 9:16 o 1:1. Sirve para vídeos horizontales, verticales o cuadrados.',
  },
  {
    q: '¿Puedo cancelar la selección?',
    a: 'Sí. Pulsa Esc o haz clic derecho mientras seleccionas el área.',
  },
  {
    q: '¿En qué formatos puedo exportar?',
    a: 'MP4 (H.264 a 30 o 60 FPS) y GIF con paleta optimizada.',
  },
  {
    q: '¿Graba el sonido?',
    a: 'Sí. El audio del sistema y el micrófono se capturan de forma independiente, con volumen de hasta 200 % y un limitador que evita la distorsión.',
  },
  {
    q: '¿Puedo dibujar mientras grabo?',
    a: 'Sí: marcos, flechas, líneas, trazo libre y texto. La barra de herramientas no aparece en el vídeo.',
  },
  {
    q: '¿Necesito instalar algo más?',
    a: 'No. No hace falta instalar .NET ni otras dependencias por separado. Hay instalador y versión portable: esta última solo hay que extraerla y ejecutar InstaLimon.exe.',
  },
  {
    q: '¿Dónde encuentro las nuevas versiones?',
    a: 'Se publican en GitHub Releases. Las verás también en la página de Descarga y en el Changelog de este sitio.',
  },
]
</script>
