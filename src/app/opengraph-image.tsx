import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'Noah Daën, développeur full stack'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// La police du site, et non celle par défaut du moteur : sans elle, pas de
// demi-gras. Les espaces sont insécables dans les lignes ci-dessous : le moteur
// (Satori) élargit certaines espaces quand il découpe le texte en mots
// (après « Développeur », avant chaque « · »).
const dossierGeist = join(process.cwd(), 'node_modules/geist/dist/fonts/geist-sans')
const geistRegular = await readFile(join(dossierGeist, 'Geist-Regular.ttf'))
const geistSemiBold = await readFile(join(dossierGeist, 'Geist-SemiBold.ttf'))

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
          background: '#F4F1EA',
          color: '#18181B',
          padding: 80,
          fontFamily: 'Geist',
          fontSize: 64,
          fontWeight: 600,
          letterSpacing: '-0.02em',
        }}
      >
        <div>Noah Daën</div>
        <div style={{ color: '#2340C8' }}>{'Développeur\u00a0full\u00a0stack'}</div>
        <div style={{ fontSize: 28, fontWeight: 400, letterSpacing: 0, color: '#4E4A43', marginTop: 24 }}>
          {'Symfony\u00a0·\u00a0React\u00a0Native\u00a0·\u00a0TypeScript'}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Geist', data: geistRegular, style: 'normal', weight: 400 },
        { name: 'Geist', data: geistSemiBold, style: 'normal', weight: 600 },
      ],
    },
  )
}
