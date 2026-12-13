import portrait from '../assets/portrait.webp'
import { AnimatedName } from '../components/AnimatedName'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { cvUrl } from '../data/site'
import { useLanguage } from '../i18n/languageState'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useLanguage()
  const { profile, ui } = t
  return (
    <section id="inicio" className={styles.hero} aria-label={ui.heroAria}>
      <div className={styles.text}>
        <h1 className={styles.name}>
          <AnimatedName />
        </h1>
        <p className={styles.role}>{profile.role}</p>
        <p className={styles.motto} lang="la">
          {profile.motto}
        </p>
        <p className={styles.mottoTranslation}>“{profile.mottoTranslation}”</p>
        <div className={styles.actions}>
          <Button href={cvUrl} download>
            <Icon name="download" size={18} /> {ui.downloadCv}
          </Button>
          <Button href="#contacto" variant="ghost">
            {ui.contactMe}
          </Button>
        </div>
        <p className={styles.disclaimer}>{ui.cvDisclaimer}</p>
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
