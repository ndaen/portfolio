const MOIS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
]

/** Premier segment de la section Availability (« Disponible immédiatement »). */
function premierSegment(disponibilite: string): string {
  return disponibilite.split('·')[0].trim()
}

/**
 * Dérive la pastille de disponibilité affichée dans la navigation à partir
 * du texte brut de la section Availability du CV, pour ne jamais diverger
 * de la source de vérité. Avec une date : « Disponible le 26 septembre ».
 * Sans date : la phrase du CV telle quelle (« Disponible immédiatement »).
 */
export function pastilleDisponibilite(disponibilite: string): string {
  const re = new RegExp(`(\\d{1,2}(?:er)?)\\s+(${MOIS.join('|')})`, 'i')
  const m = disponibilite.match(re)
  if (!m) return premierSegment(disponibilite) || 'Disponible'
  const [, jour, mois] = m
  return `Disponible le ${jour} ${mois.toLowerCase()}`
}

/**
 * Valeur « Disponibilité » du bandeau du hero : la date (ou le délai) et le
 * contrat, sans le mot « Disponible » que le libellé porte déjà
 * (« 26 septembre 2026 · CDI », « Immédiatement · CDI »).
 */
export function resumeDisponibilite(disponibilite: string): string {
  const [, contrat] = disponibilite.split('·').map((s) => s.trim())
  const reste = premierSegment(disponibilite).replace(
    /^disponible\s+(?:(?:à\s+partir\s+du|dès\s+le|le)\s+)?/i,
    '',
  )
  const delai = reste.charAt(0).toUpperCase() + reste.slice(1)
  return contrat ? `${delai} · ${contrat}` : delai
}
