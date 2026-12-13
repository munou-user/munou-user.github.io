// Escudo del Sacro Imperio Romano Germánico: águila bicéfala (negra sobre campo dorado,
// con lenguas y garras rojas y un nimbo sobre cada cabeza). Los colores se adaptan a la
// paleta de la página mediante las variables --crest-* de global.css.
// Se dibuja solo la mitad izquierda y se espeja para que el águila sea simétrica.

const wing =
  'M48 45 C42 38 32 38 17 33 L13 38 L20 42 L12 47 L20 51 L14 57 L22 60 L17 67 L26 68 L23 75 L34 72 L37 80 L46 70 Z'
const neck = 'M47 47 C44 42 41 38 40 33 L35 33 C36 40 40 46 44 52 Z'
const head = 'M41 27 C41 22 35 20 32 24 L23 27 L33 30 C37 33 41 31 41 27 Z'
const tongue = 'M25 27.5 L31 27 M25 28.5 L30 29.5'
const claw = 'M43 78 L37 90 M37 90 L31 92 M37 90 L35 97 M37 90 L42 96'

function Half() {
  return (
    <>
      <ellipse cx="35" cy="16.5" rx="8" ry="2.6" className="halo" />
      <path d={wing} className="eagle" />
      <path d={neck} className="eagle" />
      <path d={head} className="eagle" />
      <path d={tongue} className="tongue" />
      <path d={claw} className="claw" />
    </>
  )
}

export function ImperialCrest({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 100 120"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block' }}
    >
      <style>{`
        .halo { fill: none; stroke: var(--accent); stroke-width: 1.6; }
        .eagle { fill: var(--crest-eagle); }
        .tongue, .claw { fill: none; stroke: var(--accent-2); stroke-width: 1.8; stroke-linecap: round; }
      `}</style>
      <path
        d="M8 8 H92 V58 C92 90 70 108 50 116 C30 108 8 90 8 58 Z"
        fill="var(--crest-field)"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <Half />
      <g transform="translate(100 0) scale(-1 1)">
        <Half />
      </g>
      <path d="M44 48 L56 48 L58 82 L50 104 L42 82 Z" className="eagle" style={{ fill: 'var(--crest-eagle)' }} />
      <path d="M50 52 V98 M46 60 L50 66 L54 60" fill="none" stroke="var(--crest-field)" strokeWidth="0.9" opacity="0.5" />
    </svg>
  )
}
