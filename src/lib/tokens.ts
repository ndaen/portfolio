/** Thème clair (par défaut) : ivoire et encre bleue. */
export const tokens = {
  bg: '#F4F1EA',
  surface: '#FFFFFF',
  accent: '#2340C8',
  text: '#18181B',
  textMuted: '#4E4A43',
  meta: '#6B665C',
  border: '#DDD8CC',
} as const

/** Thème sombre, appliqué quand le système le demande (`prefers-color-scheme: dark`). */
export const tokensSombres: Record<keyof typeof tokens, string> = {
  bg: '#161513',
  surface: '#1E1C19',
  accent: '#8FA3FF',
  text: '#EFE9DE',
  textMuted: '#B4AC9F',
  meta: '#958D81',
  border: '#34312B',
}
