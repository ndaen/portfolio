import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { contrastRatio } from '@/lib/contrast'
import { tokens, tokensSombres } from '@/lib/tokens'

describe('contrastRatio', () => {
  it('donne 21 pour noir sur blanc', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1)
  })
  it('donne 1 pour deux couleurs identiques', () => {
    expect(contrastRatio('#10382A', '#10382A')).toBeCloseTo(1, 2)
  })
})

type Jetons = Record<keyof typeof tokens, string>

const themes: [string, Jetons][] = [
  ['clair', tokens],
  ['sombre', tokensSombres],
]

describe.each(themes)('jetons du thème %s', (_theme, t) => {
  // contrastRatio sorts light/dark internally, so each pair is listed only once
  const paires: [string, string, string][] = [
    ['texte sur fond', t.text, t.bg],
    ['texte secondaire sur fond', t.textMuted, t.bg],
    ['métadonnées sur fond', t.meta, t.bg],
    ['texte sur surface', t.text, t.surface],
    ['texte secondaire sur surface', t.textMuted, t.surface],
    ['métadonnées sur surface', t.meta, t.surface],
    ['accent sur fond', t.accent, t.bg],
    ['accent sur surface', t.accent, t.surface],
    ['texte du bouton principal (surface) sur accent', t.surface, t.accent],
  ]
  it.each(paires)('%s atteint AA', (_nom, avant, arriere) => {
    expect(contrastRatio(avant, arriere)).toBeGreaterThanOrEqual(4.5)
  })
})

describe('jetons du CSS livré vs tokens.ts', () => {
  // tokens.ts et globals.css divergent de nom pour certaines clés :
  // clé tokens.ts -> nom --color-* dans globals.css
  const CORRESPONDANCE: Record<keyof typeof tokens, string> = {
    bg: 'bg',
    surface: 'surface',
    accent: 'accent',
    text: 'text',
    textMuted: 'muted',
    meta: 'meta',
    border: 'line',
  }

  const css = fs.readFileSync(path.resolve(__dirname, '../src/app/globals.css'), 'utf8')

  function couleurs(bloc: string): Map<string, string> {
    const m = new Map<string, string>()
    for (const r of bloc.matchAll(/--color-([\w-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
      m.set(r[1], r[2].toUpperCase())
    }
    return m
  }

  // Ne dépend que des lignes --color-* de chaque bloc, jamais des variables de police.
  const blocs: [string, Map<string, string>, Jetons][] = [
    ['clair (@theme)', couleurs(css.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] ?? ''), tokens],
    [
      'sombre (prefers-color-scheme: dark)',
      couleurs(css.match(/@media \(prefers-color-scheme: dark\)\s*\{([\s\S]*?)\n\}/)?.[1] ?? ''),
      tokensSombres,
    ],
  ]

  describe.each(blocs)('thème %s', (_nom, couleursCss, jetons) => {
    it('extrait toutes les couleurs du bloc', () => {
      expect(couleursCss.size).toBe(Object.keys(CORRESPONDANCE).length)
    })

    const entrees = Object.entries(CORRESPONDANCE) as [keyof typeof tokens, string][]
    it.each(entrees)('%s (tokens.ts) correspond à --color-%s', (cle, nomCss) => {
      expect(couleursCss.get(nomCss)).toBe(jetons[cle].toUpperCase())
    })
  })
})
