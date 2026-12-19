// Papillon d'Evoubap inspiré du Grand Mars changeant (Apatura iris) : ailes brun sombre à reflet violet,
// bande blanche qui traverse les deux ailes, ocelles orangés. Même dessin que public/evoubap-logos/evoubap-icon.svg.
// Repère 200 x 200, corps centré sur x = 100. Les ailes battent quand `flapping` est vrai (classe .evoubap-wings).

const FORE =
  'M104 89 C120 62 150 35 178 28 C184 27 188 32 186 38 Q184 44 183 48 Q182 55 180 58 Q179 66 176 70 Q175 78 172 82 Q171 90 166 100 C150 104 124 106 106 104 Z'
const HIND =
  'M105 103 C124 98 150 98 167 103 Q174 108 171 114 Q177 120 172 127 Q177 134 170 140 Q172 148 165 152 Q165 160 157 161 Q153 168 145 166 Q139 172 132 169 Q124 171 118 164 C110 158 106 150 104 140 Z'

const VEIN = { stroke: '#0c0710', strokeOpacity: 0.5, strokeWidth: 0.8, strokeLinecap: 'round' as const, fill: 'none' }
const CREAM = '#efe8dc'
const AMBER = '#d98f2b'

function Wing({ p }: { p: string }) {
  return (
    <g>
      <g clipPath={`url(#${p}-hind-clip)`}>
        <use href={`#${p}-hind`} fill={`url(#${p}-base)`} />
        <use href={`#${p}-hind`} fill={`url(#${p}-sheen-hind)`} />
        <path d="M128 100 L143 100 C139 117 129 136 117 154 L107 147 C116 133 124 117 128 100 Z" fill={CREAM} />
        <g {...VEIN}>
          <path d="M106 106 Q140 103 168 108" />
          <path d="M106 108 Q140 115 172 127" />
          <path d="M106 110 Q138 126 167 148" />
          <path d="M105 113 Q128 136 150 166" />
          <path d="M105 116 Q118 142 130 170" />
        </g>
        <circle cx="153" cy="146" r="5.6" fill={AMBER} />
        <circle cx="153" cy="146" r="3.7" fill="#120b14" />
        <circle cx="152.1" cy="145.1" r="1.2" fill="#a68aec" />
        <use href={`#${p}-hind`} stroke="#120a10" strokeWidth="7" />
        <g fill="#cfc3d6" fillOpacity="0.85">
          <circle cx="168" cy="118" r="1.1" />
          <circle cx="168" cy="132" r="1.1" />
          <circle cx="164" cy="146" r="1.1" />
          <circle cx="156" cy="157" r="1.1" />
          <circle cx="144" cy="163" r="1.1" />
          <circle cx="132" cy="165" r="1.1" />
        </g>
      </g>

      <g clipPath={`url(#${p}-fore-clip)`}>
        <use href={`#${p}-fore`} fill={`url(#${p}-base)`} />
        <use href={`#${p}-fore`} fill={`url(#${p}-sheen-fore)`} />
        <g {...VEIN}>
          <path d="M106 92 Q140 54 182 30" />
          <path d="M106 95 Q146 63 186 42" />
          <path d="M106 97 Q150 75 182 60" />
          <path d="M106 99 Q152 87 176 80" />
          <path d="M106 101 Q146 98 170 97" />
        </g>
        <g fill={CREAM}>
          <path d="M141 50 Q148 46 153 50 Q150 57 143 59 Q139 55 141 50 Z" />
          <path d="M147 62 Q154 59 158 63 Q155 69 149 71 Q145 67 147 62 Z" />
          <path d="M139 73 Q148 70 153 75 Q149 83 141 85 Q136 80 139 73 Z" />
          <path d="M131 87 Q141 84 147 89 Q144 98 134 100 Q128 95 131 87 Z" />
          <circle cx="170" cy="41" r="1.9" />
          <circle cx="173" cy="49" r="1.5" />
        </g>
        <circle cx="163" cy="87" r="3.4" fill={AMBER} />
        <circle cx="163" cy="87" r="2.2" fill="#120b14" />
        <use href={`#${p}-fore`} stroke="#120a10" strokeWidth="6" />
      </g>
    </g>
  )
}

export default function EvoubapButterfly({ flapping = false, idPrefix = 'evb' }: { flapping?: boolean; idPrefix?: string }) {
  const p = idPrefix
  return (
    <g>
      <defs>
        <path id={`${p}-fore`} d={FORE} />
        <path id={`${p}-hind`} d={HIND} />
        <clipPath id={`${p}-fore-clip`}><path d={FORE} /></clipPath>
        <clipPath id={`${p}-hind-clip`}><path d={HIND} /></clipPath>
        <radialGradient id={`${p}-base`} cx="104" cy="98" r="88" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3b2532" />
          <stop offset="0.6" stopColor="#2a1a22" />
          <stop offset="1" stopColor="#1b1116" />
        </radialGradient>
        <radialGradient id={`${p}-sheen-fore`} cx="128" cy="72" r="62" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9a63f0" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#6a36c4" stopOpacity="0.7" />
          <stop offset="1" stopColor="#4b0082" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}-sheen-hind`} cx="124" cy="118" r="52" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8d58ea" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#5e2fb6" stopOpacity="0.6" />
          <stop offset="1" stopColor="#4b0082" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#120a10" />
          <stop offset="0.45" stopColor="#4a3846" />
          <stop offset="1" stopColor="#120a10" />
        </linearGradient>
        <filter id={`${p}-scales`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={2} seed={7} result="noise" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0.05  0 0 0 0 0.03  0 0 0 0 0.06  0 0 0 0.9 -0.3"
            result="specks"
          />
          <feComposite in="specks" in2="SourceGraphic" operator="in" result="grain" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="grain" />
          </feMerge>
        </filter>
      </defs>

      <g className={`evoubap-wings${flapping ? ' is-flapping' : ''}`} filter={`url(#${p}-scales)`}>
        <Wing p={p} />
        <g transform="translate(200 0) scale(-1 1)">
          <Wing p={p} />
        </g>
      </g>

      {/* Antennes à massue */}
      <path d="M98.5 79 C94 64 88 50 81 38" stroke="#1a1020" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M101.5 79 C106 64 112 50 119 38" stroke="#1a1020" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <ellipse cx="80.6" cy="37" rx="1.9" ry="3.2" transform="rotate(-30 80.6 37)" fill="#1a1020" />
      <ellipse cx="119.4" cy="37" rx="1.9" ry="3.2" transform="rotate(30 119.4 37)" fill="#1a1020" />
      {/* Tête, thorax, abdomen segmenté */}
      <circle cx="100" cy="83" r="4.4" fill="#1a1020" />
      <circle cx="98.4" cy="82" r="1.1" fill="#4a3846" />
      <circle cx="101.6" cy="82" r="1.1" fill="#4a3846" />
      <ellipse cx="100" cy="98" rx="5.8" ry="13" fill={`url(#${p}-body)`} />
      <ellipse cx="100" cy="127" rx="4.1" ry="22" fill={`url(#${p}-body)`} />
      <g stroke="#0a060c" strokeWidth="0.7" strokeOpacity="0.7" fill="none">
        <path d="M96.4 113 Q100 114.6 103.6 113" />
        <path d="M96 120 Q100 121.6 104 120" />
        <path d="M96 127 Q100 128.6 104 127" />
        <path d="M96.2 134 Q100 135.6 103.8 134" />
        <path d="M97 141 Q100 142.4 103 141" />
      </g>
    </g>
  )
}
