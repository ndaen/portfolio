import { describe, it, expect } from 'vitest'
import { ligneMeta } from '@/lib/meta'

describe('ligneMeta', () => {
  it('sépare les valeurs par un point médian', () => {
    expect(ligneMeta(['Swift 6', 'Sparkle']).replace(/ /g, ' ')).toBe('Swift 6 · Sparkle')
  })

  it('ne laisse aucune espace sécable à l’intérieur d’une valeur', () => {
    const [valeur] = ligneMeta(['GitLab CI', 'Expo']).split(' ·')
    expect(valeur).not.toContain(' ')
  })

  it('soude le point médian à la valeur suivante, jamais orphelin en fin de ligne', () => {
    const ligne = ligneMeta(['Swift', 'macOS', 'Apple Vision'])
    // Les seules coupures possibles tombent juste avant un point médian.
    expect(ligne.split(' ')).toEqual(['Swift', '· macOS', '· Apple Vision'])
  })
})
