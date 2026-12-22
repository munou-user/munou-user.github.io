import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

/** Contenedor común de las secciones: ancla (id), título y ancho máximo. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className={styles.section}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.inner}>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        <span className={styles.rule} aria-hidden="true" />
        {children}
      </div>
    </section>
  )
}
