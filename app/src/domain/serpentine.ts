// A linha em serpentina (BR-33, R-40): começa à esquerda, vai para a direita, faz a curva e desce
// alternando. Um ponto por etapa; a cor da linha marca o nível. Geometria da prévia em design/preview.html.
import { findTrack, orderedThemes, projectProgress } from './rules'
import type { LevelId, ProgressState, Roadmap, ThemeProgress, TrackId } from './schemas'

export type StageStatus = 'done' | 'studying' | 'todo'

export interface Stage {
  /** `theme:<id>` ou `project:<código>`. */
  key: string
  kind: 'theme' | 'project'
  /** Id da etapa ou código do projeto. */
  id: string
  level: LevelId
  levelName: string
  track: TrackId | null
  /** Ex.: "PHP → Laravel". */
  trackPath: string | null
  name: string
  /** Número da etapa; os projetos reais são marcos, sem número. */
  number: number | null
  code: string | null
  status: StageStatus
  /** "Você está aqui": a etapa estudando ou, sem ela, a primeira etapa que falta. */
  here: boolean
  detail: string | null
}

/** O resumo da prova da etapa estudando, embaixo do ponto (ex.: "Projeto ✓ · prova a fazer"). */
function examDetail(entry: ThemeProgress): string {
  const project = entry.project_done ? 'Projeto ✓' : 'Projeto em andamento'
  const exam = entry.exam_done ? 'prova ✓' : 'prova a fazer'
  return `${project} · ${exam}`
}

export function buildStages(roadmap: Roadmap, progress: ProgressState, activeTrack?: TrackId): Stage[] {
  const entries = new Map(progress.themes.map((t) => [t.theme_id, t]))
  const themes = orderedThemes(roadmap).filter(
    (t) => !activeTrack || t.track_id === null || t.track_id === activeTrack,
  )
  const stages: Stage[] = []
  let number = 0

  for (const level of roadmap.levels) {
    for (const theme of themes.filter((t) => t.level_id === level.id)) {
      number += 1
      const entry = entries.get(theme.id)
      const status = entry?.status ?? 'todo'
      stages.push({
        key: `theme:${theme.id}`,
        kind: 'theme',
        id: theme.id,
        level: level.id,
        levelName: level.name,
        track: theme.track_id,
        trackPath: findTrack(roadmap, theme.track_id)?.path ?? null,
        name: theme.name,
        number,
        code: null,
        status,
        here: false,
        detail: status === 'studying' && entry ? examDetail(entry) : null,
      })
    }
    const project = roadmap.realProjects.find((p) => p.level_id === level.id)
    if (project) {
      // O projeto real fica pronto quando todas as etapas do nível estão feitas (BR-12).
      const { status } = projectProgress(progress, roadmap, project.code, activeTrack)
      stages.push({
        key: `project:${project.code}`,
        kind: 'project',
        id: project.code,
        level: level.id,
        levelName: level.name,
        track: null,
        trackPath: null,
        name: project.name,
        number: null,
        code: project.code,
        status: status === 'done' ? 'done' : 'todo',
        here: false,
        detail: null,
      })
    }
  }

  const studying = stages.findIndex((s) => s.status === 'studying')
  const here = studying >= 0 ? studying : stages.findIndex((s) => s.status !== 'done')
  if (here >= 0) stages[here] = { ...stages[here]!, here: true }
  return stages
}

export interface Geometry {
  width: number
  xLeft: number
  xRight: number
  rowGap: number
  top: number
  bottom: number
  perRow: number
}

/** A geometria da prévia: 5 pontos por linha. */
export const REGULAR: Geometry = { width: 760, xLeft: 80, xRight: 680, rowGap: 120, top: 74, bottom: 70, perRow: 5 }
/** Telas estreitas: 3 pontos por linha, para o texto não encolher. */
export const COMPACT: Geometry = { width: 380, xLeft: 70, xRight: 310, rowGap: 120, top: 74, bottom: 70, perRow: 3 }

export interface PlacedStage {
  stage: Stage
  x: number
  y: number
  row: number
  ltr: boolean
  /** Rótulo do nível em caixa alta, só no primeiro ponto de cada nível. */
  levelLabel: string | null
  /** Rótulo da trilha (ex.: "PHP → Laravel"), só no primeiro ponto de cada trilha. */
  trackLabel: string | null
}

export interface Segment {
  key: string
  d: string
  /** O nível da etapa de chegada dá a cor do trecho. */
  level: LevelId
  /** Trecho percorrido: chega numa etapa feita ou na etapa atual. */
  walked: boolean
  /** Ordem do trecho entre os percorridos, para a animação se preencher em sequência. */
  walkOrder: number | null
}

export function layoutSerpentine(stages: Stage[], g: Geometry): { width: number; height: number; points: PlacedStage[]; segments: Segment[] } {
  const step = g.perRow > 1 ? (g.xRight - g.xLeft) / (g.perRow - 1) : 0
  const seenLevels = new Set<LevelId>()
  let previousTrack: TrackId | null = null

  const points = stages.map((stage, i): PlacedStage => {
    const row = Math.floor(i / g.perRow)
    const col = i % g.perRow
    const ltr = row % 2 === 0
    const firstOfLevel = !seenLevels.has(stage.level)
    seenLevels.add(stage.level)
    const firstOfTrack = stage.track !== null && stage.track !== previousTrack
    if (stage.kind === 'theme') previousTrack = stage.track
    return {
      stage,
      row,
      ltr,
      x: ltr ? g.xLeft + col * step : g.xRight - col * step,
      y: g.top + row * g.rowGap,
      levelLabel: firstOfLevel ? stage.levelName.toLocaleUpperCase('pt-BR') : null,
      trackLabel: firstOfTrack ? stage.trackPath : null,
    }
  })

  const radius = g.rowGap / 2
  let walkOrder = 0
  const segments: Segment[] = []
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!
    const b = points[i]!
    const d =
      a.row === b.row
        ? `M${a.x} ${a.y} H${b.x}`
        : `M${a.x} ${a.y} A${radius} ${radius} 0 0 ${a.ltr ? 1 : 0} ${b.x} ${b.y}`
    const walked = b.stage.status === 'done' || b.stage.here
    segments.push({
      key: `${a.stage.key}>${b.stage.key}`,
      d,
      level: b.stage.level,
      walked,
      walkOrder: walked ? walkOrder++ : null,
    })
  }

  const rows = Math.max(1, Math.ceil(stages.length / g.perRow))
  return { width: g.width, height: g.top + (rows - 1) * g.rowGap + g.bottom, points, segments }
}

/** O resumo do topo: onde o estudante está e o contador do nível (BR-33). */
export function summarize(stages: Stage[], roadmap: Roadmap): { where: string; counter: string; levelId: LevelId | null } {
  const here = stages.find((s) => s.here)
  if (!here) {
    const last = roadmap.levels.at(-1)?.id ?? null
    return { where: 'Roadmap completo', counter: `${stages.length} de ${stages.length} etapas feitas`, levelId: last }
  }
  const inLevel = stages.filter((s) => s.level === here.level)
  const done = inLevel.filter((s) => s.status === 'done').length
  const prefix = here.kind === 'theme' ? `Etapa ${here.number}` : `Projeto ${here.code}`
  return {
    where: here.kind === 'theme' ? here.name : `${here.code} · ${here.name}`,
    counter: `${prefix} · ${done} de ${inLevel.length} feitas no ${here.levelName.toLocaleLowerCase('pt-BR')}`,
    levelId: here.level,
  }
}
