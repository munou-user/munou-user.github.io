import portrait from '../assets/portrait.webp'
import { Button } from '../components/Button'
import { profile } from '../data/profile'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-label="Presentación">
      <div className={styles.text}>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.role}>{profile.role}</p>
        <p className={styles.tagline}>{profile.tagline}</p>
        <div className={styles.actions}>
          <Button href="#proyectos">Ver proyectos</Button>
          <Button href="#contacto" variant="ghost">
            Contáctame
          </Button>
        </div>
      </div>
      <img
        className={styles.portrait}
        src={portrait}
        alt={profile.portraitAlt}
        width={836}
        height={1111}
        fetchPriority="high"
      />
    </section>
  )
}
