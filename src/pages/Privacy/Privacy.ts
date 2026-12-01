/**
 * Contenido de la política de privacidad. Editar aquí, no en la vista.
 * Solo incluye hechos verificables: el código de esta web y las notas de la release.
 * TODO(autor): si la aplicación no usa red, ni telemetría, ni cuentas, decirlo aquí explícitamente.
 */
const lastUpdated = '30 de noviembre de 2026'

const sections: { title: string; paragraphs: string[] }[] = [
  {
    title: 'Resumen',
    paragraphs: [
      'Este sitio no usa cookies, analíticas ni rastreadores. Insta Limon es una aplicación de escritorio que graba y codifica en tu propio equipo.',
    ],
  },
  {
    title: 'La aplicación',
    paragraphs: [
      'La grabación y la codificación a MP4 o GIF se hacen localmente con FFmpeg, que se incluye en el paquete de la aplicación.',
      'El audio del sistema y el micrófono tienen cada uno su propio interruptor en la barra de grabación, así que decides qué se captura en cada grabación.',
    ],
  },
  {
    title: 'Este sitio web',
    paragraphs: [
      'Este sitio está alojado en GitHub Pages y no usa cookies, analíticas ni rastreadores propios.',
      'Para mostrar la última versión y el historial, tu navegador consulta directamente la API pública de GitHub. GitHub puede registrar datos técnicos de esa petición (como tu dirección IP) según su propia política de privacidad.',
      'Para no repetir peticiones, la respuesta se guarda durante 10 minutos en el almacenamiento de sesión de tu navegador, que se borra al cerrar la pestaña.',
    ],
  },
  {
    title: 'Descargas',
    paragraphs: [
      'Los instaladores se descargan desde GitHub Releases. Al descargarlos se aplica la política de privacidad de GitHub.',
    ],
  },
  {
    title: 'Cambios en esta política',
    paragraphs: ['Si esta política cambia, la nueva versión se publicará en esta página con su fecha de actualización.'],
  },
]

export function usePrivacy() {
  return {
    lastUpdated,
    sections,
    githubPrivacyUrl: 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement',
  }
}
