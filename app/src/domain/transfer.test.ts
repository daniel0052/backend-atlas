import { describe, expect, it } from 'vitest'
import { NOW, roadmap, TODAY } from '../test/fixtures'
import { addNote, emptyNotebook } from './notebook'
import { emptyProgress, setCheck, setReading, setThemeNote, setThemeStatus, type RuleResult } from './rules'
import type { NotebookState, ProgressState } from './schemas'
import { exportNotebook, exportProgress, importNotebook, importProgress, toJson } from './transfer'

function ok(result: RuleResult): ProgressState {
  if (!result.ok) throw new Error(result.message)
  return result.state
}

function sampleProgress(): ProgressState {
  let state = ok(setThemeStatus(emptyProgress(roadmap), roadmap, 'php-http', 'studying', TODAY))
  state = ok(setCheck(state, 'php-http', 'project_done', true))
  state = ok(setThemeNote(state, 'php-http', 'A IA disse 200 no POST; a RFC 9110 diz 201.'))
  return ok(setReading(state, 'ddia', 'read'))
}

function sampleNotebook(): NotebookState {
  const result = addNote(emptyNotebook(), 'php-http', 'Anotação privada: <b>segredo</b>', NOW)
  if (!result.ok) throw new Error(result.message)
  return result.state
}

const studyingEntry = (themeId: string) => ({
  theme_id: themeId,
  status: 'studying',
  project_done: false,
  exam_done: false,
  video_done: false,
  since: TODAY,
  note: '',
})

describe('exportar progresso (US-04)', () => {
  // US-04.AC-10, US-08.AC-6, NFR-SEC-12
  it('gera progress.json com versão, status, prova da etapa, datas, notas e leitura, sem o caderno', () => {
    const file = exportProgress(sampleProgress(), NOW)
    expect(Object.keys(file)).toEqual(['formatVersion', 'exportedAt', 'themes', 'reading'])
    expect(file.formatVersion).toBe(1)
    expect(file.exportedAt).toBe(NOW.toISOString())
    expect(file.themes.find((t) => t.theme_id === 'php-http')).toEqual({
      theme_id: 'php-http',
      status: 'studying',
      project_done: true,
      exam_done: false,
      video_done: false,
      since: TODAY,
      note: 'A IA disse 200 no POST; a RFC 9110 diz 201.',
    })
    expect(file.reading).toEqual([{ source_id: 'ddia', status: 'read' }])

    const json = toJson(file)
    expect(json).not.toContain('segredo')
    expect(json).not.toContain('notes')
  })

  // US-04.AC-12, NFR-10
  it('importar o progress.json exportado devolve o mesmo estado', () => {
    const state = sampleProgress()
    const result = importProgress(toJson(exportProgress(state, NOW)), roadmap)
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.value).toEqual(state)
  })
})

describe('exportar caderno (US-08)', () => {
  // US-08.AC-6
  it('gera notebook.json com versão e as anotações', () => {
    const file = exportNotebook(sampleNotebook(), NOW)
    expect(file.formatVersion).toBe(1)
    expect(file.notes).toEqual([{ theme_id: 'php-http', created_at: NOW.toISOString(), text: 'Anotação privada: <b>segredo</b>' }])
  })

  // NFR-10
  it('importar o notebook.json exportado devolve o mesmo caderno', () => {
    const notebook = sampleNotebook()
    const result = importNotebook(toJson(exportNotebook(notebook, NOW)))
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.value).toEqual(notebook)
  })
})

describe('importar arquivo inválido (US-08.AC-7)', () => {
  const valid = JSON.parse(toJson(exportProgress(sampleProgress(), NOW))) as Record<string, unknown>

  const badProgress: Array<[string, string, RegExp]> = [
    ['texto que não é JSON', 'não sou json', /JSON/],
    ['uma lista', '[]', /formatVersion/],
    ['sem formatVersion', JSON.stringify({ ...valid, formatVersion: undefined }), /formatVersion/],
    ['outra versão, sem migração', JSON.stringify({ ...valid, formatVersion: 2 }), /versão 2/],
    ['status desconhecido', JSON.stringify({ ...valid, themes: [{ ...studyingEntry('php-http'), status: 'paused' }] }), /themes/],
    ['o caderno no lugar do progresso', toJson(exportNotebook(sampleNotebook(), NOW)), /notes|themes/],
    [
      'duas etapas estudando',
      JSON.stringify({ ...valid, themes: [studyingEntry('php-http'), studyingEntry('php-database')] }),
      /estudando/,
    ],
  ]

  it.each(badProgress)('recusa progresso: %s, e diz o motivo', (_label, text, reason) => {
    const result = importProgress(text, roadmap)
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.reason).toMatch(reason)
  })

  it('recusa caderno de outra versão ou com anotação sem texto', () => {
    const file = exportNotebook(sampleNotebook(), NOW)
    const otherVersion = importNotebook(JSON.stringify({ ...file, formatVersion: 3 }))
    expect(otherVersion.ok).toBe(false)
    if (!otherVersion.ok) expect(otherVersion.reason).toMatch(/versão 3/)

    const badNote = importNotebook(JSON.stringify({ ...file, notes: [{ theme_id: 'php-http', created_at: 'ontem', text: 42 }] }))
    expect(badNote.ok).toBe(false)

    expect(importNotebook(toJson(exportProgress(sampleProgress(), NOW))).ok).toBe(false)
  })
})
