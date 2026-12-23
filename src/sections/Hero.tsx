import portrait from '../assets/portrait.webp'
import portraitMobile from '../assets/portrait-mobile.webp'
import { AnimatedName } from '../components/AnimatedName'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { useLanguage } from '../i18n/languageState'
import styles from './Hero.module.css'

export function Hero() {
  const { t } = useLanguage()
  const { profile, ui } = t
  return (
    <div className={styles.stage}>
      <div className={styles.backdrop} aria-hidden="true" />
      <section id="inicio" className={styles.hero} aria-label={ui.heroAria}>
        <div className={styles.text}>
          <h1 className={styles.name}>
            <AnimatedName />
          </h1>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.motto} lang="la">
            {profile.motto}
          </p>
          <div className={styles.actions}>
            <Button href={ui.cvUrl} download>
              <Icon name="download" size={18} /> {ui.downloadCv}
            </Button>
            <Button href="#contacto" variant="ghost">
              {ui.contactMe}
            </Button>
          </div>
          <p className={styles.disclaimer}>{ui.cvDisclaimer}</p>
        </div>
        <div className={styles.frame}>
          <picture>
            {/* Copia liviana solo para pantallas de celular; el resto usa el original */}
            <source media="(max-width: 767px)" srcSet={portraitMobile} />
            <img
              className={styles.portrait}
              src={portrait}
              alt={profile.portraitAlt}
              width={836}
              height={1111}
              fetchPriority="high"
            />
          </picture>
        </div>
      </section>
    </div>
  )
}
