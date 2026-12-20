import { Section } from '../components/Section'
import { useLanguage } from '../i18n/languageState'
import styles from './Experience.module.css'

export function Experience() {
  const { t } = useLanguage()
  return (
    <Section id="experiencia" title={t.ui.experienceTitle}>
      <ol className={styles.list}>
        {t.experience.map((job) => (
          <li key={job.id} className={styles.job} data-reveal>
            <div className={styles.head}>
              <h3 className={styles.company}>{job.company}</h3>
              <p className={styles.period}>{job.period}</p>
            </div>
            <p className={styles.role}>{job.role}</p>
            <ul className={styles.bullets}>
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
