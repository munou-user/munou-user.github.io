import type { KeyboardEvent, PointerEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/languageState'
import { createGame } from './windmillEngine'
import type { Game, GameEvent } from './windmillEngine'
import styles from './WindmillGame.module.css'

/** Minijuego del pie de página (ver windmillEngine.ts para la lógica y el dibujo). */
export function WindmillGame() {
  const { t } = useLanguage()
  const { game: ui } = t.ui
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const gameRef = useRef<Game | null>(null)
  const [announce, setAnnounce] = useState<GameEvent | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    // Sin contadores a la vista: el juego se explica solo. El estado se ignora aquí.
    const game = createGame(canvas, () => undefined, setAnnounce)
    gameRef.current = game
    return () => {
      game.destroy()
      gameRef.current = null
    }
  }, [])

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    gameRef.current?.moveTo((e.clientX - rect.left) / rect.width)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLCanvasElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      gameRef.current?.goToMill()
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      gameRef.current?.goToWarehouse()
    }
  }

  return (
    <>
      <div className={styles.scene}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          tabIndex={0}
          aria-label={`${ui.label}. ${ui.hint}`}
          onPointerDown={onPointerDown}
          onKeyDown={onKeyDown}
        />
      </div>
      <p className="visually-hidden" role="status">
        {announce === 'celebrate' ? ui.done : ''}
      </p>
    </>
  )
}
