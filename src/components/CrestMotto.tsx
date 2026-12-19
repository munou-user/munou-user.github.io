import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/languageState'
import styles from './CrestMotto.module.css'

// Proverbio alemán antiguo que dignifica el trabajo: "Arbeit adelt" (el trabajo ennoblece).
// Se escribe letra a letra, se mantiene SHOW_MS y se desvanece; vuelve tras HIDE_MS.
const TEXT = 'Arbeit adelt'
const SHOW_MS = 10_000
const HIDE_MS = 20_000

export function CrestMotto() {
  const { lang } = useLanguage()
  const [visible, setVisible] = useState(true)
  const [cycle, setCycle] = useState(0)
  const meaning = lang === 'es' ? 'El trabajo ennoblece' : 'Work ennobles'

  useEffect(() => {
    let timer = 0
    const show = () => {
      setCycle((c) => c + 1) // reinicia la escritura letra a letra
      setVisible(true)
      timer = window.setTimeout(hide, SHOW_MS)
    }
    const hide = () => {
      setVisible(false)
      timer = window.setTimeout(show, HIDE_MS)
    }
    timer = window.setTimeout(hide, SHOW_MS)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <span className={styles.motto} data-visible={visible} lang="de" title={meaning}>
      <span className={styles.sr}>
        {TEXT} ({meaning})
      </span>
      <span key={cycle} aria-hidden="true" className={styles.letters}>
        {TEXT.split('').map((ch, i) => (
          <span key={i} className={styles.letter} style={{ animationDelay: `${i * 90}ms` }}>
            {ch === ' ' ? ' ' : ch}
          </span>
        ))}
      </span>
    </span>
  )
}
