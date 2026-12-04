import type { Level, LevelId } from '../domain/schemas'
import type { Stage } from '../domain/serpentine'
import { Button, LEVEL_PILL } from './ui'
import { Serpentine } from './Serpentine'

interface Props {
  levels: Level[]
  stages: Stage[]
  summary: { where: string; counter: string; levelId: LevelId | null }
  selectedKey: string | null
  onSelect: (key: string) => void
}

/** Onde estou: o resumo, o stepper de nível, a linha em serpentina e a legenda (US-08.AC-2). */
export function RoadSection({ levels, stages, summary, selectedKey, onSelect }: Props) {
  const here = stages.find((s) => s.here)
  return (
    <section aria-labelledby="road-title">
      <h2 id="road-title" className="sr-only">
        Onde estou no roadmap
      </h2>
      <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-caption text-muted">Você está em</div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div className="text-h1 font-medium">{summary.where}</div>
            {here ? (
              <Button variant="secondary" className="px-3 py-1" onClick={() => onSelect(here.key)}>
                Abrir etapa
              </Button>
            ) : null}
          </div>
          <div className="text-caption text-muted">{summary.counter}</div>
        </div>
        <LevelStepper levels={levels} currentLevel={summary.levelId} />
      </div>

      <Serpentine stages={stages} selectedKey={selectedKey} onSelect={onSelect} />
      <Legend />
    </section>
  )
}

function LevelStepper({ levels, currentLevel }: { levels: Level[]; currentLevel: LevelId | null }) {
  const currentIndex = levels.findIndex((l) => l.id === currentLevel)
  return (
    <nav aria-label="Níveis" className="flex flex-wrap items-center gap-1.5">
      {levels.map((level, i) => (
        <span key={level.id} className="flex items-center gap-1.5">
          {i > 0 ? (
            <span aria-hidden="true" className="text-caption text-muted">
              ›
            </span>
          ) : null}
          {i === currentIndex ? (
            <span aria-current="step" className={`rounded-pill border px-3 py-1 text-[13px] ${LEVEL_PILL[level.id]}`}>
              {level.name}
            </span>
          ) : (
            <span className="rounded-pill border border-border bg-surface px-3 py-1 text-[13px] text-muted">
              {i < currentIndex ? `✓ ${level.name}` : level.name}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}

function Dot({ fill, stroke, r, width = 2 }: { fill: string; stroke?: string; r: number; width?: number }) {
  return (
    <svg width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true">
      <circle r={r} strokeWidth={width} style={{ fill, stroke }} />
    </svg>
  )
}

function Legend() {
  return (
    <div aria-hidden="true" className="mt-2 flex flex-wrap gap-x-[18px] gap-y-1.5 text-[13px] text-muted">
      <span className="inline-flex items-center gap-1.5">
        <Dot fill="var(--junior)" r={7} />
        feita
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Dot fill="var(--here-bg)" stroke="var(--here)" r={6.5} />
        você está aqui
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Dot fill="var(--bg)" stroke="var(--muted)" r={5.5} />a fazer
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Dot fill="var(--bg)" stroke="var(--muted)" r={6.5} width={2.5} />
        projeto real
      </span>
      <span>a cor da linha marca o nível</span>
    </div>
  )
}
