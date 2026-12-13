import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { projects } from '../data/projects'
import styles from './Projects.module.css'

// Los destacados primero
const sorted = [...projects].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))

export function Projects() {
  return (
    <Section id="proyectos" title="Proyectos">
      <ul className={styles.grid}>
        {sorted.map((p) => (
          <li key={p.id}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
