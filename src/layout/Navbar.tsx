import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon'
import { ThemeToggle } from '../components/ThemeToggle'
import { navItems } from '../data/social'
import { useActiveSection } from '../hooks/useActiveSection'
import { profile } from '../data/profile'
import styles from './Navbar.module.css'

const ids = navItems.map((n) => n.id)

export function Navbar() {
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
        <a href="#inicio" className={styles.brand}>
          {profile.name}
        </a>

        <nav aria-label="Principal" className={`${styles.nav} ${open ? styles.open : ''}`}>
          <ul>
            {navItems.slice(1).map((item) => (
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
          <ThemeToggle />
          <button
            type="button"
            className={styles.burger}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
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
