import type { Project } from '../types'

// TODO: agrega tus proyectos reales. Si aún no tienes, este mismo portafolio es el primero.
export const projects: Project[] = [
  {
    id: 'portafolio',
    title: 'Este portafolio',
    description:
      'Landing page personal construida desde cero. Problema que resuelve, qué usé y qué aprendí: complétalo aquí.',
    technologies: ['React', 'TypeScript', 'Vite', 'CSS Modules'],
    repoUrl: 'https://github.com/',
    featured: true,
  },
  {
    id: 'proyecto-2',
    title: 'Proyecto de ejemplo',
    description: 'Descripción breve del proyecto, el problema que resuelve y tu rol en él.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com/',
  },
  {
    id: 'proyecto-3',
    title: 'Otro proyecto',
    description: 'Otra descripción de ejemplo. Reemplázala por un proyecto tuyo.',
    technologies: ['React', 'API REST'],
    repoUrl: 'https://github.com/',
  },
]
