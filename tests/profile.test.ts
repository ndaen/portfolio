import { describe, it, expect } from 'vitest'
import path from 'node:path'
import { lireProfil } from '@/lib/profile'

const profil = lireProfil(
  path.resolve(__dirname, 'fixtures/cv.fixture.md'),
  path.resolve(__dirname, 'fixtures/profile.fixture.yml'),
)

describe('lireProfil', () => {
  it('lit les identités depuis le YAML', () => {
    expect(profil.nomComplet).toBe('Jean Exemple')
    expect(profil.email).toBe('jean@exemple.fr')
    expect(profil.github).toBe('github.com/jexemple')
  })

  it('lit le titre depuis narrative.headline', () => {
    expect(profil.titre).toBe('Développeur Test, deux ans en production')
  })

  it("sépare le rôle et la stack principale de la ligne d'accroche", () => {
    expect(profil.role).toBe('Développeur Test')
    expect(profil.stackPrincipale).toBe('PHP · React')
  })

  it("échoue en le nommant si la ligne d'accroche est absente", () => {
    expect(() =>
      lireProfil(
        path.resolve(__dirname, 'fixtures/cv-sans-accroche.fixture.md'),
        path.resolve(__dirname, 'fixtures/profile.fixture.yml'),
      ),
    ).toThrow(/accroche/)
  })

  it('extrait la disponibilité du CV', () => {
    expect(profil.disponibilite).toContain('1er janvier 2027')
  })

  it('extrait les groupes de compétences du CV', () => {
    expect(profil.competences).toEqual([
      { groupe: 'Backend', items: ['PHP', 'Symfony'] },
      { groupe: 'Front', items: ['TypeScript', 'React'] },
    ])
  })

  it('échoue bruyamment si un champ obligatoire manque', () => {
    expect(() => lireProfil('/introuvable.md', '/introuvable.yml')).toThrow()
  })

  it('échoue en nommant la section si Availability est renommée ou absente', () => {
    expect(() =>
      lireProfil(
        path.resolve(__dirname, 'fixtures/cv-sans-availability.fixture.md'),
        path.resolve(__dirname, 'fixtures/profile.fixture.yml'),
      ),
    ).toThrow(/Availability/)
  })

  it('échoue en nommant la section si Skills est renommée ou absente', () => {
    expect(() =>
      lireProfil(
        path.resolve(__dirname, 'fixtures/cv-sans-skills.fixture.md'),
        path.resolve(__dirname, 'fixtures/profile.fixture.yml'),
      ),
    ).toThrow(/Skills/)
  })

  it('extrait les certifications du CV', () => {
    expect(profil.certifications).toEqual([
      {
        nom: 'Cours Test',
        emetteur: 'Académie Test',
        annee: '2026',
        lien: 'https://exemple.fr/verify/abc',
      },
    ])
  })

  it('échoue en nommant la section si Certifications est absente', () => {
    expect(() =>
      lireProfil(
        path.resolve(__dirname, 'fixtures/cv-sans-certifications.fixture.md'),
        path.resolve(__dirname, 'fixtures/profile.fixture.yml'),
      ),
    ).toThrow(/Certifications/)
  })

  it('échoue si une ligne de certification est illisible', () => {
    expect(() =>
      lireProfil(
        path.resolve(__dirname, 'fixtures/cv-certification-illisible.fixture.md'),
        path.resolve(__dirname, 'fixtures/profile.fixture.yml'),
      ),
    ).toThrow(/certification illisible/)
  })
})
