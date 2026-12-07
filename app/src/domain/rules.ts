// Regras do progresso (US-04), em funções puras: cada uma recebe o estado e devolve um novo,
// ou o motivo da recusa. A interface só chama estas funções (ADR-0005, item 5).
import { daysBetween } from './dates'
import {
  FORMAT_VERSION,
  isBook,
  NOTE_MAX_LENGTH,
  type LevelId,
  type ProgressState,
  type ReadingStatus,
  type Roadmap,
  type Theme,
  type ThemeProgress,
  type ThemeStatus,
  type Track,
  type TrackId,
} from './schemas'

/** BR-07: cada etapa tem um limite de 1 a 3 semanas. */
export const LIMIT_DAYS = 21

export const STATUS_LABEL: Record<ThemeStatus, string> = { todo: 'a fazer', studying: 'estudando', done: 'feita' }
export const READING_LABEL: Record<ReadingStatus, string> = { to_read: 'a ler', reading: 'lendo', read: 'lido' }

/** A prova da etapa (R-43): o incremento no projeto e a prova com o tutor contam; o vídeo é opcional. */
export const CHECK_KEYS = ['project_done', 'exam_done', 'video_done'] as const
export type CheckKey = (typeof CHECK_KEYS)[number]

export type RuleErrorCode =
  | 'unknown-theme'
  | 'unknown-source'
  | 'another-studying'
  | 'not-ready'
  | 'needs-note'
  | 'unmark-done-first'

export type RuleResult = { ok: true; state: ProgressState } | { ok: false; code: RuleErrorCode; message: string }

const pass = (state: ProgressState): RuleResult => ({ ok: true, state })
const fail = (code: RuleErrorCode, message: string): RuleResult => ({ ok: false, code, message })

// ---------- leitura do mapa ----------

export function levelIndex(roadmap: Roadmap, levelId: LevelId): number {
  return roadmap.levels.findIndex((l) => l.id === levelId)
}

export function levelName(roadmap: Roadmap, levelId: LevelId): string {
  return roadmap.levels.find((l) => l.id === levelId)?.name ?? levelId
}

export function findTrack(roadmap: Roadmap, trackId: TrackId | null): Track | undefined {
  return trackId ? roadmap.tracks.find((t) => t.id === trackId) : undefined
}

/** As etapas na ordem da estrada: por nível e, dentro dele, pela posição. */
export function orderedThemes(roadmap: Roadmap): Theme[] {
  return [...roadmap.themes].sort(
    (a, b) => levelIndex(roadmap, a.level_id) - levelIndex(roadmap, b.level_id) || a.order - b.order,
  )
}

export function findTheme(roadmap: Roadmap, themeId: string): Theme | undefined {
  return roadmap.themes.find((t) => t.id === themeId)
}

function themeName(roadmap: Roadmap, themeId: string): string {
  return findTheme(roadmap, themeId)?.name ?? themeId
}

function listNames(names: string[], max = 4): string {
  const shown = names.slice(0, max)
  const rest = names.length - shown.length
  if (rest > 0) return `${shown.join(', ')} e mais ${rest}`
  return shown.length > 1 ? `${shown.slice(0, -1).join(', ')} e ${shown.at(-1)}` : (shown[0] ?? '')
}

// ---------- estado inicial e ajuste ao mapa ----------

function defaultThemeProgress(theme: Theme): ThemeProgress {
  return { theme_id: theme.id, status: 'todo', project_done: false, exam_done: false, video_done: false, since: null, note: '' }
}

export function emptyProgress(roadmap: Roadmap): ProgressState {
  return normalizeProgress({ formatVersion: FORMAT_VERSION, themes: [], reading: [] }, roadmap)
}

/**
 * Acerta um progresso ao mapa atual: um registro por etapa, na ordem da estrada, e um status de
 * leitura por livro. O que não está mais no mapa fica no fim, para não perder nada se uma etapa
 * for renomeada; uma referência (que não tem status de leitura) sai da lista de leitura.
 */
export function normalizeProgress(state: ProgressState, roadmap: Roadmap): ProgressState {
  const savedThemes = new Map(state.themes.map((t) => [t.theme_id, t]))
  const themes = orderedThemes(roadmap).map((theme) => {
    const saved = savedThemes.get(theme.id)
    if (!saved) return defaultThemeProgress(theme)
    return { ...defaultThemeProgress(theme), ...saved, since: saved.status === 'studying' ? saved.since : null }
  })
  const themeIds = new Set(roadmap.themes.map((t) => t.id))

  const books = roadmap.sources.filter(isBook)
  const savedReading = new Map(state.reading.map((r) => [r.source_id, r.status]))
  const reading = books.map((s) => ({ source_id: s.id, status: savedReading.get(s.id) ?? ('to_read' as const) }))
  const knownSources = new Set(roadmap.sources.map((s) => s.id))

  return {
    formatVersion: FORMAT_VERSION,
    themes: [...themes, ...state.themes.filter((t) => !themeIds.has(t.theme_id))],
    reading: [...reading, ...state.reading.filter((r) => !knownSources.has(r.source_id))],
  }
}

export function findThemeProgress(state: ProgressState, themeId: string): ThemeProgress | undefined {
  return state.themes.find((t) => t.theme_id === themeId)
}

function updateTheme(state: ProgressState, themeId: string, patch: Partial<ThemeProgress>): ProgressState {
  return { ...state, themes: state.themes.map((t) => (t.theme_id === themeId ? { ...t, ...patch } : t)) }
}

/** O que falta para a etapa virar "feita" (BR-06): o incremento, a prova e a nota. */
export function missingForDone(entry: ThemeProgress): string[] {
  const missing: string[] = []
  if (!entry.project_done) missing.push('o incremento no projeto funcionando, com testes')
  if (!entry.exam_done) missing.push('a prova com o tutor')
  if (entry.note.trim() === '') missing.push('a nota da etapa')
  return missing
}

// ---------- regras ----------

/** Muda o status de uma etapa: uma por vez (BR-19); "feita" só com o incremento, a prova e a nota (BR-06). */
export function setThemeStatus(
  state: ProgressState,
  roadmap: Roadmap,
  themeId: string,
  status: ThemeStatus,
  today: string,
): RuleResult {
  const entry = findThemeProgress(state, themeId)
  if (!findTheme(roadmap, themeId) || !entry) return fail('unknown-theme', 'Essa etapa não está no mapa.')
  if (entry.status === status) return pass(state)

  if (status === 'studying') {
    const open = state.themes.find((t) => t.status === 'studying' && t.theme_id !== themeId)
    if (open) {
      const name = themeName(roadmap, open.theme_id)
      return fail(
        'another-studying',
        `"${name}" já está como estudando. Uma etapa por vez: marque "${name}" como feita ou pare essa etapa antes de abrir outra.`,
      )
    }
    return pass(updateTheme(state, themeId, { status, since: today }))
  }

  if (status === 'done') {
    const missing = missingForDone(entry)
    if (missing.length > 0) return fail('not-ready', `Para marcar "feita", falta ${listNames(missing)}.`)
  }
  return pass(updateTheme(state, themeId, { status, since: null }))
}

/** Marca um item da prova da etapa (US-04.AC-9). Uma etapa feita não perde o incremento nem a prova. */
export function setCheck(state: ProgressState, themeId: string, key: CheckKey, value: boolean): RuleResult {
  const entry = findThemeProgress(state, themeId)
  if (!entry) return fail('unknown-theme', 'Essa etapa não está no mapa.')
  if (!value && entry.status === 'done' && key !== 'video_done') {
    return fail('unmark-done-first', 'Para desmarcar, volte a etapa para "estudando" antes.')
  }
  return pass(updateTheme(state, themeId, { [key]: value }))
}

/** A nota da etapa é uma linha (US-04.AC-1): quebras viram espaço, e o tamanho tem limite. */
export function setThemeNote(state: ProgressState, themeId: string, note: string): RuleResult {
  if (!findThemeProgress(state, themeId)) return fail('unknown-theme', 'Essa etapa não está no mapa.')
  const oneLine = note.replace(/[ \t]*[\r\n]+[ \t]*/g, ' ').slice(0, NOTE_MAX_LENGTH)
  return pass(updateTheme(state, themeId, { note: oneLine }))
}

/** Dias desde que a etapa virou "estudando"; null quando não está estudando (US-04.AC-5). */
export function daysStudying(entry: ThemeProgress, today: string): number | null {
  return entry.status === 'studying' && entry.since ? daysBetween(entry.since, today) : null
}

export function isOverLimit(entry: ThemeProgress, today: string): boolean {
  const days = daysStudying(entry, today)
  return days !== null && days > LIMIT_DAYS
}

/** Parar uma etapa (BR-07): a nota registra o que faltou, e a etapa volta para "a fazer". */
export function stopTheme(state: ProgressState, themeId: string): RuleResult {
  const entry = findThemeProgress(state, themeId)
  if (!entry) return fail('unknown-theme', 'Essa etapa não está no mapa.')
  if (entry.note.trim() === '') {
    return fail('needs-note', 'Antes de parar, escreva na nota o que faltou. A etapa volta para "a fazer" e precisa virar "feita" antes de o projeto real ficar pronto.')
  }
  return pass(updateTheme(state, themeId, { status: 'todo', since: null }))
}

/** Status de leitura de um livro da estante (FR-16, R-47). */
export function setReading(state: ProgressState, sourceId: string, status: ReadingStatus): RuleResult {
  if (!state.reading.some((r) => r.source_id === sourceId)) return fail('unknown-source', 'Esse livro não está na estante.')
  return pass({ ...state, reading: state.reading.map((r) => (r.source_id === sourceId ? { ...r, status } : r)) })
}

export type ProjectStatus = 'todo' | 'building' | 'done'
export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  todo: 'Ainda não começou',
  building: 'Em construção',
  done: 'Pronto',
}

/** O projeto real cresce com as etapas do nível e fica pronto quando todas estão feitas (BR-12). */
export function projectProgress(
  state: ProgressState,
  roadmap: Roadmap,
  code: string,
  activeTrack?: TrackId,
): { done: number; total: number; status: ProjectStatus } {
  const level = roadmap.realProjects.find((p) => p.code === code)?.level_id
  const entries = roadmap.themes
    .filter((t) => t.level_id === level && (!activeTrack || t.track_id === null || t.track_id === activeTrack))
    .map((t) => findThemeProgress(state, t.id))
  const done = entries.filter((e) => e?.status === 'done').length
  const started = entries.some((e) => e && (e.status !== 'todo' || e.project_done))
  const status: ProjectStatus = entries.length > 0 && done === entries.length ? 'done' : started ? 'building' : 'todo'
  return { done, total: entries.length, status }
}

/** Confere as regras num progresso inteiro, como um arquivo importado (US-08.AC-7). */
export function checkProgressIntegrity(state: ProgressState, roadmap: Roadmap): string[] {
  const problems: string[] = []
  const studying = state.themes.filter((t) => t.status === 'studying')
  if (studying.length > 1) {
    problems.push(`Mais de uma etapa como estudando (${listNames(studying.map((t) => themeName(roadmap, t.theme_id)))}); vale uma etapa por vez.`)
  }
  for (const entry of state.themes) {
    const name = themeName(roadmap, entry.theme_id)
    if (entry.status === 'studying' && entry.since === null) problems.push(`${name} está como estudando sem a data de início.`)
    if (entry.status === 'done' && (!entry.project_done || !entry.exam_done)) {
      problems.push(`${name} está como feita sem o incremento no projeto e a prova com o tutor marcados.`)
    }
  }
  return problems
}

/** Se já existe algo a perder no navegador (para o aviso de backup). */
export function hasAnyProgress(state: ProgressState): boolean {
  return (
    state.themes.some((t) => t.status !== 'todo' || t.note !== '' || t.project_done || t.exam_done || t.video_done) ||
    state.reading.some((r) => r.status !== 'to_read')
  )
}
