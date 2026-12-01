import type { GithubAsset, GithubRelease, NoteBlock, Release, ReleaseFile } from '@/types'

const REPO = 'GatekoNeko141/OP_InstaLimon_release'
const API_URL = `https://api.github.com/repos/${REPO}/releases`
const CACHE_TTL_MS = 10 * 60 * 1000

export const REPO_URL = `https://github.com/${REPO}`
export const RELEASES_URL = `${REPO_URL}/releases`

/**
 * Petición GET con caché en sessionStorage.
 * La API pública de GitHub permite 60 peticiones/hora por IP,
 * así que evitamos repetir llamadas al navegar entre páginas.
 */
async function fetchJson<T>(url: string): Promise<T> {
  const key = `gh-cache:${url}`
  try {
    const cached = sessionStorage.getItem(key)
    if (cached) {
      const { time, data } = JSON.parse(cached) as { time: number; data: T }
      if (Date.now() - time < CACHE_TTL_MS) return data
    }
  } catch {
    /* sessionStorage no disponible: seguimos sin caché */
  }

  const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (!response.ok) throw new Error(`GitHub API ${response.status}`)
  const data = (await response.json()) as T

  try {
    sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), data }))
  } catch {
    /* ignorar */
  }
  return data
}

/** Convierte el Markdown de la release en bloques simples (sin v-html). */
function parseNotes(body: string | null): NoteBlock[] {
  if (!body) return []
  const clean = (text: string) =>
    text
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/(\*\*|__|`|\*)/g, '')
      .trim()

  return body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !/^[-*_]{3,}$/.test(line)) // ignora separadores "---"
    .map((line): NoteBlock => {
      if (/^#{1,6}\s/.test(line)) return { type: 'heading', text: clean(line.replace(/^#+\s/, '')) }
      if (/^([-*+]|\d+\.)\s/.test(line)) return { type: 'item', text: clean(line.replace(/^([-*+]|\d+\.)\s/, '')) }
      return { type: 'text', text: clean(line) }
    })
    .filter((block) => block.text.length > 0)
}

/** Primer asset cuyo nombre termina en alguna de las extensiones dadas. */
function pickAsset(assets: GithubAsset[], extensions: string[]): ReleaseFile | null {
  const asset = assets.find((item) => extensions.some((ext) => item.name.toLowerCase().endsWith(ext)))
  return asset ? { url: asset.browser_download_url, name: asset.name, size: asset.size } : null
}

function normalize(release: GithubRelease): Release {
  return {
    version: release.tag_name,
    title: release.name || release.tag_name,
    date: release.published_at,
    notes: parseNotes(release.body),
    url: release.html_url,
    prerelease: release.prerelease,
    installer: pickAsset(release.assets, ['.exe', '.msi']),
    portable: pickAsset(release.assets, ['.zip']),
  }
}

let latestPromise: Promise<Release | null> | null = null
let allPromise: Promise<Release[]> | null = null

/** Última versión publicada. Devuelve null si aún no hay releases. */
export function getLatestRelease(): Promise<Release | null> {
  latestPromise ??= fetchJson<GithubRelease>(`${API_URL}/latest`)
    .then(normalize)
    .catch((error: unknown) => {
      latestPromise = null
      if (error instanceof Error && error.message.endsWith('404')) return null
      throw error
    })
  return latestPromise
}

/** Historial completo de versiones (sin borradores). */
export function getReleases(): Promise<Release[]> {
  allPromise ??= fetchJson<GithubRelease[]>(`${API_URL}?per_page=50`)
    .then((list) => list.filter((release) => !release.draft).map(normalize))
    .catch((error: unknown) => {
      allPromise = null
      throw error
    })
  return allPromise
}

export function formatDate(iso: string | null): string {
  if (!iso) return '—'
  return new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso))
}

export function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
