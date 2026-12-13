import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { profile } from '../data/profile'
import styles from './About.module.css'

export function About() {
  return (
    <Section id="sobre-mi" title="Sobre mí">
      <div className={styles.body}>
        <div className={styles.text}>
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <aside className={styles.aside}>
          <h3>Hablemos</h3>
          <p>Estoy abierto a nuevas oportunidades y colaboraciones.</p>
          <Button href="#contacto" variant="ghost">
            Contáctame
          </Button>
        </aside>
      </div>
    </Section>
  )
}
