import { Button } from '../components/Button'
import { Section } from '../components/Section'
import { useLanguage } from '../i18n/languageState'
import styles from './About.module.css'

export function About() {
  const { t } = useLanguage()
  return (
    <Section id="sobre-mi" title={t.ui.aboutTitle}>
      <div className={styles.body}>
        <div className={styles.text} data-reveal="left">
          {t.profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <aside className={styles.aside} data-reveal="right">
          <h3>{t.ui.aboutAsideTitle}</h3>
          <p>{t.ui.aboutAsideText}</p>
          <Button href="#contacto" variant="ghost">
            {t.ui.contactMe}
          </Button>
        </aside>
      </div>
    </Section>
  )
}
