// Escudo del Sacro Imperio Romano Germánico: águila bicéfala negra sobre campo dorado,
// con nimbos, corona imperial, espada y cetro en las garras, escudete en el pecho,
// plumaje grabado y doble borde. Los colores se adaptan a la paleta de la página
// mediante las variables --crest-* y --accent* de global.css.
// Se dibuja solo la mitad izquierda del águila y se espeja para que sea simétrica.

const wing =
  'M48 45 C42 38 32 38 17 33 L13 38 L20 42 L12 47 L20 51 L14 57 L22 60 L17 67 L26 68 L23 75 L34 72 L37 80 L46 70 Z'
const neck = 'M47 47 C44 42 41 38 40 33 L35 33 C36 40 40 46 44 52 Z'
const head = 'M41 27 C41 22 35 20 32 24 L23 27 L33 30 C37 33 41 31 41 27 Z'
const tongue = 'M25 27.5 L31 27 M25 28.5 L30 29.5'
const claw = 'M43 78 L37 90 M37 90 L31 92 M37 90 L35 97 M37 90 L42 96'
// Plumas grabadas (líneas claras sobre el ala)
const feathers =
  'M44 44 C38 41 30 41 20 38 M44 50 C37 48 29 48 19 46 M43 56 C36 55 28 55 20 54 M42 62 C35 62 29 62 23 62 M40 68 C35 68 31 68 27 68 M38 74 C35 74 33 74 31 74'
// Cola en abanico
const tail = 'M44 82 L40 100 L46 96 L50 106 L50 82 Z'

function Half() {
  return (
    <>
      <ellipse cx="35" cy="16.5" rx="8" ry="2.6" className="halo" />
      <path d={wing} className="eagle" />
      <path d={neck} className="eagle" />
      <path d={head} className="eagle" />
      <circle cx="34" cy="25.2" r="0.9" className="eye" />
      <path d={feathers} className="feather" />
      <path d={tongue} className="tongue" />
      <path d={claw} className="claw" />
      <path d={tail} className="eagle" />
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
      style={{ display: 'block', overflow: 'visible' }}
    >
      <style>{`
        .halo { fill: none; stroke: var(--accent); stroke-width: 1.6; transform-box: fill-box; transform-origin: center; animation: crestGlow 5s ease-in-out infinite; }
        .eagle { fill: var(--crest-eagle); }
        .eye { fill: var(--crest-field); }
        .feather { fill: none; stroke: var(--crest-field); stroke-width: 0.9; stroke-linecap: round; opacity: 0.4; }
        .tongue, .claw { fill: none; stroke: var(--accent-2); stroke-width: 1.8; stroke-linecap: round; }
        .gold { fill: var(--accent-2); }
        .goldline { fill: none; stroke: var(--accent-2); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
        @keyframes crestGlow { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .halo { animation: none; } }
      `}</style>

      {/* Campo y doble borde */}
      <path
        d="M8 8 H92 V58 C92 90 70 108 50 116 C30 108 8 90 8 58 Z"
        fill="var(--crest-field)"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M13 13 H87 V57 C87 86 67 102 50 109 C33 102 13 86 13 57 Z"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="0.8"
        opacity="0.6"
      />

      <Half />
      <g transform="translate(100 0) scale(-1 1)">
        <Half />
      </g>

      {/* Cuerpo y escudete con cruz */}
      <path d="M44 48 L56 48 L58 82 L50 104 L42 82 Z" className="eagle" />
      <path
        d="M44.5 53 H55.5 V64 C55.5 69 53 72 50 74 C47 72 44.5 69 44.5 64 Z"
        fill="var(--crest-field)"
        stroke="var(--accent-2)"
        strokeWidth="1"
      />
      <path d="M50 55.5 V70 M46.5 59.5 H53.5" className="goldline" strokeWidth="1.3" />

      {/* Corona imperial (entre las dos cabezas) */}
      <path d="M41 21 L41 14 L45 17 L50 9 L55 17 L59 14 L59 21 Z" className="gold" />
      <path d="M41 21 H59" stroke="var(--crest-eagle)" strokeWidth="1.2" />
      <circle cx="50" cy="17.6" r="1.1" fill="var(--crest-eagle)" />
      <path d="M50 9 V3 M47.5 5.2 H52.5" className="goldline" strokeWidth="1.5" />

      {/* Espada (izquierda) y cetro con orbe (derecha), sujetos por las garras */}
      <g>
        <path d="M24 62 V96" className="goldline" strokeWidth="1.8" />
        <path d="M20 90 H28" className="goldline" strokeWidth="1.8" />
        <path d="M24 62 L22.6 66 H25.4 Z" className="gold" />
      </g>
      <g>
        <path d="M76 66 V96" className="goldline" strokeWidth="1.8" />
        <circle cx="76" cy="62" r="3.6" className="gold" />
        <path d="M76 58.4 V55.5 M74.6 57 H77.4" className="goldline" strokeWidth="1" />
      </g>
    </svg>
  )
}
