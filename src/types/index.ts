export type Lang = 'es' | 'en'

export interface Profile {
  /** Nombre real que se muestra en la web. */
  name: string
  /** Alias que aparece en la animación del nombre. */
  alias: string
  /** Kanji que acompaña al alias. */
  aliasKanji: string
  role: string
  /** Lema (frase principal del Hero). */
  motto: string
  about: string[]
  location: string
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
  /** true = no se muestra en la web (los datos se conservan para poder reactivarlo). */
  hidden?: boolean
}

/** Nivel de dominio (o idiomas): agrupa las habilidades en la sección Habilidades. */
export type SkillCategory = 'proficient' | 'working' | 'basic' | 'soft' | 'languages'

export interface Skill {
  name: string
  category: SkillCategory
}

export interface Experience {
  id: string
  company: string
  role: string
  /** Periodo, ya formateado para el idioma (p. ej. "Sep. 2024 — Mar. 2026"). */
  period: string
  /** Logros y responsabilidades, una frase por elemento. */
  bullets: string[]
}

export interface Education {
  id: string
  title: string
  /** Estado y avance (p. ej. "En pausa · 50 % cursado"). */
  status: string
}

export type SocialId = 'github' | 'linkedin'

export interface SocialLink {
  id: SocialId
  label: string
  url: string
}

export interface NavItem {
  id: string
  label: string
}

/** Textos de la interfaz que cambian según el idioma. */
export interface UiText {
  skipLink: string
  heroAria: string
  downloadCv: string
  contactMe: string
  aboutTitle: string
  aboutAsideTitle: string
  aboutAsideText: string
  experienceTitle: string
  educationTitle: string
  projectsTitle: string
  technologiesLabel: string
  demo: string
  code: string
  skillsTitle: string
  contactTitle: string
  contactLead: string
  form: {
    name: string
    email: string
    message: string
    send: string
    sending: string
    sent: string
    error: string
    unavailable: string
    required: string
  }
  themeToLight: string
  themeToDark: string
  openMenu: string
  closeMenu: string
  mainNav: string
  switchLang: string
  switchLangShort: string
  footerRights: string
  cvDisclaimer: string
  /** Ruta del CV público en el idioma de la página (dentro de /public). */
  cvUrl: string
  game: {
    label: string
    /** Solo para lectores de pantalla (no se muestra): cómo se juega. */
    hint: string
    done: string
  }
}

export interface Content {
  ui: UiText
  profile: Profile
  nav: NavItem[]
  experience: Experience[]
  education: Education[]
  projects: Project[]
  skills: Skill[]
  skillCategoryLabels: Record<SkillCategory, string>
  meta: { title: string; description: string }
}
