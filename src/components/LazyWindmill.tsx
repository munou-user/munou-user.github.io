import { Suspense, lazy, useEffect, useRef, useState } from 'react'

const WindmillGame = lazy(() => import('./WindmillGame').then((m) => ({ default: m.WindmillGame })))

/** En celular, el minijuego se descarga recién al acercarse al pie de página. */
export function LazyWindmill() {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(() => !window.matchMedia('(max-width: 767px)').matches)

  useEffect(() => {
    const el = ref.current
    if (show || !el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setShow(true)
      },
      { rootMargin: '600px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [show])

  // El hueco reservado tiene la proporción de la escena, para que nada salte al cargar
  const placeholder = <div ref={ref} style={{ aspectRatio: '10 / 3' }} />
  return show ? (
    <Suspense fallback={placeholder}>
      <WindmillGame />
    </Suspense>
  ) : (
    placeholder
  )
}
