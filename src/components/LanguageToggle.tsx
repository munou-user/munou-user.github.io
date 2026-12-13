import { useLanguage } from '../i18n/languageState'
import styles from './LanguageToggle.module.css'

export function LanguageToggle() {
  const { t, toggle } = useLanguage()
  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label={t.ui.switchLang}
      title={t.ui.switchLang}
    >
      {t.ui.switchLangShort}
    </button>
  )
}
