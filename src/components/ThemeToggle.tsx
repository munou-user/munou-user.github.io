import { useTheme } from '../hooks/useTheme'
import { useLanguage } from '../i18n/languageState'
import { Icon } from './Icon'
import styles from './ThemeToggle.module.css'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const { t } = useLanguage()
  const label = theme === 'dark' ? t.ui.themeToLight : t.ui.themeToDark
  return (
    <button type="button" className={styles.toggle} onClick={toggle} aria-label={label} title={label}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  )
}
