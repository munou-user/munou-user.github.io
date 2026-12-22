import { Section } from '../components/Section'
import { useLanguage } from '../i18n/languageState'
import styles from './Education.module.css'

export function Education() {
  const { t } = useLanguage()
  return (
    <Section id="educacion" title={t.ui.educationTitle}>
      <ul className={styles.list}>
        {t.education.map((e) => (
          <li key={e.id} className={styles.item} data-reveal>
            <h3 className={styles.title}>{e.title}</h3>
            <p className={styles.status}>{e.status}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
