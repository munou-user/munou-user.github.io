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
  /** Traducción del lema, en letra pequeña. */
  mottoTranslation: string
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
}

export type SkillCategory = 'development' | 'operations' | 'languages'

export interface Skill {
  name: string
  category: SkillCategory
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
}

export interface Content {
  ui: UiText
  profile: Profile
  nav: NavItem[]
  projects: Project[]
  skills: Skill[]
  skillCategoryLabels: Record<SkillCategory, string>
  meta: { title: string; description: string }
}
