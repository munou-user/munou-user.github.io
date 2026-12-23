import { Icon } from '../components/Icon'
import { LazyWindmill } from '../components/LazyWindmill'
import { socialLinks } from '../data/social'
import { useLanguage } from '../i18n/languageState'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className={styles.footer}>
      <LazyWindmill />
      <div className={styles.bar}>
        <p>
          © {year} {t.profile.name}. {t.ui.footerRights}.
        </p>
        <ul className={styles.social}>
          {socialLinks.map((s) => (
            <li key={s.id}>
              <a href={s.url} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                <Icon name={s.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
