// PTF-19 — image de partage générée (1200×630), aux couleurs du thème (src/styles/theme.css).
// Uniquement des mots déjà affichés dans le hero. PROPOSITION : Kevin la voit avant la fusion.
import { ImageResponse } from 'next/og'

export const alt = 'Kevin Turnaco — Tetardtek — Développeur full-stack & infra · self-hosted'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 90px',
          background: '#261537',
          borderLeft: '16px solid #ff79c6',
        }}
      >
        <div style={{ display: 'flex', fontSize: 104, fontWeight: 700, color: '#ff79c6' }}>
          Kevin Turnaco
        </div>
        <div style={{ display: 'flex', fontSize: 64, color: '#e79cfe', marginTop: 12 }}>
          Tetardtek
        </div>
        <div style={{ display: 'flex', fontSize: 38, color: '#8be9fd', marginTop: 56 }}>
          Développeur full-stack & infra · self-hosted
        </div>
      </div>
    ),
    { ...size },
  )
}
