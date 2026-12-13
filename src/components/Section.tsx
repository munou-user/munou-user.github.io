import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'
import styles from './Section.module.css'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

/** Contenedor común de las secciones: ancla (id), título, ancho máximo y aparición suave al hacer scroll. */
export function Section({ id, title, children }: SectionProps) {
  const [ref, visible] = useReveal<HTMLElement>()
  return (
    <section
      ref={ref}
      id={id}
      className={`${styles.section} ${visible ? styles.visible : ''}`}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.inner}>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
