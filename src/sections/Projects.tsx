import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { useLanguage } from '../i18n/languageState'
import styles from './Projects.module.css'

export function Projects() {
  const { t } = useLanguage()
  // Los destacados primero; los marcados como hidden no se muestran
  const sorted = t.projects
    .filter((p) => !p.hidden)
    .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
  return (
    <Section id="proyectos" title={t.ui.projectsTitle}>
      <ul className={styles.grid}>
        {sorted.map((p) => (
          <li key={p.id} data-reveal>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
