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
      style={{
        display: 'block',
        overflow: 'visible',
        // Resplandor dorado alrededor del escudo para darle presencia
        filter: 'drop-shadow(0 0 7px rgba(232, 184, 88, 0.55)) drop-shadow(0 2px 3px rgba(0, 0, 0, 0.45))',
      }}
    >
      <style>{`
        .halo { fill: none; stroke: url(#crestGold); stroke-width: 1.5; transform-box: fill-box; transform-origin: center; animation: crestGlow 5s ease-in-out infinite; }
        .eagle { fill: var(--crest-eagle); }
        .eye { fill: var(--crest-field); }
        .feather { fill: none; stroke: var(--crest-field); stroke-width: 0.9; stroke-linecap: round; opacity: 0.4; }
        .plume { fill: var(--crest-eagle); stroke: var(--crest-field); stroke-width: 0.4; stroke-opacity: 0.32; stroke-linejoin: round; }
        .eyeball { fill: #f6e7b4; }
        .pupil { fill: var(--crest-eagle); }
        .leg { fill: none; stroke: var(--crest-eagle); stroke-width: 4; stroke-linecap: round; }
        .tongue, .claw { fill: none; stroke: var(--accent-2); stroke-width: 1.8; stroke-linecap: round; }
        .gold { fill: url(#crestGold); }
        .goldline { fill: none; stroke: url(#crestGold); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
        .shine { fill: url(#crestShine); transform: translateX(-140px); animation: crestShine 7s ease-in-out 1.5s infinite; }
        @keyframes crestShine { 0%, 55% { transform: translateX(-140px); } 85%, 100% { transform: translateX(140px); } }
        @keyframes crestGlow { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .halo, .shine { animation: none; } .shine { display: none; } }
      `}</style>

      <defs>
        <linearGradient id="crestGold" gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="90" y2="120">
          <stop offset="0" stopColor="#fbe7a1" />
          <stop offset="0.45" stopColor="#e2b04a" />
          <stop offset="1" stopColor="#a8741f" />
        </linearGradient>
        <linearGradient id="crestField" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="color-mix(in srgb, var(--crest-field) 70%, #fff)" />
          <stop offset="1" stopColor="color-mix(in srgb, var(--crest-field) 80%, #d9a441)" />
        </linearGradient>
        <linearGradient id="crestShine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="crestClip">
          <path d="M8 8 H92 V58 C92 90 70 108 50 116 C30 108 8 90 8 58 Z" />
        </clipPath>
      </defs>

      {/* Campo y doble borde */}
      <path
        d="M8 8 H92 V58 C92 90 70 108 50 116 C30 108 8 90 8 58 Z"
        fill="url(#crestField)"
        stroke="url(#crestGold)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M13 13 H87 V57 C87 86 67 102 50 109 C33 102 13 86 13 57 Z"
        fill="none"
        stroke="url(#crestGold)"
        strokeWidth="1"
        opacity="0.9"
      />

      <Half />
      <g transform="translate(100 0) scale(-1 1)">
        <Half />
      </g>

      {/* Cuerpo y escudete con cruz */}
      <path d="M43 47 L57 47 C60 58 59 70 55 80 L50 90 L45 80 C41 70 40 58 43 47 Z" className="eagle" />
      <path
        d="M44.5 52 H55.5 V63 C55.5 68 53 71 50 73 C47 71 44.5 68 44.5 63 Z"
        fill="var(--crest-field)"
        stroke="var(--accent-2)"
        strokeWidth="1"
      />
      <path d="M50 54.5 V69 M46.5 58.5 H53.5" className="goldline" strokeWidth="1.3" />

      {/* Corona imperial (entre las dos cabezas) */}
      <path d="M44 22 L44 15 L47 17.5 L50 10 L53 17.5 L56 15 L56 22 Z" className="gold" />
      <path d="M44 22 H56" stroke="var(--crest-eagle)" strokeWidth="1.2" />
      <circle cx="50" cy="18.6" r="1" fill="var(--crest-eagle)" />
      <path d="M50 10 V4 M47.5 6.2 H52.5" className="goldline" strokeWidth="1.5" />


      {/* Destello que cruza el escudo cada pocos segundos */}
      <g clipPath="url(#crestClip)">
        <g transform="skewX(-18)">
          <rect className="shine" x="-30" y="0" width="34" height="120" />
        </g>
      </g>
    </svg>
  )
}
