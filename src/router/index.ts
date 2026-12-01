import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home/Home.vue'
import Download from '@/pages/Download/Download.vue'
import Changelog from '@/pages/Changelog/Changelog.vue'
import Privacy from '@/pages/Privacy/Privacy.vue'

const SITE_URL = 'https://gatekoneko141.github.io/OP_InstaLimon_release'

declare module 'vue-router' {
  interface RouteMeta {
    title: string
    description: string
  }
}

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: {
        title: 'Insta Limon — Selecciona, graba y exporta en segundos',
        description:
          'Grabador de pantalla ligero para Windows. Pulsa Ctrl + Alt + R, selecciona un área, graba con audio del sistema o micrófono y exporta a MP4 o GIF.',
      },
    },
    {
      path: '/download',
      name: 'download',
      component: Download,
      meta: {
        title: 'Descargar Insta Limon para Windows',
        description: 'Descarga la última versión de Insta Limon: requisitos, notas de la versión e información técnica.',
      },
    },
    {
      path: '/changelog',
      name: 'changelog',
      component: Changelog,
      meta: {
        title: 'Changelog — Insta Limon',
        description: 'Historial de versiones y novedades de Insta Limon.',
      },
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: Privacy,
      meta: {
        title: 'Privacidad — Insta Limon',
        description: 'Política de privacidad de Insta Limon y de este sitio web.',
      },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    return { top: 0 }
  },
})

/** Actualiza title, description, canonical y Open Graph en cada navegación. */
router.afterEach((to) => {
  const url = SITE_URL + (to.path === '/' ? '/' : to.path)
  document.title = to.meta.title

  const set = (selector: string, attr: string, value: string) =>
    document.head.querySelector(selector)?.setAttribute(attr, value)

  set('meta[name="description"]', 'content', to.meta.description)
  set('meta[property="og:title"]', 'content', to.meta.title)
  set('meta[property="og:description"]', 'content', to.meta.description)
  set('meta[property="og:url"]', 'content', url)
  set('meta[name="twitter:title"]', 'content', to.meta.title)
  set('meta[name="twitter:description"]', 'content', to.meta.description)
  set('link[rel="canonical"]', 'href', url)
})
