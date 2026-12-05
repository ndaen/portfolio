import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = ['/', '/projets', '/projets/cubby', '/projets/wally']

for (const theme of ['light', 'dark'] as const) {
  for (const chemin of pages) {
    test(`aucune violation axe sur ${chemin} (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme })
      await page.goto(chemin)
      const resultats = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()
      expect(resultats.violations).toEqual([])
    })
  }
}

test('la navigation au clavier atteint le premier lien', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const actif = await page.evaluate(() => document.activeElement?.tagName)
  expect(actif).toBe('A')
})

test('le hero complet tient dans un premier écran de 1280 × 800', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const bandeau = await page.locator('[data-bandeau]').boundingBox()
  expect(bandeau).not.toBeNull()
  expect(bandeau!.y + bandeau!.height).toBeLessThanOrEqual(800)
})

test('les sections portent le rythme vertical, jamais un padding écrasé', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const padding = await page
    .locator('#parcours > div')
    .evaluate((el) => {
      const s = getComputedStyle(el)
      return { haut: parseFloat(s.paddingTop), bas: parseFloat(s.paddingBottom) }
    })
  expect(padding.haut).toBeGreaterThanOrEqual(72)
  expect(padding.bas).toBe(padding.haut)
})

for (const theme of ['light', 'dark'] as const) {
  test(`la section certifications affiche ses badges et ses liens (${theme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    await page.goto('/')
    const section = page.locator('section', { has: page.getByRole('heading', { name: 'Certifications', level: 2 }) })
    await expect(section.getByRole('listitem')).toHaveCount(2)
    const badges = section.getByRole('img')
    await expect(badges).toHaveCount(2)
    for (const img of await badges.all()) {
      await img.scrollIntoViewIfNeeded()
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
        .toBe(true)
    }
    const liens = section.getByRole('link')
    await expect(liens).toHaveCount(2)
    for (const lien of await liens.all()) {
      await expect(lien).toHaveAttribute('href', /^https:\/\//)
    }
  })
}
