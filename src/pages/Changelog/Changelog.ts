import { onMounted, ref } from 'vue'
import { RELEASES_URL, formatDate, getReleases } from '@/services/releases'
import type { Release } from '@/types'

export function useChangelog() {
  const releases = ref<Release[]>([])
  const loading = ref(true)
  const error = ref(false)

  onMounted(async () => {
    try {
      releases.value = await getReleases()
    } catch {
      error.value = true
    } finally {
      loading.value = false
    }
  })

  return { releases, loading, error, RELEASES_URL, formatDate }
}
