'use client'

import { useId } from 'react'
import type { AiProject } from '../../data/aiProjects'
import { projetPoules } from '../../data/projetPoules'
import type { Language } from '../../contexts/LanguageContext'

// « Ce que l'IA voit » : pour chaque projet, un schéma de la sortie du modèle
// (cadres de détection, points du squelette, carte de chaleur, prévision…),
// dessiné au trait sur un fond d'écran de surveillance.

export const INK = '#1b1530'
const STRAW = '#f3ecd6'
export const OK = '#1f9d55'
export const WATCH = '#c27c0e'
const FAINT = 'rgba(243, 236, 214, 0.28)'

function Tag({ x, y, text, color, anchor = 'start' }: { x: number; y: number; text: string; color: string; anchor?: 'start' | 'end' }) {
  const w = text.length * 5.4 + 10
  const left = anchor === 'end' ? x - w : x
  return (
    <g>
      <rect x={left} y={y - 13} width={w} height={14} fill={color} />
      <text x={left + 5} y={y - 3} fontSize="9.5" fontWeight="600" fill="#fff">
        {text}
      </text>
    </g>
  )
}

function Box({ x, y, w, h, color }: { x: number; y: number; w: number; h: number; color: string }) {
  return <rect x={x} y={y} width={w} height={h} fill="none" stroke={color} strokeWidth="2" />
}

function Manioc({ labels }: { labels: string[] }) {
  const lobes = [-72, -48, -24, 0, 24, 48, 72]
  return (
    <>
      <line x1="160" y1="160" x2="160" y2="196" stroke={STRAW} strokeWidth="2" />
      {lobes.map((a) => (
        <g key={a} transform={`rotate(${a} 160 160)`}>
          <ellipse cx="160" cy="108" rx="12" ry="50" fill="rgba(243,236,214,0.06)" stroke={STRAW} strokeWidth="1.6" />
          <line x1="160" y1="158" x2="160" y2="62" stroke={FAINT} strokeWidth="1" />
          {a >= 24 && (
            <>
              <circle cx="156" cy="92" r="4" fill={WATCH} opacity="0.8" />
              <circle cx="163" cy="110" r="3" fill={WATCH} opacity="0.8" />
              <circle cx="158" cy="126" r="3.5" fill={WATCH} opacity="0.7" />
            </>
          )}
        </g>
      ))}
      <Box x={62} y={78} w={78} h={70} color={OK} />
      <Tag x={62} y={78} text={labels[0]} color={OK} />
      <Box x={182} y={78} w={80} h={70} color={WATCH} />
      <Tag x={262} y={78} text={labels[1]} color={WATCH} anchor="end" />
    </>
  )
}

function Signes({ labels }: { labels: string[] }) {
  const wrist: [number, number] = [140, 182]
  const fingers: [number, number][][] = [
    [[118, 160], [100, 142], [88, 128], [78, 116]],
    [[124, 130], [120, 102], [118, 82], [117, 64]],
    [[140, 126], [141, 96], [142, 74], [143, 56]],
    [[156, 129], [160, 101], [163, 81], [165, 66]],
    [[170, 139], [178, 117], [183, 102], [186, 90]],
  ]
  return (
    <>
      <g transform="translate(-28 0)">
      <Box x={66} y={44} w={134} h={148} color={OK} />
      <Tag x={66} y={44} text={labels[0]} color={OK} />
      {fingers.map((chain, i) => (
        <g key={i}>
          <polyline
            points={[wrist, ...chain].map((p) => p.join(',')).join(' ')}
            fill="none"
            stroke={STRAW}
            strokeWidth="1.8"
          />
          {chain.map(([x, y], j) => (
            <circle key={j} cx={x} cy={y} r="3" fill={OK} />
          ))}
        </g>
      ))}
      <polyline points={fingers.map((c) => c[0].join(',')).join(' ')} fill="none" stroke={FAINT} strokeWidth="1.4" />
      <circle cx={wrist[0]} cy={wrist[1]} r="3.5" fill={OK} />
      </g>
      <line x1="204" y1="78" x2="204" y2="140" stroke={FAINT} strokeWidth="2" />
      <text x="214" y="98" fontSize="12.5" fontWeight="600" fill={STRAW}>{labels[1]}</text>
      <text x="214" y="120" fontSize="12.5" fontWeight="600" fill={STRAW}>{labels[2]}</text>
      <rect x="214" y="128" width="7" height="2" fill={OK} />
    </>
  )
}

function Sante({ labels }: { labels: string[] }) {
  return (
    <>
      <rect x="132" y="22" width="168" height="30" rx="8" fill="none" stroke={STRAW} strokeWidth="1.5" />
      <text x="142" y="41" fontSize="10.5" fill={STRAW}>{labels[0]}</text>
      <rect x="20" y="66" width="214" height="78" rx="8" fill="rgba(243,236,214,0.08)" stroke={STRAW} strokeWidth="1.5" />
      {[184, 170, 190, 120].map((w, i) => (
        <rect key={i} x="34" y={82 + i * 14} width={w} height="5" rx="2.5" fill={STRAW} opacity={0.55} />
      ))}
      <rect x="20" y="154" width={labels[1].length * 5.6 + 22} height="22" rx="11" fill="none" stroke={OK} strokeWidth="1.6" />
      <text x="31" y="169" fontSize="10" fontWeight="600" fill={OK}>{labels[1]}</text>
      <rect x={labels[1].length * 5.6 + 50} y="154" width={labels[2].length * 5.6 + 22} height="22" rx="11" fill="none" stroke={OK} strokeWidth="1.6" />
      <text x={labels[1].length * 5.6 + 61} y="169" fontSize="10" fontWeight="600" fill={OK}>{labels[2]}</text>
    </>
  )
}

function Radio({ labels, gid }: { labels: string[]; gid: string }) {
  const lung = 'M152 38 C116 40 88 78 84 132 C81 168 104 180 134 172 C148 168 152 154 152 124 Z'
  return (
    <>
      <defs>
        <radialGradient id={gid}>
          <stop offset="0%" stopColor={WATCH} stopOpacity="0.85" />
          <stop offset="60%" stopColor={WATCH} stopOpacity="0.35" />
          <stop offset="100%" stopColor={WATCH} stopOpacity="0" />
        </radialGradient>
      </defs>
      {[60, 82, 104, 126, 148].map((y) => (
        <path key={y} d={`M92 ${y + 8} Q160 ${y - 14} 228 ${y + 8}`} fill="none" stroke={FAINT} strokeWidth="1.2" />
      ))}
      <line x1="160" y1="26" x2="160" y2="190" stroke={FAINT} strokeWidth="5" />
      <path d={lung} fill="rgba(243,236,214,0.07)" stroke={STRAW} strokeWidth="1.6" />
      <path d={lung} transform="translate(320 0) scale(-1 1)" fill="rgba(243,236,214,0.07)" stroke={STRAW} strokeWidth="1.6" />
      <circle cx="204" cy="132" r="34" fill={`url(#${gid})`} />
      <Box x={170} y={98} w={68} h={68} color={WATCH} />
      <Tag x={238} y={98} text={labels[0]} color={WATCH} anchor="end" />
    </>
  )
}

function Somnolence({ labels }: { labels: string[] }) {
  const eye = (cx: number) => `M${cx - 15} 94 Q${cx} 88 ${cx + 15} 94 Q${cx} 97 ${cx - 15} 94 Z`
  const lm = (cx: number) => [[cx - 15, 94], [cx - 7, 90], [cx + 7, 90], [cx + 15, 94], [cx + 7, 96], [cx - 7, 96]]
  const series = [52, 50, 53, 51, 49, 46, 40, 33, 26, 20, 16]
  return (
    <>
      <ellipse cx="100" cy="106" rx="56" ry="72" fill="none" stroke={FAINT} strokeWidth="1.6" />
      {[80, 120].map((cx) => (
        <g key={cx}>
          <path d={eye(cx)} fill="none" stroke={STRAW} strokeWidth="1.6" />
          {lm(cx).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.4" fill={WATCH} />
          ))}
        </g>
      ))}
      <path d="M86 146 Q100 152 114 146" fill="none" stroke={STRAW} strokeWidth="1.6" />
      <text x="182" y="54" fontSize="10" fill={STRAW} opacity="0.8">{labels[0]}</text>
      <line x1="182" y1="140" x2="302" y2="140" stroke={FAINT} strokeWidth="1" />
      <line x1="182" y1="112" x2="302" y2="112" stroke={WATCH} strokeWidth="1" strokeDasharray="4 3" />
      <polyline
        points={series.map((v, i) => `${182 + i * 12},${140 - v * 1.4}`).join(' ')}
        fill="none"
        stroke={STRAW}
        strokeWidth="2"
      />
      <circle cx={182 + 10 * 12} cy={140 - 16 * 1.4} r="4" fill={WATCH} />
      <Tag x={302} y={176} text={labels[1]} color={WATCH} anchor="end" />
    </>
  )
}

function Posture({ labels }: { labels: string[] }) {
  const p = {
    head: [96, 74], neck: [110, 86], hip: [176, 100], elbow: [108, 118], wrist: [116, 144],
    knee: [182, 146], ankle: [176, 186], knee2: [196, 144], ankle2: [200, 186],
  } as const
  const seg = (a: readonly number[], b: readonly number[], c = STRAW) => (
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth="2.2" />
  )
  return (
    <>
      <circle cx={p.head[0]} cy={p.head[1]} r="11" fill="none" stroke={STRAW} strokeWidth="1.8" />
      {seg(p.neck, p.hip, WATCH)}
      {seg(p.neck, p.elbow)}
      {seg(p.elbow, p.wrist)}
      {seg(p.hip, p.knee)}
      {seg(p.knee, p.ankle)}
      {seg(p.hip, p.knee2)}
      {seg(p.knee2, p.ankle2)}
      <rect x="98" y="146" width="44" height="34" fill="rgba(243,236,214,0.08)" stroke={STRAW} strokeWidth="1.6" />
      <line x1="176" y1="100" x2="176" y2="40" stroke={FAINT} strokeWidth="1" strokeDasharray="4 3" />
      <path d="M176 66 A34 34 0 0 0 146 84" fill="none" stroke={WATCH} strokeWidth="1.8" />
      {Object.entries(p).map(([k, [x, y]]) =>
        k === 'head' ? null : <circle key={k} cx={x} cy={y} r="3.2" fill={k === 'neck' || k === 'hip' ? WATCH : OK} />,
      )}
      <Tag x={208} y={66} text={labels[0]} color={WATCH} />
      <Tag x={214} y={150} text={labels[1]} color={OK} />
    </>
  )
}

function Prevision({ labels }: { labels: string[] }) {
  const past = [120, 112, 126, 104, 116, 98, 110, 92, 104]
  const xs = (i: number) => 28 + i * 20
  const today = xs(past.length - 1)
  const future = [104, 90, 96, 80, 86, 72]
  const fx = (i: number) => today + i * 20
  const band = [
    ...future.map((v, i) => `${fx(i)},${v - 4 - i * 3}`),
    ...future.map((v, i) => `${fx(i)},${v + 4 + i * 3}`).reverse(),
  ].join(' ')
  return (
    <>
      <line x1="24" y1="170" x2="304" y2="170" stroke={FAINT} strokeWidth="1" />
      {past.map((_, i) => (
        <rect key={i} x={xs(i) - 5} y={170 - (150 - past[i]) * 0.9} width="10" height={(150 - past[i]) * 0.9} fill={FAINT} />
      ))}
      <polyline points={past.map((v, i) => `${xs(i)},${v}`).join(' ')} fill="none" stroke={STRAW} strokeWidth="2" />
      <polygon points={band} fill={OK} opacity="0.2" />
      <polyline points={future.map((v, i) => `${fx(i)},${v}`).join(' ')} fill="none" stroke={OK} strokeWidth="2" strokeDasharray="5 4" />
      <line x1={today} y1="40" x2={today} y2="170" stroke={STRAW} strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
      <text x={today + 5} y="50" fontSize="9.5" fill={STRAW} opacity="0.8">{labels[0]}</text>
      <Tag x={304} y={34} text={labels[1]} color={OK} anchor="end" />
    </>
  )
}

function Fraude({ labels }: { labels: string[] }) {
  const nodes: [number, number][] = [
    [40, 60], [70, 140], [96, 90], [52, 180], [120, 40], [130, 160], [150, 110],
    [270, 50], [290, 120], [250, 176], [176, 190], [100, 186],
  ]
  const target: [number, number] = [214, 108]
  const normal: [number, number][] = [[0, 2], [2, 4], [1, 5], [3, 11], [2, 6], [7, 8], [8, 9], [5, 10]]
  const victims = [6, 4, 5, 10, 2, 9]
  return (
    <>
      {normal.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={FAINT} strokeWidth="1.2" />
      ))}
      {victims.map((v) => (
        <line key={v} x1={nodes[v][0]} y1={nodes[v][1]} x2={target[0]} y2={target[1]} stroke={WATCH} strokeWidth="1.5" opacity="0.85" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill={victims.includes(i) ? STRAW : FAINT} />
      ))}
      <circle cx={target[0]} cy={target[1]} r="16" fill="none" stroke={WATCH} strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx={target[0]} cy={target[1]} r="7" fill={WATCH} />
      <Tag x={308} y={84} text={labels[0]} color={WATCH} anchor="end" />
    </>
  )
}

function Factures({ labels }: { labels: string[] }) {
  const [fournisseur, date, total, tva, vF, vD, vT, check] = labels
  const rows: [string, string, string, number][] = [
    [fournisseur, vF, OK, 44],
    [date, vD, OK, 70],
    [total, vT, OK, 150],
    [tva, check, WATCH, 132],
  ]
  return (
    <>
      <rect x="26" y="20" width="128" height="166" fill="rgba(243,236,214,0.07)" stroke={STRAW} strokeWidth="1.5" />
      {[44, 70, 96, 108, 120, 132, 150].map((y, i) => (
        <rect key={i} x="38" y={y - 4} width={[70, 44, 96, 90, 96, 50, 60][i]} height="5" rx="2.5" fill={STRAW} opacity="0.45" />
      ))}
      {rows.map(([, , c, y]) => (
        <rect key={y} x="32" y={y - 9} width="112" height="15" fill="none" stroke={c} strokeWidth="1.6" />
      ))}
      {rows.map(([label, value, c, y], i) => (
        <g key={label}>
          <line x1="146" y1={y - 2} x2="184" y2={52 + i * 34} stroke={c} strokeWidth="1" opacity="0.7" />
          <rect x="184" y={40 + i * 34} width="118" height="26" fill="rgba(243,236,214,0.06)" stroke={FAINT} />
          <text x="192" y={51 + i * 34} fontSize="8.5" fill={STRAW} opacity="0.7">{label}</text>
          <text x="192" y={62 + i * 34} fontSize="10" fontWeight="600" fill={c === WATCH ? WATCH : STRAW}>{value}</text>
        </g>
      ))}
    </>
  )
}

function Poules({ language }: { language: Language }) {
  // Photo et cadres dans le même repère (celui de la photo, 1600 x 1067) :
  // la photo est affichée entière et les cadres restent sur les poules.
  const detections = projetPoules[language].detections
  return (
    <svg viewBox="0 0 1600 1067" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" fontFamily="inherit">
      <image href="/images/projets/poules/detection-poules.webp" x="0" y="0" width="1600" height="1067" />
      {detections.map((d, i) => {
        const color = d.status === 'ok' ? OK : WATCH
        const x = d.x * 16
        const y = d.y * 10.67
        return (
          <g key={i}>
            <rect x={x} y={y} width={d.w * 16} height={d.h * 10.67} fill="none" stroke={color} strokeWidth="6" />
            <rect x={x - 3} y={y - 52} width={d.label.length * 21 + 24} height="52" fill={color} />
            <text x={x + 10} y={y - 14} fontSize="34" fontWeight="600" fill="#fff">{d.label}</text>
          </g>
        )
      })}
    </svg>
  )
}

export default function AiVisual({ project, language, className = '' }: { project: AiProject; language: Language; className?: string }) {
  const gid = useId().replace(/:/g, '')
  if (project.id === 'poules') {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: INK }} aria-hidden="true">
        <Poules language={language} />
      </div>
    )
  }
  const l = project.labels
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: INK }} aria-hidden="true">
      <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" fontFamily="inherit">
        {project.id === 'manioc' && <Manioc labels={l} />}
        {project.id === 'signes' && <Signes labels={l} />}
        {project.id === 'sante' && <Sante labels={l} />}
        {project.id === 'radio' && <Radio labels={l} gid={`radio-${gid}`} />}
        {project.id === 'somnolence' && <Somnolence labels={l} />}
        {project.id === 'posture' && <Posture labels={l} />}
        {project.id === 'prevision' && <Prevision labels={l} />}
        {project.id === 'fraude' && <Fraude labels={l} />}
        {project.id === 'factures' && <Factures labels={l} />}
      </svg>
    </div>
  )
}
