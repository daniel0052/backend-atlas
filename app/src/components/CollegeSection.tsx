import { useEffect, useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent, type MouseEvent } from 'react'
import {
  findSubjectProgress,
  hasSubjectNotes,
  SUBJECT_STATUS_LABEL,
  SUBJECT_TAG_LABEL,
  summarizeCollege,
  type ReflectionPatch,
} from '../domain/college'
import { formatDateTime } from '../domain/dates'
import {
  COLLEGE_TEXT_MAX_LENGTH,
  type CollegeCurriculum,
  type CollegeState,
  type Subject,
  type SubjectProgress,
  type SubjectStatus,
  type SubjectTag,
} from '../domain/schemas'
import { Alert, Button, FIELD, LABEL, LEVEL_TAG, PANEL, Tag, TAG_HERE, TAG_TODO } from './ui'
import type { TransferMessage } from './BackupSection'

type StatusFilter = 'all' | SubjectStatus
type TagFilter = 'all' | Exclude<SubjectTag, 'core'>

const STATUS_ORDER: SubjectStatus[] = ['todo', 'doing', 'done']

const TAG_CLASS: Record<SubjectTag, string> = {
  php: LEVEL_TAG.junior,
  js: TAG_HERE,
  extension: LEVEL_TAG.senior,
  core: TAG_TODO,
}

const STATUS_CLASS: Record<SubjectStatus, string> = {
  todo: TAG_TODO,
  doing: TAG_HERE,
  done: LEVEL_TAG.junior,
}

export interface CollegeActions {
  setStatus: (subjectId: string, status: SubjectStatus) => void
  updateReflection: (subjectId: string, patch: ReflectionPatch) => void
  exportFile: () => void
  importFile: (file: File) => void
}

export function CollegeSection({
  curriculum,
  state,
  transfer,
  actions,
}: {
  curriculum: CollegeCurriculum
  state: CollegeState
  transfer: TransferMessage | null
  actions: CollegeActions
}) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [tagFilter, setTagFilter] = useState<TagFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  const summary = useMemo(() => summarizeCollege(state, curriculum), [state, curriculum])
  const percent = summary.total > 0 ? Math.round((summary.done / summary.total) * 100) : 0
  const subjectNames = useMemo(() => new Map(curriculum.subjects.map((s) => [s.id, s.name])), [curriculum])

  const selectedSubject = curriculum.subjects.find((s) => s.id === selectedId) ?? null
  const selectedEntry = selectedSubject ? findSubjectProgress(state, selectedSubject.id) : undefined

  const filteredBySemester = useMemo(() => {
    return curriculum.semesters
      .map((semester) => {
        const items = curriculum.subjects.filter((subject) => {
          if (subject.semester !== semester) return false
          if (tagFilter !== 'all' && subject.tag !== tagFilter) return false
          const entry = findSubjectProgress(state, subject.id)
          if (statusFilter !== 'all' && (entry?.status ?? 'todo') !== statusFilter) return false
          return true
        })
        return { semester, items }
      })
      .filter((group) => group.items.length > 0)
  }, [curriculum, state, statusFilter, tagFilter])

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) actions.importFile(file)
  }

  return (
    <div className="grid gap-8">
      <section aria-labelledby="college-title" className={PANEL}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-caption text-muted">Matriz curricular</div>
            <h2 id="college-title" className="m-0 text-h2 font-medium">
              {curriculum.course}
            </h2>
            <p className="m-0 mt-1 text-small text-muted">
              {summary.done} concluídas · {summary.doing} fazendo · {summary.todo} a fazer (de {summary.total} matérias)
            </p>
          </div>
          <div className="text-right">
            <div className="font-mono text-h3 font-medium">{percent}%</div>
            <div className="text-caption text-muted">curso concluído</div>
          </div>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-pill bg-border" aria-hidden="true">
          <div className="h-full rounded-pill bg-junior transition-all duration-150 ease-atlas" style={{ width: `${percent}%` }} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Filtrar por status" className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', 'Todas'],
                ['doing', 'Fazendo'],
                ['done', 'Concluídas'],
                ['todo', 'A fazer'],
              ] as const
            ).map(([value, label]) => (
              <FilterChip key={value} active={statusFilter === value} onClick={() => setStatusFilter(value)}>
                {label}
              </FilterChip>
            ))}
          </div>

          <div role="group" aria-label="Filtrar por foco" className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', 'Todos os focos'],
                ['php', 'PHP'],
                ['js', 'JS'],
                ['extension', 'Extensão'],
              ] as const
            ).map(([value, label]) => (
              <FilterChip key={value} active={tagFilter === value} onClick={() => setTagFilter(value)}>
                {label}
              </FilterChip>
            ))}
          </div>
        </div>
      </section>

      {filteredBySemester.length === 0 ? (
        <div className={`${PANEL} text-small text-muted`}>Nenhuma matéria combina com esses filtros.</div>
      ) : (
        <div className="grid gap-8">
          {filteredBySemester.map(({ semester, items }) => (
            <section key={semester} aria-labelledby={`semester-${semester}`}>
              <div className="mb-3 flex items-baseline justify-between gap-2">
                <h3 id={`semester-${semester}`} className="m-0 text-h3 font-medium">
                  {semester}º Período
                </h3>
                <span className="text-caption text-muted">
                  {items.length} {items.length === 1 ? 'matéria' : 'matérias'}
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((subject) => {
                  const entry = findSubjectProgress(state, subject.id)
                  const status = entry?.status ?? 'todo'
                  const noted = entry ? hasSubjectNotes(entry) : false
                  return (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => setSelectedId(subject.id)}
                      className="flex cursor-pointer flex-col gap-2.5 rounded-card border border-border bg-surface p-4 text-left transition-colors duration-150 ease-atlas hover:border-muted"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Tag className={STATUS_CLASS[status]}>{SUBJECT_STATUS_LABEL[status]}</Tag>
                          {subject.tag !== 'core' ? <Tag className={TAG_CLASS[subject.tag]}>{SUBJECT_TAG_LABEL[subject.tag]}</Tag> : null}
                        </div>
                        <span className="font-mono text-caption text-muted">{subject.hours}</span>
                      </div>

                      <div className="text-body font-medium leading-snug text-text">{subject.name}</div>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1 text-caption text-muted">
                        <span>
                          {subject.prerequisites.length > 0
                            ? `Pré-req: ${subject.prerequisites.map((id) => subjectNames.get(id) ?? id).join(', ')}`
                            : 'Sem pré-requisito'}
                        </span>
                        {noted ? <span className="font-medium text-text">Com anotações</span> : null}
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      <section aria-labelledby="college-backup-title" className={`${PANEL} flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <h3 id="college-backup-title" className="m-0 text-h3 font-medium">
            Backup da faculdade
          </h3>
          <p className="m-0 mt-1 text-small text-muted">
            Exporte ou restaure as matérias e anotações em <code className="font-mono text-caption">college.json</code>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={actions.exportFile}>
            Exportar faculdade
          </Button>
          <Button variant="ghost" onClick={() => fileInput.current?.click()}>
            Importar faculdade
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept=".json,application/json"
            aria-label="Arquivo da faculdade para importar"
            className="sr-only"
            tabIndex={-1}
            onChange={onFile}
          />
        </div>
        {transfer ? (
          <div className="w-full">
            <Alert kind={transfer.kind} title={transfer.title}>
              {transfer.body}
            </Alert>
          </div>
        ) : null}
      </section>

      {selectedSubject && selectedEntry ? (
        <SubjectDialog
          key={selectedSubject.id}
          subject={selectedSubject}
          entry={selectedEntry}
          state={state}
          subjectNames={subjectNames}
          onClose={() => setSelectedId(null)}
          onStatus={(status) => actions.setStatus(selectedSubject.id, status)}
          onChange={(patch) => actions.updateReflection(selectedSubject.id, patch)}
        />
      ) : null}
    </div>
  )
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`cursor-pointer rounded-pill border px-3 py-1 text-caption font-medium transition-colors duration-150 ease-atlas ${
        active ? 'border-here bg-here-bg text-here-text' : 'border-border bg-bg text-muted hover:text-text'
      }`}
    >
      {children}
    </button>
  )
}

function SubjectDialog({
  subject,
  entry,
  state,
  subjectNames,
  onClose,
  onStatus,
  onChange,
}: {
  subject: Subject
  entry: SubjectProgress
  state: CollegeState
  subjectNames: Map<string, string>
  onClose: () => void
  onStatus: (status: SubjectStatus) => void
  onChange: (patch: ReflectionPatch) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const onCloseRef = useRef(onClose)
  const finished = useRef(false)
  const pressedOnBackdrop = useRef(false)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  function finish() {
    if (finished.current) return
    finished.current = true
    onCloseRef.current()
  }

  function close() {
    const dialog = ref.current
    if (dialog?.open) {
      if (typeof dialog.close === 'function') dialog.close()
      else dialog.removeAttribute('open')
    }
    finish()
  }

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const onCancel = (event: Event) => {
      event.preventDefault()
      close()
    }
    dialog.addEventListener('cancel', onCancel)
    dialog.addEventListener('close', finish)
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal()
      else dialog.setAttribute('open', '')
      dialog.querySelector<HTMLButtonElement>('[data-dialog-close]')?.focus()
    }
    return () => {
      dialog.removeEventListener('cancel', onCancel)
      dialog.removeEventListener('close', finish)
    }
  }, [])

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
    }
  }

  function onMouseDown(event: MouseEvent<HTMLDialogElement>) {
    pressedOnBackdrop.current = event.target === event.currentTarget
  }

  function onClick(event: MouseEvent<HTMLDialogElement>) {
    if (pressedOnBackdrop.current && event.target === event.currentTarget) close()
    pressedOnBackdrop.current = false
  }

  return (
    <dialog
      ref={ref}
      aria-label={`Matéria selecionada: ${subject.name}`}
      onKeyDown={onKeyDown}
      onMouseDown={onMouseDown}
      onClick={onClick}
      className="atlas-dialog m-auto max-h-[calc(100dvh-32px)] w-[min(760px,calc(100vw-24px))] overflow-y-auto rounded-card border border-border bg-bg p-0 text-text backdrop:bg-bg/70 backdrop:backdrop-blur-[3px]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-border bg-bg/90 px-4 py-2.5 backdrop-blur">
        <span className="text-caption text-muted">
          {subject.semester}º Período · {subject.hours}
        </span>
        <Button variant="secondary" data-dialog-close="" onClick={close}>
          Fechar
        </Button>
      </div>

      <div className="grid gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="m-0 text-h2 font-medium">{subject.name}</h2>
            {subject.prerequisites.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {subject.prerequisites.map((prereqId) => {
                  const done = findSubjectProgress(state, prereqId)?.status === 'done'
                  return (
                    <Tag key={prereqId} className={done ? LEVEL_TAG.junior : TAG_TODO}>
                      {done ? '✓ ' : ''}
                      {subjectNames.get(prereqId) ?? prereqId}
                    </Tag>
                  )
                })}
              </div>
            ) : null}
          </div>
          {subject.tag !== 'core' ? <Tag className={TAG_CLASS[subject.tag]}>{SUBJECT_TAG_LABEL[subject.tag]}</Tag> : null}
        </div>

        <div>
          <div className={LABEL}>Status da matéria</div>
          <div role="group" aria-label="Status da matéria" className="flex flex-wrap gap-2">
            {STATUS_ORDER.map((status) => {
              const active = entry.status === status
              return (
                <Button key={status} variant={active ? 'primary' : 'secondary'} aria-pressed={active} onClick={() => onStatus(status)}>
                  {SUBJECT_STATUS_LABEL[status]}
                </Button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-4">
          <div>
            <label htmlFor="subject-learned" className={LABEL}>
              O que aprendi
            </label>
            <textarea
              id="subject-learned"
              rows={3}
              maxLength={COLLEGE_TEXT_MAX_LENGTH}
              className={FIELD}
              value={entry.learned}
              placeholder="Principais conceitos, projetos ou entregas que fixaram nesta matéria"
              onChange={(e) => onChange({ learned: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="subject-difficulty" className={LABEL}>
              Maior dificuldade
            </label>
            <textarea
              id="subject-difficulty"
              rows={3}
              maxLength={COLLEGE_TEXT_MAX_LENGTH}
              className={FIELD}
              value={entry.difficulty}
              placeholder="O que travou, exigiu mais estudo ou vale revisar depois"
              onChange={(e) => onChange({ difficulty: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="subject-notes" className={LABEL}>
              Anotações gerais
            </label>
            <textarea
              id="subject-notes"
              rows={3}
              maxLength={COLLEGE_TEXT_MAX_LENGTH}
              className={FIELD}
              value={entry.notes}
              placeholder="Links, referências de aula, provas ou observações livres"
              onChange={(e) => onChange({ notes: e.target.value })}
            />
          </div>
        </div>

        <p className="m-0 text-caption text-muted">
          {entry.updated_at ? `Atualizado em ${formatDateTime(entry.updated_at)}.` : 'Ainda sem alterações registradas.'}
        </p>
      </div>
    </dialog>
  )
}
