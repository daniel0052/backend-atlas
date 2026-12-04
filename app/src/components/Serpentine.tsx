import { useEffect, useMemo, useRef, type KeyboardEvent } from 'react'
import { buildNodeLabel } from '../domain/labels'
import { COMPACT, layoutSerpentine, REGULAR, type PlacedStage, type Stage } from '../domain/serpentine'
import { useMediaQuery } from '../hooks'

const SEGMENT_MS = 350

interface Props {
  stages: Stage[]
  selectedKey: string | null
  onSelect: (key: string) => void
}

/**
 * A linha do roadmap em serpentina (BR-33): uma linha só, sem desenho de estrada. O trecho
 * percorrido se preenche até a etapa atual, e o ponto atual pulsa (NFR-12 desliga os dois).
 */
export function Serpentine({ stages, selectedKey, onSelect }: Props) {
  const compact = useMediaQuery('(max-width: 639px)')
  const { width, height, points, segments } = useMemo(
    () => layoutSerpentine(stages, compact ? COMPACT : REGULAR),
    [stages, compact],
  )

  // Na abertura, os trechos se preenchem um depois do outro; depois, um trecho novo anima na hora.
  const opening = useRef(true)
  useEffect(() => {
    opening.current = false
  }, [])
  const walkedCount = segments.filter((s) => s.walked).length
  const pulseDelay = opening.current ? walkedCount * SEGMENT_MS + 300 : 0

  return (
    <div
      role="group"
      aria-label={`Linha do roadmap, com ${stages.length} etapas. Cada ponto abre a etapa.`}
      className="atlas-road"
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full overflow-visible">
        <g aria-hidden="true">
          {segments.map((seg) => (
            <path key={seg.key} d={seg.d} className="atlas-track" style={{ stroke: `var(--${seg.level})` }} />
          ))}
        </g>
        <g aria-hidden="true">
          {segments
            .filter((seg) => seg.walked)
            .map((seg) => (
              <path
                key={`route:${seg.key}`}
                d={seg.d}
                pathLength={1}
                className="atlas-route"
                style={{
                  stroke: `var(--${seg.level})`,
                  animationDelay: `${opening.current ? (seg.walkOrder ?? 0) * SEGMENT_MS + 150 : 0}ms`,
                }}
              />
            ))}
        </g>
        {points.map((point) => (
          <StageNode
            key={point.stage.key}
            point={point}
            selected={point.stage.key === selectedKey}
            pulseDelay={pulseDelay}
            onSelect={onSelect}
          />
        ))}
        <g aria-hidden="true">
          {points
            .filter((p) => p.levelLabel || p.trackLabel)
            .map((p) => {
              // Empilha acima do ponto: "você está aqui", depois a trilha, depois o nível.
              const trackY = p.y - (p.stage.here ? 38 : 24)
              const levelY = p.trackLabel ? trackY - 15 : trackY - 2
              return (
                <g key={`labels:${p.stage.key}`}>
                  {p.trackLabel ? (
                    <text x={p.x} y={trackY} textAnchor="middle" className="t-track">
                      {p.trackLabel}
                    </text>
                  ) : null}
                  {p.levelLabel ? (
                    <text x={p.x} y={levelY} textAnchor="middle" className="t-level" style={{ fill: `var(--${p.stage.level}-text)` }}>
                      {p.levelLabel}
                    </text>
                  ) : null}
                </g>
              )
            })}
        </g>
      </svg>
    </div>
  )
}

function StageNode({
  point,
  selected,
  pulseDelay,
  onSelect,
}: {
  point: PlacedStage
  selected: boolean
  pulseDelay: number
  onSelect: (key: string) => void
}) {
  const { stage, x, y } = point
  const level = stage.level
  const isProject = stage.kind === 'project'

  function onKeyDown(event: KeyboardEvent<SVGGElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect(stage.key)
    }
  }

  const labelClass = stage.here ? 't-current' : stage.status === 'done' ? 't-strong' : undefined

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={buildNodeLabel(stage)}
      aria-current={stage.here ? 'step' : undefined}
      className="atlas-node"
      onClick={() => onSelect(stage.key)}
      onKeyDown={onKeyDown}
    >
      <circle cx={x} cy={y} r={isProject ? 21 : 19} className={`atlas-ring${selected ? ' is-selected' : ''}`} />

      {stage.here ? (
        <>
          <circle key={`pulse:${stage.key}`} cx={x} cy={y} r={11} className="atlas-pulse" style={{ animationDelay: `${pulseDelay}ms` }} />
          <circle cx={x} cy={y} r={isProject ? 13 : 11} strokeWidth={2.5} style={{ fill: 'var(--here-bg)', stroke: 'var(--here)' }} />
          <text x={x} y={y + 4} textAnchor="middle" className="t-here">
            {isProject ? stage.code : stage.number}
          </text>
          <text x={x} y={y - 22} textAnchor="middle" className="t-here">
            você está aqui
          </text>
        </>
      ) : isProject ? (
        <>
          <circle
            cx={x}
            cy={y}
            r={13}
            strokeWidth={2.5}
            style={{ fill: stage.status === 'done' ? `var(--${level}-bg)` : 'var(--bg)', stroke: `var(--${level})` }}
          />
          <text x={x} y={y + 4} textAnchor="middle" className="t-code" style={{ fill: `var(--${level}-text)` }}>
            {stage.code}
          </text>
        </>
      ) : stage.status === 'done' ? (
        <>
          <circle cx={x} cy={y} r={9} style={{ fill: `var(--${level})` }} />
          <path
            d={`M${x - 4} ${y} L${x - 1} ${y + 3} L${x + 4} ${y - 3}`}
            fill="none"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: `var(--${level}-bg)` }}
          />
        </>
      ) : (
        <circle cx={x} cy={y} r={8} strokeWidth={2} style={{ fill: 'var(--bg)', stroke: `var(--${level})` }} />
      )}

      <text x={x} y={y + (isProject ? 34 : 31)} textAnchor="middle" className={labelClass}>
        {isProject ? `projeto real${stage.status === 'done' ? ' ✓' : ''}` : stage.name}
      </text>
      {stage.here && stage.detail ? (
        <text x={x} y={y + 48} textAnchor="middle">
          {stage.detail}
        </text>
      ) : null}
    </g>
  )
}
