import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { NOW, realCollege } from '../test/fixtures'
import {
  emptyCollegeState,
  exportCollege,
  findSubjectProgress,
  importCollege,
  setSubjectStatus,
  summarizeCollege,
  updateSubjectReflection,
} from './college'
import { parseCollege } from './schemas'
import { toJson } from './transfer'

const repoCollege: unknown = JSON.parse(
  readFileSync(resolve(import.meta.dirname, '../../../data/college.json'), 'utf8'),
)

describe('faculdade (Sistemas para Internet)', () => {
  it('o data/college.json do repositório passa pelo esquema com 6 períodos e 33 matérias', () => {
    const parsed = parseCollege(repoCollege)
    expect(parsed.ok ? [] : parsed.issues).toEqual([])
    expect(realCollege.semesters).toEqual([1, 2, 3, 4, 5, 6])
    expect(realCollege.subjects).toHaveLength(33)
  })

  it('permite várias matérias em "Fazendo" ao mesmo tempo e atualiza o resumo', () => {
    let state = emptyCollegeState(realCollege)
    state = setSubjectStatus(state, 'html-css', 'done', NOW)
    state = setSubjectStatus(state, 'fundamentos-programacao', 'doing', NOW)
    state = setSubjectStatus(state, 'servidores-web', 'doing', NOW)

    expect(findSubjectProgress(state, 'html-css')?.status).toBe('done')
    expect(findSubjectProgress(state, 'fundamentos-programacao')?.status).toBe('doing')
    expect(findSubjectProgress(state, 'servidores-web')?.status).toBe('doing')
    expect(summarizeCollege(state, realCollege)).toEqual({
      total: 33,
      done: 1,
      doing: 2,
      todo: 30,
    })
  })

  it('salva o que aprendi, maior dificuldade e anotações gerais e exporta/importa com validação', () => {
    let state = emptyCollegeState(realCollege)
    state = setSubjectStatus(state, 'backend', 'doing', NOW)
    state = updateSubjectReflection(
      state,
      'backend',
      {
        learned: 'Rotas HTTP e conexão com MySQL usando PDO.',
        difficulty: 'Entender transações e tratamento de exceções.',
        notes: 'Revisar preparação de queries.',
      },
      NOW,
    )

    const exported = toJson(exportCollege(state, NOW))
    const restored = importCollege(exported, realCollege)
    expect(restored.ok).toBe(true)
    if (!restored.ok) return
    expect(findSubjectProgress(restored.value, 'backend')).toMatchObject({
      status: 'doing',
      learned: 'Rotas HTTP e conexão com MySQL usando PDO.',
      difficulty: 'Entender transações e tratamento de exceções.',
      notes: 'Revisar preparação de queries.',
      updated_at: NOW.toISOString(),
    })

    const bad = importCollege('{"formatVersion":99,"subjects":[]}', realCollege)
    expect(bad.ok).toBe(false)
  })
})
