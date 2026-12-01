/** Respuesta (parcial) de la API de GitHub Releases. */
export interface GithubAsset {
  name: string
  size: number
  download_count: number
  browser_download_url: string
}

export interface GithubRelease {
  id: number
  tag_name: string
  name: string | null
  body: string | null
  html_url: string
  published_at: string | null
  draft: boolean
  prerelease: boolean
  assets: GithubAsset[]
}

/** Bloque de texto ya normalizado a partir del Markdown de la release. */
export interface NoteBlock {
  type: 'heading' | 'item' | 'text'
  text: string
}

/** Release normalizada que consume la interfaz. */
export interface Release {
  version: string
  title: string
  date: string | null
  notes: NoteBlock[]
  url: string
  prerelease: boolean
  /** Instalador (.exe/.msi) y versión portable (.zip), si existen. */
  installer: ReleaseFile | null
  portable: ReleaseFile | null
}

export interface ReleaseFile {
  url: string
  name: string
  size: number
}

export interface Screenshot {
  src: string
  /** Variante de 720 px de ancho para pantallas pequeñas (srcset). */
  srcSmall?: string
  alt: string
  title: string
  caption: string
  width: number
  height: number
}

export type IconName =
  | 'download'
  | 'record'
  | 'film'
  | 'gif'
  | 'volume'
  | 'mic'
  | 'pen'
  | 'zap'
  | 'feather'
  | 'crop'
  | 'check'
  | 'chevron'
  | 'github'
  | 'windows'
  | 'menu'
  | 'close'
  | 'arrow'
  | 'cpu'
  | 'shield'
  | 'calendar'
  | 'tag'
  | 'external'
  | 'cursor'
  | 'sparkles'
