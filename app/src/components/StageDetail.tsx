import { useState, type ReactNode } from 'react'
import { formatDate } from '../domain/dates'
import {
  daysStudying,
  isOverLimit,
  LIMIT_DAYS,
  PROJECT_STATUS_LABEL,
  STATUS_LABEL,
  type CheckKey,
  type ProjectStatus,
  type RuleResult,
} from '../domain/rules'
import type { Note, RealProject, Source, Theme, ThemeProgress, ThemeStatus, Track } from '../domain/schemas'
import type { Stage } from '../domain/serpentine'
import { Notebook } from './Notebook'
import { Alert, Button, ExternalLink, FIELD, LABEL, LEVEL_TAG, PANEL, Tag, TAG_HERE, TAG_TODO } from './ui'

export interface ThemeActions {
  setStatus: (themeId: string, status: ThemeStatus) => RuleResult
  setCheck: (themeId: string, key: CheckKey, value: boolean) => RuleResult
  setNote: (themeId: string, note: string) => RuleResult
  stop: (themeId: string) => RuleResult
}

export interface NotebookActions {
  add: (themeId: string, text: string) => { ok: true } | { ok: false; message: string }
  remove: (note: Note) => void
}

const ORDER: ThemeStatus[] = ['todo', 'studying', 'done']
const KIND_TAG: Record<Source['kind'], string> = { docs: 'doc', rfc: 'rfc', spec: 'spec', book: 'livro' }
const pad = (n: number | null) => String(n ?? 0).padStart(2, '0')

function StatusTag({ stage }: { stage: Stage }) {
  if (stage.here) return <Tag className={TAG_HERE}>você está aqui</Tag>
  if (stage.status === 'done') return <Tag className={LEVEL_TAG[stage.level]}>feita</Tag>
  if (stage.status === 'studying') return <Tag className={TAG_HERE}>estudando</Tag>
  return <Tag className={TAG_TODO}>a fazer</Tag>
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-1 text-small font-medium text-muted">{title}</h3>
      {children}
    </div>
  )
}

/** Um item da prova da etapa, sobre o papel azul. */
function CheckRow({
  id,
  label,
  checked,
  hint,
  onChange,
}: {
  id: string
  label: string
  checked: boolean
  hint?: ReactNode
  onChange: (value: boolean) => void
}) {
  return (
    <li>
      <label className="inline-flex cursor-pointer items-start gap-2.5">
        <input
          type="checkbox"
          className="mt-1 size-4 shrink-0 accent-blueprint-accent"
          checked={checked}
          aria-describedby={hint ? `${id}-hint` : undefined}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="text-blueprint-text">{label}</span>
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="m-0 ml-[26px] mt-1 text-small text-blueprint-muted">
          {hint}
        </p>
      ) : null}
    </li>
  )
}

/**
 * A vista de uma etapa (US-08.AC-3): o que entra no projeto e a prova, em blueprint (R-48);
 * o status, a nota e as fontes, separadas em referências e livros (R-47); o caderno ao lado.
 */
export function ThemeDetail({
  stage,
  theme,
  track,
  projectCode,
  entry,
  references,
  books,
  notes,
  today,
  actions,
  notebook,
}: {
  stage: Stage
  theme: Theme
  track: Track | undefined
  projectCode: string | null
  entry: ThemeProgress
  references: Source[]
  books: Source[]
  notes: Note[]
  today: string
  actions: ThemeActions
  notebook: NotebookActions
}) {
  const [error, setError] = useState<string | null>(null)
  const run = (result: RuleResult) => setError(result.ok ? null : result.message)
  const days = daysStudying(entry, today)
  const overLimit = isOverLimit(entry, today)
  const projectDir = track && projectCode ? `${track.lab_dir}/projects/${projectCode.toLowerCase()}/` : null
  const check = (key: CheckKey) => (value: boolean) => run(actions.setCheck(theme.id, key, value))

  return (
    <div className="grid gap-3 sm:gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className={PANEL}>
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-caption text-muted">
              {[`Etapa ${stage.number}`, stage.levelName, track?.path].filter(Boolean).join(' · ')}
            </div>
            <h2 className="m-0 text-h2 font-medium">{theme.name}</h2>
          </div>
          <StatusTag stage={stage} />
        </div>
        {theme.order_note ? (
          <p className="m-0 -mt-2 mb-4 text-small text-muted">
            <span className="font-medium text-text">Por que nesta posição:</span> {theme.order_note}
          </p>
        ) : null}

        <div role="group" aria-label="No projeto e prova da etapa" className="atlas-blueprint rounded-card p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="atlas-blueprint-label">
              {projectCode ? `${projectCode} · incremento ${pad(stage.number)}` : 'No projeto'}
            </span>
            {projectDir ? <code className="atlas-blueprint-code">{projectDir}</code> : null}
          </div>
          <p className="m-0 mt-3 leading-relaxed text-blueprint-text">{theme.project_step || 'Definido quando o nível começar.'}</p>

          <div className="my-4 border-t border-dashed border-blueprint-line" />

          <span className="atlas-blueprint-label">Prova da etapa</span>
          <ul className="m-0 mt-3 grid list-none gap-3 p-0">
            <CheckRow
              id={`${theme.id}-project`}
              label="Incremento no projeto funcionando, com testes passando"
              checked={entry.project_done}
              onChange={check('project_done')}
            />
            <CheckRow
              id={`${theme.id}-exam`}
              label="Prova com o tutor feita"
              checked={entry.exam_done}
              hint={
                theme.tutor ? (
                  <>
                    Rode <code className="atlas-blueprint-code">{`/tutor ${theme.tutor} prova`}</code>: a IA faz as perguntas,
                    como numa entrevista técnica.
                  </>
                ) : (
                  'O assunto do tutor sai quando o nível começar.'
                )
              }
              onChange={check('exam_done')}
            />
            <CheckRow
              id={`${theme.id}-video`}
              label="Vídeo explicando a etapa (opcional)"
              checked={entry.video_done}
              hint={
                track ? (
                  <>
                    Guarde em <code className="atlas-blueprint-code">{`${track.lab_dir}/exams/`}</code>.
                  </>
                ) : undefined
              }
              onChange={check('video_done')}
            />
          </ul>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="theme-status" className={LABEL}>
              Status da etapa
            </label>
            <select
              id="theme-status"
              className={FIELD}
              value={entry.status}
              onChange={(e) => run(actions.setStatus(theme.id, e.target.value as ThemeStatus))}
            >
              {ORDER.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABEL[status]}
                </option>
              ))}
            </select>
            <p className="m-0 mt-1 text-caption text-muted">
              {days !== null
                ? `Estudando desde ${formatDate(entry.since!)} · ${days} ${days === 1 ? 'dia' : 'dias'} de até ${LIMIT_DAYS}`
                : 'Uma etapa por vez.'}
            </p>
          </div>
          <div>
            <label htmlFor="theme-note" className={LABEL}>
              Nota da etapa
            </label>
            <input
              id="theme-note"
              type="text"
              className={FIELD}
              value={entry.note}
              placeholder="O que aprendi, ou onde a IA divergiu da fonte"
              onChange={(e) => run(actions.setNote(theme.id, e.target.value))}
            />
            <p className="m-0 mt-1 text-caption text-muted">Uma linha. Vai no export público.</p>
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 empty:hidden">
          {overLimit ? (
            <Alert
              kind="warning"
              title={`Passou do limite de ${LIMIT_DAYS / 7} semanas.`}
              action={
                <Button variant="secondary" onClick={() => run(actions.stop(theme.id))}>
                  Parar a etapa
                </Button>
              }
            >
              Escreva na nota o que faltou e pare: a etapa volta para "a fazer" e precisa virar "feita" antes de o projeto ficar pronto.
            </Alert>
          ) : null}
          {error ? <Alert kind="danger" title="Ainda não.">{error}</Alert> : null}
        </div>

        <hr className="my-5 border-0 border-t border-border" />

        <div className="grid gap-4 sm:grid-cols-2">
          <Block title="Referências">
            {references.length > 0 ? (
              <ul aria-label="Referências" className="m-0 grid list-none gap-2 p-0">
                {references.map((source) => (
                  <li key={source.id} className="text-small">
                    <span className="mr-1.5 rounded-control border border-border px-1.5 py-px font-mono text-caption uppercase text-muted">
                      {KIND_TAG[source.kind]}
                    </span>
                    {source.url ? <ExternalLink href={source.url}>{source.title}</ExternalLink> : source.title}
                    {source.chapters ? <span className="block text-caption text-muted">{source.chapters}</span> : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="m-0 text-small text-muted">Nenhuma nesta etapa.</p>
            )}
          </Block>
          <Block title="Livros">
            {books.length > 0 ? (
              <ul aria-label="Livros" className="m-0 grid list-none gap-2 p-0">
                {books.map((book) => (
                  <li key={book.id} className="border-l-2 border-muted pl-3 text-small">
                    <span className="font-medium">{book.url ? <ExternalLink href={book.url}>{book.title}</ExternalLink> : book.title}</span>
                    <span className="block text-caption text-muted">
                      {book.author}
                      {book.chapters ? ` · ${book.chapters}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="m-0 text-small text-muted">Nenhum nesta etapa.</p>
            )}
          </Block>
        </div>
      </div>

      <Notebook themeId={theme.id} themeName={theme.name} notes={notes} actions={notebook} />
    </div>
  )
}

export interface PlanStep {
  stage: Stage
  theme: Theme
}

export interface PlanGroup {
  track: Track | undefined
  steps: PlanStep[]
}

const MARKER: Record<Stage['status'], string> = { done: '✓', studying: '●', todo: '○' }

/**
 * A planta do projeto real (US-04.AC-7, R-48): o incremento de cada etapa, por trilha, num papel
 * de blueprint. O status vem das etapas do nível (BR-12).
 */
export function ProjectDetail({
  stage,
  project,
  progress,
  groups,
}: {
  stage: Stage
  project: RealProject
  progress: { done: number; total: number; status: ProjectStatus }
  groups: PlanGroup[]
}) {
  return (
    <div role="group" aria-label={`Planta do projeto ${project.code}`} className="atlas-blueprint rounded-card p-5 sm:p-6">
      <span className="atlas-blueprint-label">Planta do projeto · {stage.levelName}</span>
      <h2 className="m-0 mt-2 text-h2 font-medium text-blueprint-text">
        {project.code} · {project.name}
      </h2>
      {project.pitch ? <p className="m-0 mt-2 max-w-[70ch] text-blueprint-muted">{project.pitch}</p> : null}
      <p className="m-0 mt-3 font-mono text-small text-blueprint-accent">
        {PROJECT_STATUS_LABEL[progress.status]} · {progress.done} de {progress.total} etapas feitas
      </p>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {groups.map((group) => {
          const name = group.track?.path ?? 'Etapas'
          const link = project.links.find((l) => l.track_id === group.track?.id)
          return (
            <section key={name}>
              <h3 className="atlas-blueprint-label m-0 mb-2 border-b border-dashed border-blueprint-line pb-1.5">{name}</h3>
              <ol aria-label={name} className="m-0 grid list-none gap-2 p-0">
                {group.steps.map(({ stage: step, theme }) => (
                  <li key={step.key} className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-2">
                    <span
                      className={`font-mono text-small ${step.status === 'todo' ? 'text-blueprint-muted' : 'text-blueprint-accent'}`}
                      aria-label={STATUS_LABEL[step.status]}
                    >
                      {MARKER[step.status]} {pad(step.number)}
                    </span>
                    <span>
                      <span className={`block ${step.here ? 'font-medium' : ''} text-blueprint-text`}>{theme.name}</span>
                      {theme.project_step ? <span className="block text-small text-blueprint-muted">{theme.project_step}</span> : null}
                    </span>
                  </li>
                ))}
              </ol>
              {group.track ? (
                <p className="m-0 mt-3 text-small text-blueprint-muted">
                  {link?.repo_url ? (
                    <a href={link.repo_url} target="_blank" rel="noopener noreferrer" className="text-blueprint-text underline">
                      Repositório
                    </a>
                  ) : (
                    'Repositório: ainda não criado'
                  )}
                  {' · '}
                  {link?.deploy_url ? (
                    <a href={link.deploy_url} target="_blank" rel="noopener noreferrer" className="text-blueprint-text underline">
                      Demo
                    </a>
                  ) : (
                    'demo: ainda sem deploy'
                  )}
                </p>
              ) : null}
            </section>
          )
        })}
      </div>
    </div>
  )
}
