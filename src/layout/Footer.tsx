import { Icon } from '../components/Icon'
import { profile } from '../data/profile'
import { socialLinks } from '../data/social'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        © {year} {profile.name}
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
    </footer>
  )
}
