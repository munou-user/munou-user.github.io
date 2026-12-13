import type { Skill, SkillCategory } from '../types'

export const skillCategoryLabels: Record<SkillCategory, string> = {
  frontend: 'Front end',
  tools: 'Herramientas',
  backend: 'Backend',
}

// TODO: ajusta a lo que realmente sabes usar.
export const skills: Skill[] = [
  { name: 'HTML', category: 'frontend' },
  { name: 'CSS', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'React', category: 'frontend' },
  { name: 'Vite', category: 'tools' },
  { name: 'Git', category: 'tools' },
  { name: 'GitHub', category: 'tools' },
  { name: 'npm', category: 'tools' },
]
