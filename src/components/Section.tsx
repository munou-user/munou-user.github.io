import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

/**
 * Contenedor común de las secciones: ancla (id), título y ancho máximo.
 * Cada elemento marcado con `data-reveal` (y el título) aparece con su propia animación
 * justo cuando entra en pantalla al hacer scroll; los que entran a la vez se escalonan.
 * Valores de data-reveal: "up" (por defecto), "left", "right" y "group" (sus <li> aparecen en cascada).
 */
export function Section({ id, title, children }: SectionProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const targets = root.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement
            el.style.setProperty('--d', `${i * 130}ms`)
            el.dataset.in = 'true'
            observer.unobserve(el)
          })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      id={id}
      className={styles.section}
      aria-labelledby={`${id}-title`}
    >
      <div className={styles.inner}>
        <h2 id={`${id}-title`} className={styles.title} data-reveal="title">
          {title}
        </h2>
        <span className={styles.rule} aria-hidden="true" />
        {children}
      </div>
    </section>
  )
}
