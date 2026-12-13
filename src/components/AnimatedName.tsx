import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/languageState'
import styles from './AnimatedName.module.css'

// Ciclo del nombre: se muestra "Andrés Jiménez" y, cada 30 s, se transforma en
// "Munou 無能" durante 3 s. Cambia estas constantes para ajustar los tiempos.
const FIRST_DELAY_MS = 5_000 // primera transformación, poco después de cargar la página
const REAL_MS = 27_000 // tiempo mostrando el nombre real
const ALIAS_MS = 3_000 // tiempo mostrando el alias

/** Nombre con transformación "ninja" (desvanecimiento con desenfoque) hacia el alias. */
export function AnimatedName() {
  const { t } = useLanguage()
  const { name, alias, aliasKanji } = t.profile
  const [showAlias, setShowAlias] = useState(false)

  useEffect(() => {
    let timer = 0
    const schedule = (delay: number) => {
      timer = window.setTimeout(() => {
        setShowAlias(true)
        timer = window.setTimeout(() => {
          setShowAlias(false)
          schedule(REAL_MS)
        }, ALIAS_MS)
      }, delay)
    }
    schedule(FIRST_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <span className={styles.wrap} data-alias={showAlias}>
      {/* El nombre accesible es siempre el real; el alias es solo decorativo */}
      <span className={styles.real}>{name}</span>
      <span className={styles.alias} aria-hidden="true">
        {alias} <span className={styles.kanji}>{aliasKanji}</span>
      </span>
    </span>
  )
}
