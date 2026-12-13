import { ImageResponse } from 'next/og'

export const alt = 'Davy Tardin, développeur IA, web et mobile freelance'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#4b0082',
          color: '#ffffff',
          padding: '72px 80px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 30, letterSpacing: 6, color: '#d8c8f0' }}>
          EVOUBAP
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 76, lineHeight: 1.05 }}>
            Développeur IA, web et mobile
          </div>
          <div style={{ display: 'flex', fontSize: 34, marginTop: 28, color: '#e9e1f7', lineHeight: 1.35 }}>
            IA sur mesure, applications web et mobiles, formations IA.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 26,
            color: '#d8c8f0',
            borderTop: '2px solid rgba(255,255,255,0.25)',
            paddingTop: 28,
          }}
        >
          <div style={{ display: 'flex' }}>Davy Tardin · evoubap.com</div>
          <div style={{ display: 'flex' }}>Gabon · Côte d&apos;Ivoire · Canada · USA · France</div>
        </div>
      </div>
    ),
    { ...size },
  )
}
