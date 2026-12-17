import { beforeEach, describe, expect, it } from 'vitest'
import { emptyNotebook } from './domain/notebook'
import { emptyProgress, setThemeNote } from './domain/rules'
import { createStore, KEYS } from './storage'
import { roadmap } from './test/fixtures'

describe('armazenamento no navegador (ADR-0005)', () => {
  beforeEach(() => localStorage.clear())

  // US-04.AC-8, ADR-0005
  it('usa as chaves atlas:v1:*', () => {
    expect(KEYS).toEqual({
      progress: 'atlas:v1:progress',
      notebook: 'atlas:v1:notebook',
      meta: 'atlas:v1:meta',
      theme: 'atlas:v1:theme',
      track: 'atlas:v1:track',
      college: 'atlas:v1:college',
      route: 'atlas:v1:route',
    })
  })

  // US-04.AC-8
  it('salva o progresso e lê de volta', () => {
    const store = createStore(localStorage)
    const result = setThemeNote(emptyProgress(roadmap), 'php-http', 'nota')
    if (!result.ok) throw new Error(result.message)
    expect(store.saveProgress(result.state)).toBe(true)
    expect(JSON.parse(localStorage.getItem(KEYS.progress) ?? 'null')).toEqual(result.state)
    expect(createStore(localStorage).loadProgress(roadmap)).toEqual({ value: result.state, problem: null })
  })

  // US-08.AC-4
  it('salva o caderno e lê de volta', () => {
    const store = createStore(localStorage)
    const notebook = { ...emptyNotebook(), notes: [{ theme_id: 'http', created_at: '2026-12-03T15:00:00.000Z', text: 'x' }] }
    store.saveNotebook(notebook)
    expect(createStore(localStorage).loadNotebook().value).toEqual(notebook)
  })

  it('começa vazio na primeira visita', () => {
    const store = createStore(localStorage)
    expect(store.loadProgress(roadmap)).toEqual({ value: emptyProgress(roadmap), problem: null })
    expect(store.loadMeta().value).toEqual({ formatVersion: 1, lastProgressExportAt: null, lastNotebookExportAt: null })
    expect(store.loadThemePref()).toBeNull()
  })

  // NFR-SEC-12: o que está no navegador também passa pelo esquema
  it('um valor corrompido não quebra a página: começa vazio e guarda uma cópia à parte', () => {
    localStorage.setItem(KEYS.progress, '{"formatVersion":1,"themes":"quebrado"}')
    const loaded = createStore(localStorage).loadProgress(roadmap)
    expect(loaded.value).toEqual(emptyProgress(roadmap))
    expect(loaded.problem).toContain(`${KEYS.progress}:invalid`)
    expect(localStorage.getItem(`${KEYS.progress}:invalid`)).toBe('{"formatVersion":1,"themes":"quebrado"}')
  })

  // US-08.AC-13
  it('guarda a escolha de tema e ignora valor estranho', () => {
    const store = createStore(localStorage)
    store.saveThemePref('dark')
    expect(localStorage.getItem(KEYS.theme)).toBe('dark')
    expect(createStore(localStorage).loadThemePref()).toBe('dark')
    localStorage.setItem(KEYS.theme, 'roxo')
    expect(createStore(localStorage).loadThemePref()).toBeNull()
  })

  it('guarda a trilha escolhida e usa php como padrão', () => {
    const store = createStore(localStorage)
    expect(store.loadTrackPref()).toBe('php')
    store.saveTrackPref('node')
    expect(createStore(localStorage).loadTrackPref()).toBe('node')
    localStorage.setItem(KEYS.track, 'python')
    expect(createStore(localStorage).loadTrackPref()).toBe('php')
  })
})
