export interface Profile {
  name: string
  role: string
  tagline: string
  about: string[]
  email: string
  location: string
  cvUrl?: string
  portraitAlt: string
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  demoUrl?: string
  repoUrl?: string
  featured?: boolean
}

export type SkillCategory = 'frontend' | 'tools' | 'backend'

export interface Skill {
  name: string
  category: SkillCategory
}

export type SocialId = 'github' | 'linkedin' | 'email'

export interface SocialLink {
  id: SocialId
  label: string
  url: string
}

export interface NavItem {
  id: string
  label: string
}
