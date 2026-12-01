import type { Screenshot } from '@/types'
import selectArea from './select-area.webp'
import selectArea720 from './select-area-720.webp'
import areaSelected from './area-selected.webp'
import areaSelected720 from './area-selected-720.webp'
import recordingToolbar from './recording-toolbar.webp'
import recordingToolbar720 from './recording-toolbar-720.webp'
import recordingToolbarDetail from './recording-toolbar-detail.webp'
import workflowHint from './workflow-hint.webp'
import workflowSize from './workflow-size.webp'
import workflowHandles from './workflow-handles.webp'

/**
 * Capturas reales del producto. Única fuente de imágenes de la landing.
 * Origen: Screenshot_1..3.png en la raíz del proyecto (Windows 11).
 * Para añadir una nueva: copiar el .webp aquí y registrarlo en este objeto.
 */
export const screenshots = {
  selectArea: {
    src: selectArea,
    srcSmall: selectArea720,
    alt: 'Pantalla atenuada de Insta Limon con la guía "Arrastra para seleccionar el área a grabar · Esc o clic derecho para cancelar"',
    title: 'Selección del área',
    caption: 'Al pulsar el atajo, la pantalla se atenúa y aparece la guía.',
    width: 1435,
    height: 1028,
  },
  areaSelected: {
    src: areaSelected,
    srcSmall: areaSelected720,
    alt: 'Área seleccionada con borde violeta y la etiqueta de tamaño 1136 × 778 píxeles',
    title: 'Tamaño en píxeles',
    caption: 'Mientras arrastras, una etiqueta muestra el ancho y el alto del área.',
    width: 1435,
    height: 1028,
  },
  recordingToolbar: {
    src: recordingToolbar,
    srcSmall: recordingToolbar720,
    alt: 'Área seleccionada con tiradores de ajuste y la barra de Insta Limon: Grabar, MP4, Libre, audio del sistema, micrófono y cerrar',
    title: 'Área lista para grabar',
    caption: 'Tiradores para ajustar el área y la barra de grabación junto a la selección.',
    width: 1435,
    height: 1028,
  },
  recordingToolbarDetail: {
    src: recordingToolbarDetail,
    alt: 'Detalle ampliado de la barra de grabación: botón Grabar, formato MP4, proporción Libre, audio del sistema, micrófono y cerrar',
    title: 'Barra de grabación (detalle)',
    caption: 'Recorte ampliado: grabar, formato, proporción, audio del sistema y micrófono.',
    width: 744,
    height: 132,
  },
  workflowHint: {
    src: workflowHint,
    alt: 'Guía en pantalla: "Arrastra para seleccionar el área a grabar · Esc o clic derecho para cancelar"',
    title: 'Guía de selección',
    caption: 'Recorte ampliado de la guía que aparece al iniciar.',
    width: 1000,
    height: 113,
  },
  workflowSize: {
    src: workflowSize,
    alt: 'Esquina del área seleccionada con la etiqueta de tamaño 1136 × 778',
    title: 'Etiqueta de tamaño',
    caption: 'Recorte ampliado de la etiqueta de tamaño.',
    width: 880,
    height: 500,
  },
  workflowHandles: {
    src: workflowHandles,
    alt: 'Borde superior del área seleccionada con los tiradores de ajuste en el centro y en la esquina',
    title: 'Tiradores de ajuste',
    caption: 'Recorte ampliado de los tiradores del área.',
    width: 1000,
    height: 329,
  },
} satisfies Record<string, Screenshot>

/** Imágenes de la galería, en el orden del flujo de uso. */
export const gallery: Screenshot[] = [
  screenshots.selectArea,
  screenshots.areaSelected,
  screenshots.recordingToolbar,
  screenshots.recordingToolbarDetail,
]
