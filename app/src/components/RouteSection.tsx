import { useMemo, useState } from 'react'
import {
  isStepCompleted,
  orderedRouteSteps,
  ROUTE_LEVEL_HINT,
  ROUTE_LEVEL_LABEL,
  summarizeRoute,
} from '../domain/route'
import type { RouteLevel, RouteState, Theme } from '../domain/schemas'
import { Button, LEVEL_TAG, PANEL, Tag, TAG_HERE, TAG_TODO } from './ui'

const LEVEL_BADGE: Record<RouteLevel, string> = {
  beginner: LEVEL_TAG.junior,
  intermediate: TAG_HERE,
  advanced: LEVEL_TAG.senior,
}

export function RouteSection({
  themes,
  state,
  onToggleStep,
}: {
  themes: Theme[]
  state: RouteState
  onToggleStep: (stepId: string) => void
}) {
  const routedThemes = useMemo(() => themes.filter((t) => t.route.length > 0), [themes])
  const [selectedThemeId, setSelectedThemeId] = useState<string>(() => routedThemes[0]?.id ?? '')

  const activeTheme = routedThemes.find((t) => t.id === selectedThemeId) ?? routedThemes[0] ?? null

  if (!activeTheme) {
    return (
      <section aria-labelledby="route-empty-title" className={PANEL}>
        <h2 id="route-empty-title" className="m-0 text-h2 font-medium">
          Rota da etapa
        </h2>
        <p className="m-0 mt-2 text-small text-muted">Nenhuma etapa possui rota passo a passo definida ainda.</p>
      </section>
    )
  }

  const steps = orderedRouteSteps(activeTheme)
  const summary = summarizeRoute(steps, state)

  return (
    <div className="grid gap-8">
      <section aria-labelledby="route-title" className={PANEL}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-caption text-muted">Cronograma passo a passo da etapa</div>
            <h2 id="route-title" className="m-0 text-h2 font-medium">
              {activeTheme.name}
            </h2>
            <p className="m-0 mt-1 text-small text-muted">
              {summary.done} de {summary.total} passos concluídos
            </p>
          </div>

          <div className="text-right">
            <div className="font-mono text-h3 font-medium">{summary.percent}%</div>
            <div className="text-caption text-muted">da etapa</div>
          </div>
        </div>

        {routedThemes.length > 1 ? (
          <div role="group" aria-label="Etapas com rota" className="mt-4 flex flex-wrap gap-1.5">
            {routedThemes.map((t) => {
              const active = t.id === activeTheme.id
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedThemeId(t.id)}
                  className={`cursor-pointer rounded-pill border px-3 py-1 text-small font-medium transition-colors duration-150 ease-atlas ${
                    active ? 'border-junior bg-junior-bg text-junior-text' : 'border-border bg-bg text-muted hover:text-text'
                  }`}
                >
                  {t.name}
                </button>
              )
            })}
          </div>
        ) : null}

        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-pill bg-border" aria-hidden="true">
          <div className="h-full rounded-pill bg-junior transition-all duration-150 ease-atlas" style={{ width: `${summary.percent}%` }} />
        </div>

        {summary.nextStep ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-control border border-here bg-here-bg px-4 py-3 text-here-text">
            <div>
              <div className="text-caption font-medium uppercase">Próximo passo da rota</div>
              <div className="text-small font-medium">
                {summary.nextStep.order}. {summary.nextStep.title}
              </div>
              <div className="text-caption opacity-90">{ROUTE_LEVEL_HINT[summary.nextStep.level]}</div>
            </div>
            <Button variant="secondary" onClick={() => onToggleStep(summary.nextStep!.id)}>
              Concluir passo {summary.nextStep.order}
            </Button>
          </div>
        ) : (
          <div className="mt-5 rounded-control bg-success-bg px-4 py-3 text-small text-success-text">
            Todos os passos desta etapa estão concluídos!
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3 text-caption text-muted">
          <span className="font-medium text-text">Níveis dos exercícios:</span>
          <span className="inline-flex items-center gap-1.5">
            <Tag className={LEVEL_BADGE.beginner}>Iniciante</Tag> guiado
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Tag className={LEVEL_BADGE.intermediate}>Médio</Tag> semi-guiado
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Tag className={LEVEL_BADGE.advanced}>Avançado</Tag> autônomo / prova
          </span>
        </div>
      </section>

      <section aria-label="Linha de passos da etapa">
        <ol className="m-0 grid list-none gap-4 p-0">
          {steps.map((step, index) => {
            const done = isStepCompleted(state, step.id)
            const isNext = summary.nextStep?.id === step.id
            const isLast = index === steps.length - 1

            return (
              <li key={step.id} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 sm:gap-4">
                <div className="relative flex flex-col items-center">
                  <div
                    aria-hidden="true"
                    className={`z-10 flex size-9 shrink-0 items-center justify-center rounded-pill border-2 font-mono text-small font-medium ${
                      done
                        ? 'border-junior bg-junior text-bg'
                        : isNext
                          ? 'border-here bg-here-bg text-here-text'
                          : 'border-border bg-surface text-muted'
                    }`}
                  >
                    {done ? '✓' : step.order}
                  </div>
                  {!isLast ? (
                    <div
                      aria-hidden="true"
                      className={`mt-1 w-0.5 flex-1 ${done ? 'bg-junior' : 'bg-border'}`}
                    />
                  ) : null}
                </div>

                <div
                  className={`rounded-card border p-4 sm:p-5 ${
                    isNext
                      ? 'border-here bg-surface'
                      : done
                        ? 'border-junior bg-surface'
                        : 'border-border bg-surface'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-caption text-muted">Passo {String(step.order).padStart(2, '0')}</span>
                        <Tag className={LEVEL_BADGE[step.level]}>{ROUTE_LEVEL_LABEL[step.level]}</Tag>
                        {isNext ? <Tag className={TAG_HERE}>próximo</Tag> : null}
                        {done ? <Tag className={LEVEL_TAG.junior}>concluído</Tag> : <Tag className={TAG_TODO}>pendente</Tag>}
                      </div>
                      <h3 className="m-0 mt-1.5 text-h3 font-medium text-text">{step.title}</h3>
                      <p className="m-0 mt-1 text-small text-muted">
                        <span className="font-medium text-text">Prática:</span> {step.practice}
                      </p>
                    </div>

                    <Button
                      variant={done ? 'secondary' : 'primary'}
                      aria-pressed={done}
                      onClick={() => onToggleStep(step.id)}
                    >
                      {done ? 'Concluído ✓' : 'Marcar concluído'}
                    </Button>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
