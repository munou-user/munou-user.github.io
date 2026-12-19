// Escudo del Sacro Imperio Romano Germánico: águila bicéfala negra sobre campo dorado,
// con nimbos, corona imperial, espada y cetro en las garras, escudete en el pecho,
// plumaje grabado y doble borde. Los colores se adaptan a la paleta de la página
// mediante las variables --crest-* y --accent* de global.css.
// Se dibuja solo la mitad izquierda del águila y se espeja para que sea simétrica.

// Águila "pulcra": cada ala son plumas individuales (primarias, secundarias y coberteras)
// que nacen del hombro y se abren hacia arriba, como en la heráldica imperial.
// Las plumas llevan un filete claro para separarlas entre sí.
const primaries = 'M46.5 43.9Q36.7 26.5 22 23Q28 35.3 43.5 47ZM46.2 44.9Q32.9 29.6 17 29Q26.3 40 43.8 48.6ZM45.8 46Q30.5 33.5 14.5 36Q25.9 45 44.2 50.1ZM45.4 47.2Q29 38.1 14 44Q26.9 50.3 44.6 51.5ZM44.9 48.5Q28.2 43 15 52Q28.8 55.4 45.1 52.8ZM44.4 49.9Q28.1 48.2 17.5 60Q31.6 60.1 45.6 54ZM43.9 51.4Q29.2 53.3 22 67Q35.5 63.9 46.1 55.1Z'
const secondaries = 'M46.2 45.1Q39.2 31.1 27 31Q30.7 40.7 43.2 48.4ZM45.6 46Q35.9 35 24 39Q30.8 46.7 43.8 50.1ZM44.9 47.1Q33.7 39.5 23.5 47Q32.3 52.2 44.5 51.6ZM44.3 48.4Q32.8 44 25 54Q34.9 56.6 45.1 52.9ZM43.6 50Q32.5 49.1 28 61Q38.6 60.4 45.8 53.9Z'
const coverts = 'M45.6 45.9Q41.7 35.7 33 38Q34.6 44.4 43.2 48.9ZM44.8 46.8Q38.5 39.5 31.5 46Q36.2 50.5 44 50.6ZM43.8 48.1Q36.1 44.7 32.5 54Q39.6 55.3 45 51.9ZM43 49.9Q35.2 50.5 35 61Q43.3 58.3 45.8 52.7Z'
const tailFeathers = 'M47.3 79.5Q40.4 90.7 42 103Q49.9 93.6 50.7 80.5ZM47.3 79.8Q42.4 94.4 46 108Q52.3 95.4 50.7 80.2ZM47.3 80.1Q44.8 96.5 50.5 110.5Q54.8 96 50.7 79.9Z'
// Cuello curvo y cabeza con pico abierto hacia afuera
const neck = 'M47 52 C44 46 42 40 42 34 L36 33 C36 41 38 47 41 54 Z'
const head = 'M43 29 C43 24 38 22 35 24.5 L29 26.5 C30.5 27.2 32 27.4 33 27.6 L28 30 L34.5 30.6 C39 33 43 32 43 29 Z'
const tongue = 'M29.5 27.6 L33.5 28 M30 29.3 L34 29.3'
// Pata y garra roja con cuatro dedos abiertos
const leg = 'M45 74 C42 80 38.5 84 36.5 88'
const claw = 'M36.5 88 L29.5 90.5 M36.5 88 L30.5 95.5 M36.5 88 L36.5 97.5 M36.5 88 L43 95'

function Half() {
  return (
    <>
      <ellipse cx="38.5" cy="21" rx="6.5" ry="2.2" className="halo" />
      <path d={tailFeathers} className="plume" />
      <path d={primaries} className="plume" />
      <path d={secondaries} className="plume" />
      <path d={coverts} className="plume" />
      <path d={neck} className="eagle" />
      <path d={head} className="eagle" />
      <circle cx="37.2" cy="26.6" r="1.25" className="eyeball" />
      <circle cx="36.9" cy="26.6" r="0.55" className="pupil" />
      <path d={tongue} className="tongue" />
      <path d={leg} className="leg" />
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

      {/* Espada (izquierda) y cetro con orbe (derecha), sujetos por las garras */}
      <g>
        <path d="M28 72 V99" className="goldline" strokeWidth="1.6" />
        <path d="M23.5 92 H32.5" className="goldline" strokeWidth="1.6" />
        <path d="M28 70 L26.7 74 H29.3 Z" className="gold" />
      </g>
      <g>
        <path d="M72 76 V99" className="goldline" strokeWidth="1.6" />
        <circle cx="72" cy="72" r="3.3" className="gold" />
        <path d="M72 68.7 V66 M70.7 67.3 H73.3" className="goldline" strokeWidth="1" />
      </g>

      {/* Destello que cruza el escudo cada pocos segundos */}
      <g clipPath="url(#crestClip)">
        <g transform="skewX(-18)">
          <rect className="shine" x="-30" y="0" width="34" height="120" />
        </g>
      </g>
    </svg>
  )
}
