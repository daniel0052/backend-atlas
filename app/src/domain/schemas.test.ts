import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { fixtureInput } from '../test/fixtures'
import { isBook, NotebookFileSchema, parseRoadmap, ProgressFileSchema } from './schemas'

// Caminhos como texto: no ambiente jsdom, o URL global não é o do Node.
const repoRoadmap: unknown = JSON.parse(
  readFileSync(resolve(import.meta.dirname, '../../../data/roadmap.json'), 'utf8'),
)

function clone<T>(value: T): T {
  return structuredClone(value)
}

function mustParseRepo() {
  const result = parseRoadmap(repoRoadmap)
  if (!result.ok) throw new Error(result.issues.join('\n'))
  return result.value
}

describe('roadmap.json (US-03, US-08)', () => {
  // US-03.AC-15
  it('o data/roadmap.json do repositório passa pelo esquema', () => {
    const result = parseRoadmap(repoRoadmap)
    expect(result.ok ? [] : result.issues).toEqual([])
  })

  // US-03.AC-4, US-03.AC-13 (BR-30): a trilha PHP inteira vem antes da Node, e cada uma começa pela linguagem
  it('no júnior, a trilha PHP vem inteira antes da Node, e cada trilha começa pela linguagem', () => {
    const roadmap = mustParseRepo()
    const junior = roadmap.themes.filter((t) => t.level_id === 'junior').sort((a, b) => a.order - b.order)
    const tracks = junior.map((t) => t.track_id)
    expect(tracks.indexOf('node')).toBeGreaterThan(tracks.lastIndexOf('php'))
    expect(junior.find((t) => t.track_id === 'php')?.tutor).toBe('php')
    expect(junior.find((t) => t.track_id === 'node')?.tutor).toBe('node')
    // o framework vem depois da linguagem, do HTTP e do banco de dados
    const laravel = junior.findIndex((t) => t.tutor === 'laravel')
    expect(junior.slice(0, laravel).map((t) => t.tutor)).toEqual(['php', 'http', 'mysql'])
  })

  // US-08.AC-11 (negativo): o mapa diz o que entra no projeto em uma linha; não traz aulas
  it('o que entra no projeto em cada etapa é uma linha curta, sem aula', () => {
    for (const theme of mustParseRepo().themes) {
      expect(theme.project_step).not.toMatch(/\n/)
      expect(theme.project_step.length).toBeLessThanOrEqual(200)
    }
  })

  // US-03.AC-14, US-08.AC-5 (R-47): a estante separa livros e referências
  it('a estante tem livros e referências', () => {
    const sources = mustParseRepo().sources
    expect(sources.some(isBook)).toBe(true)
    expect(sources.some((s) => !isBook(s))).toBe(true)
  })

  // US-03.AC-13
  it('recusa uma etapa com trilha desconhecida', () => {
    const input = clone(fixtureInput)
    input.themes[0]!.track_id = 'python'
    expect(parseRoadmap(input).ok).toBe(false)
  })

  // US-03.AC-13: toda etapa do júnior pertence a uma trilha
  it('recusa uma etapa do júnior sem trilha', () => {
    const input = clone(fixtureInput) as { themes: Array<Record<string, unknown>> }
    delete input.themes[0]!.track_id
    const result = parseRoadmap(input)
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.issues.join(' ')).toContain('trilha')
  })

  // NFR-SEC-12: link de fonte só https (nada de javascript:)
  it('recusa uma fonte com link que não é https', () => {
    const input = clone(fixtureInput)
    input.sources[0]!.url = 'javascript:alert(1)'
    expect(parseRoadmap(input).ok).toBe(false)
  })

  // US-03.AC-15
  it('recusa uma etapa que aponta para uma fonte que não está na estante', () => {
    const input = clone(fixtureInput)
    input.themes[1]!.source_ids = ['nao-existe']
    const result = parseRoadmap(input)
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.issues.join(' ')).toContain('nao-existe')
  })

  // US-03.AC-15
  it('recusa ids repetidos', () => {
    const input = clone(fixtureInput)
    input.themes[1]!.id = 'php-http'
    expect(parseRoadmap(input).ok).toBe(false)
  })

  // FR-06: toda etapa do júnior tem ao menos uma fonte
  it('recusa uma etapa do júnior sem fonte', () => {
    const input = clone(fixtureInput)
    input.themes[0]!.source_ids = []
    expect(parseRoadmap(input).ok).toBe(false)
  })

  // NFR-10
  it('recusa outra versão do formato', () => {
    expect(parseRoadmap({ ...clone(fixtureInput), formatVersion: 2 }).ok).toBe(false)
  })
})

describe('progress.json e notebook.json (US-04, US-08)', () => {
  const progressFile = {
    formatVersion: 1,
    exportedAt: '2026-12-03T15:00:00.000Z',
    themes: [
      { theme_id: 'php-http', status: 'studying', project_done: true, exam_done: false, video_done: false, since: '2026-11-28', note: '' },
    ],
    reading: [{ source_id: 'ddia', status: 'reading' }],
  }

  // US-04.AC-10
  it('aceita um progress.json bem formado', () => {
    expect(ProgressFileSchema.safeParse(progressFile).success).toBe(true)
  })

  // US-08.AC-7
  it('recusa um status desconhecido', () => {
    const bad = clone(progressFile)
    bad.themes[0]!.status = 'paused'
    expect(ProgressFileSchema.safeParse(bad).success).toBe(false)
  })

  // US-08.AC-7, NFR-SEC-12: o progresso público não aceita campos a mais (como o caderno)
  it('recusa um progress.json com o caderno dentro', () => {
    expect(ProgressFileSchema.safeParse({ ...progressFile, notes: [] }).success).toBe(false)
  })

  // US-08.AC-6
  it('aceita um notebook.json bem formado', () => {
    const notebook = {
      formatVersion: 1,
      exportedAt: '2026-12-03T15:00:00.000Z',
      notes: [{ theme_id: 'php-http', created_at: '2026-12-03T14:00:00.000Z', text: 'GET é seguro e idempotente.' }],
    }
    expect(NotebookFileSchema.safeParse(notebook).success).toBe(true)
  })
})
