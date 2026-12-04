import type { ThemePref } from './schemas'

/** O modo segue o sistema até o estudante escolher um; a escolha salva vale mais (NFR-11). */
export function resolveTheme(saved: ThemePref | null, systemPrefersDark: boolean): ThemePref {
  return saved ?? (systemPrefersDark ? 'dark' : 'light')
}

export function nextTheme(theme: ThemePref): ThemePref {
  return theme === 'dark' ? 'light' : 'dark'
}
