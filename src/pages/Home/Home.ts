import { onMounted, ref } from 'vue'
import { getLatestRelease } from '@/services/releases'
import type { Release } from '@/types'

/** Lógica de la página Home: solo necesita la última versión para Hero y CTA. */
export function useHome() {
  const latest = ref<Release | null>(null)

  onMounted(async () => {
    try {
      latest.value = await getLatestRelease()
    } catch {
      // Sin conexión o límite de la API: la página funciona igual sin versión.
      latest.value = null
    }
  })

  return { latest }
}
