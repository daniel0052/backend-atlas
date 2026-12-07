import { describe, expect, it } from 'vitest'
import { realRoadmap, TODAY } from '../test/fixtures'
import { emptyProgress, setCheck, setThemeNote, setThemeStatus, type RuleResult } from './rules'
import type { ProgressState } from './schemas'
import { buildStages, COMPACT, layoutSerpentine, REGULAR, summarize } from './serpentine'

function ok(result: RuleResult): ProgressState {
  if (!result.ok) throw new Error(result.message)
  return result.state
}

function done(state: ProgressState, themeId: string): ProgressState {
  let s = ok(setThemeStatus(state, realRoadmap, themeId, 'studying', TODAY))
  s = ok(setCheck(s, themeId, 'project_done', true))
  s = ok(setCheck(s, themeId, 'exam_done', true))
  s = ok(setThemeNote(s, themeId, 'feita'))
  return ok(setThemeStatus(s, realRoadmap, themeId, 'done', TODAY))
}

/** PHP e HTTP feitos; Banco de dados estudando, com o incremento no projeto pronto. */
function sampleProgress(): ProgressState {
  let state = done(done(emptyProgress(realRoadmap), 'php-language'), 'php-http')
  state = ok(setThemeStatus(state, realRoadmap, 'php-database', 'studying', TODAY))
  return ok(setCheck(state, 'php-database', 'project_done', true))
}

const phpJuniorIds = realRoadmap.themes.filter((t) => t.level_id === 'junior' && t.track_id === 'php').map((t) => t.id)

describe('linha em serpentina (US-08.AC-2)', () => {
  const stages = buildStages(realRoadmap, sampleProgress(), 'php')

  it('põe as etapas em ordem, numera as etapas e deixa os projetos reais como marcos', () => {
    expect(stages.map((s) => s.code ?? s.name).slice(0, 9)).toEqual([
      'PHP', 'HTTP', 'Banco de dados', 'Laravel', 'Testes', 'Autenticação', 'JavaScript no navegador', 'React', 'Docker',
    ])
    expect(stages).toHaveLength(27)
    expect(stages.filter((s) => s.kind === 'theme').map((s) => s.number)).toEqual(
      Array.from({ length: 24 }, (_, i) => i + 1),
    )
    expect(stages.filter((s) => s.kind === 'project').map((s) => [s.code, s.number])).toEqual([
      ['J1', null], ['P1', null], ['S1', null],
    ])
    expect(stages[11]!.code).toBe('J1')
  })

  it('marca feita, estudando e a fazer, e põe "você está aqui" na etapa estudando', () => {
    expect(stages.slice(0, 4).map((s) => s.status)).toEqual(['done', 'done', 'studying', 'todo'])
    expect(stages.filter((s) => s.here).map((s) => s.name)).toEqual(['Banco de dados'])
    expect(stages[2]!.detail).toBe('Projeto ✓ · prova a fazer')
    expect(stages[2]!.trackPath).toBe('PHP → Laravel')
  })

  it('sem etapa estudando, "você está aqui" fica na primeira etapa que falta', () => {
    const fresh = buildStages(realRoadmap, done(emptyProgress(realRoadmap), 'php-language'), 'php')
    expect(fresh.filter((s) => s.here).map((s) => s.name)).toEqual(['HTTP'])
  })

  // US-04.AC-7, BR-12: o projeto real fica pronto quando todas as etapas do nível estão feitas
  it('o J1 fica pronto quando as etapas da trilha escolhida estão feitas, e a linha segue para o pleno', () => {
    const allPhpJunior = phpJuniorIds.reduce((state, id) => done(state, id), emptyProgress(realRoadmap))
    const after = buildStages(realRoadmap, allPhpJunior, 'php')
    expect(after.find((s) => s.code === 'J1')?.status).toBe('done')
    expect(after.filter((s) => s.here).map((s) => s.name)).toEqual(['Banco de dados avançado'])
    expect(stages.find((s) => s.code === 'J1')?.status).toBe('todo')
  })

  it('filtra o júnior pela trilha JS/TS quando selecionada', () => {
    const nodeStages = buildStages(realRoadmap, emptyProgress(realRoadmap), 'node')
    expect(nodeStages[0]?.name).toBe('Node.js')
    expect(nodeStages[0]?.trackPath).toBe('JS/TS → Node.js → Express')
    expect(nodeStages.some((s) => s.id === 'php-language')).toBe(false)
    expect(nodeStages.some((s) => s.id === 'node-javascript')).toBe(true)
  })

  it('começa à esquerda, vai para a direita e desce alternando', () => {
    const { points } = layoutSerpentine(stages, REGULAR)
    const row0 = points.slice(0, 5)
    const row1 = points.slice(5, 10)
    expect(row0[0]!.x).toBe(REGULAR.xLeft)
    expect(row0.map((p) => p.x)).toEqual([...row0.map((p) => p.x)].sort((a, b) => a - b))
    expect(row1.map((p) => p.x)).toEqual([...row1.map((p) => p.x)].sort((a, b) => b - a))
    expect(row1[0]!.x).toBe(REGULAR.xRight)
    expect(row1[0]!.y - row0[0]!.y).toBe(REGULAR.rowGap)
  })

  it('liga as etapas da mesma linha com uma reta e muda de linha com uma curva', () => {
    const { segments } = layoutSerpentine(stages, REGULAR)
    expect(segments).toHaveLength(stages.length - 1)
    expect(segments[0]!.d).toMatch(/^M\S+ \S+ H\S+$/)
    expect(segments[4]!.d).toMatch(/ A60 60 0 0 1 /)
    expect(segments[9]!.d).toMatch(/ A60 60 0 0 0 /)
  })

  it('pinta cada trecho com o nível da etapa de chegada e percorre até a etapa atual', () => {
    const { segments } = layoutSerpentine(stages, REGULAR)
    expect(segments.slice(0, 3).map((s) => s.walked)).toEqual([true, true, false])
    expect(segments[0]!.level).toBe('junior')
    expect(segments[11]!.level).toBe('mid')
    expect(segments.filter((s) => s.walked).map((s) => s.walkOrder)).toEqual([0, 1])
  })

  it('põe o rótulo de cada nível e de cada trilha no primeiro ponto dele', () => {
    const { points } = layoutSerpentine(stages, REGULAR)
    expect(points.filter((p) => p.levelLabel).map((p) => [p.stage.name, p.levelLabel])).toEqual([
      ['PHP', 'JÚNIOR'],
      ['Banco de dados avançado', 'PLENO'],
      ['DDD', 'SÊNIOR'],
    ])
    expect(points.filter((p) => p.trackLabel).map((p) => [p.stage.name, p.trackLabel])).toEqual([
      ['PHP', 'PHP → Laravel'],
    ])
  })

  it('no modo compacto, põe 3 pontos por linha', () => {
    const { points } = layoutSerpentine(stages, COMPACT)
    expect(points[3]!.y).toBe(points[0]!.y + COMPACT.rowGap)
    expect(points[3]!.x).toBe(COMPACT.xRight)
  })

  it('o resumo do topo diz a etapa e quantas estão feitas no nível', () => {
    const summary = summarize(stages, realRoadmap)
    expect(summary.where).toBe('Banco de dados')
    expect(summary.counter).toBe('Etapa 3 · 2 de 12 feitas no júnior')
    expect(summary.levelId).toBe('junior')
  })
})
