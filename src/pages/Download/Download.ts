import { onMounted, ref } from 'vue'
import { RELEASES_URL, formatDate, formatSize, getLatestRelease } from '@/services/releases'
import type { IconName, Release, ReleaseFile } from '@/types'

/**
 * Requisitos. Solo datos verificados en las notas de la release.
 * TODO(autor): confirmar versiones mínimas de Windows y arquitectura antes de concretarlas aquí.
 */
const requirements: { icon: IconName; label: string; value: string }[] = [
  { icon: 'windows', label: 'Sistema operativo', value: 'Windows' },
  { icon: 'feather', label: 'Dependencias', value: 'Ninguna: no requiere instalar .NET por separado' },
  { icon: 'volume', label: 'Audio', value: 'Opcional: micrófono para narrar' },
]

const techInfo: { label: string; value: string }[] = [
  { label: 'Vídeo', value: 'MP4 · H.264 · 30/60 FPS' },
  { label: 'GIF', value: 'Paleta optimizada' },
  { label: 'Audio', value: 'WASAPI (NAudio)' },
  { label: 'Volumen', value: 'Hasta 200 % con limitador' },
  { label: 'Codificación', value: 'FFmpeg (GPL v3)' },
  { label: 'Atajo por defecto', value: 'Ctrl + Alt + R' },
]

interface DownloadOption extends ReleaseFile {
  label: string
  description: string
  primary: boolean
}

/** Opciones de descarga disponibles en una release (instalador primero). */
function files(release: Release): DownloadOption[] {
  const options: DownloadOption[] = []
  if (release.installer) {
    options.push({
      ...release.installer,
      label: 'Instalador',
      description: 'Instala Insta Limon en tu equipo.',
      primary: true,
    })
  }
  if (release.portable) {
    options.push({
      ...release.portable,
      label: 'Portable',
      description: 'Extrae el .zip y ejecuta InstaLimon.exe. Sin instalación.',
      primary: !release.installer,
    })
  }
  return options
}

export function useDownload() {
  const release = ref<Release | null>(null)
  const loading = ref(true)
  const error = ref(false)

  onMounted(async () => {
    try {
      release.value = await getLatestRelease()
    } catch {
      error.value = true
    } finally {
      loading.value = false
    }
  })

  return { release, loading, error, requirements, techInfo, files, RELEASES_URL, formatDate, formatSize }
}
