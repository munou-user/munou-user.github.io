import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon'
import { CrestMotto } from '../components/CrestMotto'
import { ImperialCrest } from '../components/ImperialCrest'
import { LanguageToggle } from '../components/LanguageToggle'
import { ThemeToggle } from '../components/ThemeToggle'
import { useActiveSection } from '../hooks/useActiveSection'
import { useLanguage } from '../i18n/languageState'
import styles from './Navbar.module.css'

// Los ids son los mismos en todos los idiomas (son las anclas de la página)
const ids = ['inicio', 'sobre-mi', 'proyectos', 'habilidades', 'contacto']

export function Navbar() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  // Cerrar el menú móvil con Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a href="#inicio" className={styles.brand} aria-label={t.profile.name}>
          <ImperialCrest size={34} />
          <CrestMotto />
        </a>

        <nav aria-label={t.ui.mainNav} className={`${styles.nav} ${open ? styles.open : ''}`}>
          <ul>
            {t.nav.slice(1).map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? styles.active : undefined}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className={styles.burger}
            aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}
