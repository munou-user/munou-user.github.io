import type { Project } from '../types'
import { Icon } from './Icon'
import { Tag } from './Tag'
import styles from './ProjectCard.module.css'

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, technologies, demoUrl, repoUrl } = project
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.tags} aria-label="Tecnologías">
        {technologies.map((t) => (
          <Tag key={t} label={t} />
        ))}
      </ul>
      <div className={styles.links}>
        {demoUrl && (
          <a href={demoUrl} target="_blank" rel="noopener noreferrer">
            Demo <Icon name="arrow-up-right" size={16} />
          </a>
        )}
        {repoUrl && (
          <a href={repoUrl} target="_blank" rel="noopener noreferrer">
            Código <Icon name="github" size={16} />
          </a>
        )}
      </div>
    </article>
  )
}
