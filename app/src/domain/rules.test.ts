import { describe, expect, it } from 'vitest'
import { roadmap, TODAY } from '../test/fixtures'
import {
  checkProgressIntegrity,
  daysStudying,
  emptyProgress,
  hasAnyProgress,
  isOverLimit,
  LIMIT_DAYS,
  normalizeProgress,
  projectProgress,
  setCheck,
  setReading,
  setThemeNote,
  setThemeStatus,
  stopTheme,
  type RuleResult,
} from './rules'
import type { ProgressState } from './schemas'

function ok(result: RuleResult): ProgressState {
  if (!result.ok) throw new Error(`${result.code}: ${result.message}`)
  return result.state
}

function entry(state: ProgressState, themeId: string) {
  const found = state.themes.find((t) => t.theme_id === themeId)
  if (!found) throw new Error(`etapa ${themeId} fora do progresso`)
  return found
}

/** Leva uma etapa até "feita", do jeito que o estudante faria. */
function finish(state: ProgressState, themeId: string): ProgressState {
  let s = ok(setThemeStatus(state, roadmap, themeId, 'studying', TODAY))
  s = ok(setCheck(s, themeId, 'project_done', true))
  s = ok(setCheck(s, themeId, 'exam_done', true))
  s = ok(setThemeNote(s, themeId, 'Aprendi o básico; a fonte confirmou.'))
  return ok(setThemeStatus(s, roadmap, themeId, 'done', TODAY))
}

describe('regras do progresso (US-04)', () => {
  // US-04.AC-1
  it('toda etapa do mapa começa "a fazer", sem prova e com a nota vazia', () => {
    const state = emptyProgress(roadmap)
    expect(state.themes.map((t) => t.theme_id)).toEqual(['php-http', 'php-database', 'node-http', 'cache'])
    expect(state.themes[0]).toEqual({
      theme_id: 'php-http',
      status: 'todo',
      project_done: false,
      exam_done: false,
      video_done: false,
      since: null,
      note: '',
    })
  })

  // US-04.AC-2 (BR-19)
  it('não deixa abrir uma segunda etapa "estudando" e diz qual está aberta', () => {
    const state = ok(setThemeStatus(emptyProgress(roadmap), roadmap, 'php-http', 'studying', TODAY))
    const result = setThemeStatus(state, roadmap, 'php-database', 'studying', TODAY)
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.code).toBe('another-studying')
    expect(result.message).toContain('HTTP')
  })

  // US-04.AC-2 (BR-19)
  it('deixa abrir outra etapa depois que a atual sai de "estudando"', () => {
    const studying = ok(setThemeStatus(emptyProgress(roadmap), roadmap, 'php-http', 'studying', TODAY))
    const back = ok(setThemeStatus(studying, roadmap, 'php-http', 'todo', TODAY))
    const next = ok(setThemeStatus(back, roadmap, 'php-database', 'studying', TODAY))
    expect(entry(next, 'php-database').status).toBe('studying')
  })

  // US-04.AC-5
  it('guarda a data de início ao virar "estudando" e limpa ao sair', () => {
    const studying = ok(setThemeStatus(emptyProgress(roadmap), roadmap, 'php-http', 'studying', TODAY))
    expect(entry(studying, 'php-http').since).toBe(TODAY)
    const back = ok(setThemeStatus(studying, roadmap, 'php-http', 'todo', TODAY))
    expect(entry(back, 'php-http').since).toBeNull()
  })

  // US-04.AC-3 (BR-06): "feita" pede o incremento no projeto, a prova com o tutor e a nota
  it('só marca "feita" com o incremento no projeto, a prova e a nota, e diz o que falta', () => {
    let state = ok(setThemeStatus(emptyProgress(roadmap), roadmap, 'php-http', 'studying', TODAY))

    const nothing = setThemeStatus(state, roadmap, 'php-http', 'done', TODAY)
    expect(nothing.ok).toBe(false)
    if (!nothing.ok) {
      expect(nothing.code).toBe('not-ready')
      expect(nothing.message).toMatch(/incremento no projeto/)
      expect(nothing.message).toMatch(/prova com o tutor/)
      expect(nothing.message).toMatch(/nota/)
    }

    state = ok(setCheck(state, 'php-http', 'project_done', true))
    state = ok(setThemeNote(state, 'php-http', 'Status 201 no POST.'))
    const noExam = setThemeStatus(state, roadmap, 'php-http', 'done', TODAY)
    expect(noExam.ok).toBe(false)
    if (!noExam.ok) {
      expect(noExam.message).toMatch(/prova com o tutor/)
      expect(noExam.message).not.toMatch(/incremento/)
    }

    state = ok(setCheck(state, 'php-http', 'exam_done', true))
    expect(entry(ok(setThemeStatus(state, roadmap, 'php-http', 'done', TODAY)), 'php-http').status).toBe('done')
  })

  // US-04.AC-9
  it('marcar o incremento ou a prova mantém a etapa "estudando"', () => {
    let state = ok(setThemeStatus(emptyProgress(roadmap), roadmap, 'php-http', 'studying', TODAY))
    state = ok(setCheck(state, 'php-http', 'project_done', true))
    expect(entry(state, 'php-http')).toMatchObject({ status: 'studying', project_done: true, exam_done: false })
  })

  // US-04.AC-3: o vídeo é opcional
  it('o vídeo é opcional e pode ser marcado a qualquer momento', () => {
    let state = finish(emptyProgress(roadmap), 'php-http')
    state = ok(setCheck(state, 'php-http', 'video_done', true))
    expect(entry(state, 'php-http')).toMatchObject({ status: 'done', video_done: true })
  })

  // BR-06: uma etapa "feita" não perde o incremento nem a prova
  it('não desmarca o incremento nem a prova de uma etapa "feita"', () => {
    const state = finish(emptyProgress(roadmap), 'php-http')
    for (const key of ['project_done', 'exam_done'] as const) {
      const result = setCheck(state, 'php-http', key, false)
      expect(result.ok).toBe(false)
      if (!result.ok) expect(result.code).toBe('unmark-done-first')
    }
  })

  // US-04.AC-1, US-04.AC-4: a nota é uma linha
  it('a nota da etapa fica numa linha só', () => {
    const state = ok(setThemeNote(emptyProgress(roadmap), 'php-http', 'A IA disse 200;\na RFC 9110 diz 201.'))
    expect(entry(state, 'php-http').note).toBe('A IA disse 200; a RFC 9110 diz 201.')
  })

  // US-04.AC-5, BR-07
  it('conta os dias desde o início e avisa depois de 3 semanas', () => {
    const state = ok(setThemeStatus(emptyProgress(roadmap), roadmap, 'php-http', 'studying', '2026-11-01'))
    const http = entry(state, 'php-http')
    expect(LIMIT_DAYS).toBe(21)
    expect(daysStudying(http, '2026-11-22')).toBe(21)
    expect(isOverLimit(http, '2026-11-22')).toBe(false)
    expect(isOverLimit(http, '2026-11-23')).toBe(true)
    expect(daysStudying(entry(state, 'php-database'), TODAY)).toBeNull()
  })

  // US-04.AC-6 (BR-07)
  it('parar uma etapa exige a nota com o que faltou e a devolve para "a fazer"', () => {
    let state = ok(setThemeStatus(emptyProgress(roadmap), roadmap, 'php-http', 'studying', '2026-11-01'))
    const withoutNote = stopTheme(state, 'php-http')
    expect(withoutNote.ok).toBe(false)
    if (!withoutNote.ok) expect(withoutNote.code).toBe('needs-note')

    state = ok(setThemeNote(state, 'php-http', 'Faltou o teste de integração.'))
    const stopped = ok(stopTheme(state, 'php-http'))
    expect(entry(stopped, 'php-http')).toMatchObject({ status: 'todo', since: null, note: 'Faltou o teste de integração.' })
  })

  // US-04.AC-7, US-06.AC-1 (BR-12): o projeto real cresce com as etapas e só fica pronto com todas feitas
  it('o projeto real está em construção até todas as etapas do nível estarem feitas', () => {
    let state = emptyProgress(roadmap)
    expect(projectProgress(state, roadmap, 'J1')).toEqual({ done: 0, total: 3, status: 'todo' })

    state = ok(setThemeStatus(state, roadmap, 'php-http', 'studying', TODAY))
    expect(projectProgress(state, roadmap, 'J1')).toEqual({ done: 0, total: 3, status: 'building' })

    state = finish(finish(finish(emptyProgress(roadmap), 'php-http'), 'php-database'), 'node-http')
    expect(projectProgress(state, roadmap, 'J1')).toEqual({ done: 3, total: 3, status: 'done' })
  })

  it('filtra o progresso do J1 pela trilha escolhida', () => {
    const state = finish(finish(emptyProgress(roadmap), 'php-http'), 'php-database')
    expect(projectProgress(state, roadmap, 'J1', 'php')).toEqual({ done: 2, total: 2, status: 'done' })
    expect(projectProgress(state, roadmap, 'J1', 'node')).toEqual({ done: 0, total: 1, status: 'todo' })
  })

  // US-08.AC-5 (FR-16, R-47): status de leitura só nos livros
  it('marca o status de leitura de um livro, e não de uma referência', () => {
    const state = ok(setReading(emptyProgress(roadmap), 'ddia', 'reading'))
    expect(state.reading).toEqual([{ source_id: 'ddia', status: 'reading' }])
    expect(setReading(state, 'rfc-9110', 'read').ok).toBe(false)
  })

  // US-08.AC-7: regras conferidas também num arquivo importado
  it('aponta um progresso que quebra as regras', () => {
    const state = emptyProgress(roadmap)
    const twoStudying: ProgressState = {
      ...state,
      themes: state.themes.map((t) =>
        t.theme_id === 'php-http' || t.theme_id === 'php-database' ? { ...t, status: 'studying', since: TODAY } : t,
      ),
    }
    expect(checkProgressIntegrity(twoStudying, roadmap).join(' ')).toMatch(/estudando/)

    const doneWithoutExam: ProgressState = {
      ...state,
      themes: state.themes.map((t) => (t.theme_id === 'php-http' ? { ...t, status: 'done', project_done: true, note: 'ok' } : t)),
    }
    expect(checkProgressIntegrity(doneWithoutExam, roadmap).join(' ')).toMatch(/prova/)
    expect(checkProgressIntegrity(finish(state, 'php-http'), roadmap)).toEqual([])
  })

  // NFR-10: um progresso antigo continua valendo quando o mapa muda
  it('acerta um progresso antigo às etapas do mapa, sem perder etapa desconhecida', () => {
    const old: ProgressState = {
      formatVersion: 1,
      themes: [
        { theme_id: 'php-database', status: 'todo', project_done: true, exam_done: false, video_done: false, since: null, note: 'x' },
        { theme_id: 'removida', status: 'done', project_done: true, exam_done: true, video_done: false, since: null, note: 'antiga' },
      ],
      reading: [{ source_id: 'rfc-9110', status: 'read' }],
    }
    const normalized = normalizeProgress(old, roadmap)
    expect(normalized.themes.map((t) => t.theme_id)).toEqual(['php-http', 'php-database', 'node-http', 'cache', 'removida'])
    expect(entry(normalized, 'php-database')).toMatchObject({ project_done: true, note: 'x' })
    // a leitura fica só com os livros; uma referência antiga sai da lista de leitura
    expect(normalized.reading).toEqual([{ source_id: 'ddia', status: 'to_read' }])
  })

  // US-08.AC-10: só avisa de backup quando há o que perder
  it('sabe se já existe algum progresso', () => {
    const empty = emptyProgress(roadmap)
    expect(hasAnyProgress(empty)).toBe(false)
    expect(hasAnyProgress(ok(setThemeNote(empty, 'php-http', 'algo')))).toBe(true)
  })
})
