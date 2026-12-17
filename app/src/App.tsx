import { useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { BackupSection, type TransferKind, type TransferMessage } from './components/BackupSection'
import { CollegeSection, type CollegeActions } from './components/CollegeSection'
import { RoadSection } from './components/RoadSection'
import { RouteSection } from './components/RouteSection'
import { Shelf } from './components/Shelf'
import { ProjectDetail, ThemeDetail, type NotebookActions, type PlanGroup, type ThemeActions } from './components/StageDetail'
import { StageDialog } from './components/StageDialog'
import { Alert, Button } from './components/ui'
import { rawCollege } from './data'
import { backupNotice } from './domain/backup'
import {
  COLLEGE_FILENAME,
  exportCollege,
  importCollege,
  setSubjectStatus,
  updateSubjectReflection,
} from './domain/college'
import { localDate } from './domain/dates'
import { addNote, notesFor, removeNote } from './domain/notebook'
import { toggleRouteStep } from './domain/route'
import {
  findTheme,
  findThemeProgress,
  findTrack,
  hasAnyProgress,
  projectProgress,
  setCheck,
  setReading,
  setThemeNote,
  setThemeStatus,
  stopTheme,
  type RuleResult,
} from './domain/rules'
import {
  isBook,
  parseCollege,
  type CollegeCurriculum,
  type CollegeState,
  type NotebookState,
  type ProgressState,
  type Roadmap,
  type RouteState,
  type ThemePref,
  type TrackId,
} from './domain/schemas'
import { buildStages, summarize } from './domain/serpentine'
import { nextTheme, resolveTheme } from './domain/theme'
import {
  exportNotebook,
  exportProgress,
  importNotebook,
  importProgress,
  MAX_IMPORT_BYTES,
  NOTEBOOK_FILENAME,
  PROGRESS_FILENAME,
  toJson,
} from './domain/transfer'
import { downloadText } from './download'
import { createStore } from './storage'

export interface AppProps {
  roadmap: Roadmap
  college?: CollegeCurriculum
  storage: Storage
  now?: () => Date
  download?: (filename: string, text: string) => void
  systemPrefersDark?: boolean
}

type ActiveTab = 'roadmap' | 'route' | 'college'

const defaultNow = () => new Date()

const defaultCollege: CollegeCurriculum = (() => {
  const parsed = parseCollege(rawCollege)
  if (!parsed.ok) throw new Error(parsed.issues.join('\n'))
  return parsed.value
})()

export function App({
  roadmap,
  college = defaultCollege,
  storage,
  now = defaultNow,
  download = downloadText,
  systemPrefersDark = false,
}: AppProps) {
  const store = useMemo(() => createStore(storage), [storage])
  const [initial] = useState(() => ({
    progress: store.loadProgress(roadmap),
    notebook: store.loadNotebook(),
    collegeState: store.loadCollege(college),
    routeState: store.loadRoute(),
    meta: store.loadMeta(),
    themePref: store.loadThemePref(),
    trackPref: store.loadTrackPref(),
  }))

  const [tab, setTab] = useState<ActiveTab>('roadmap')
  const [activeTrack, setActiveTrack] = useState<TrackId>(initial.trackPref)
  const [progress, setProgress] = useState(initial.progress.value)
  const [notebook, setNotebook] = useState(initial.notebook.value)
  const [collegeState, setCollegeState] = useState(initial.collegeState.value)
  const [routeState, setRouteState] = useState(initial.routeState.value)
  const [meta, setMeta] = useState(initial.meta.value)
  const [problems, setProblems] = useState<string[]>(() =>
    [
      initial.progress.problem,
      initial.notebook.problem,
      initial.collegeState.problem,
      initial.routeState.problem,
      initial.meta.problem,
    ].filter((p): p is string => p !== null),
  )
  const [savedTheme, setSavedTheme] = useState<ThemePref | null>(initial.themePref)
  const [transfer, setTransfer] = useState<TransferMessage | null>(null)
  const [collegeTransfer, setCollegeTransfer] = useState<TransferMessage | null>(null)

  // Tema: segue o sistema até o estudante escolher (NFR-11).
  const theme = resolveTheme(savedTheme, systemPrefersDark)
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const today = localDate(now())
  const stages = useMemo(() => buildStages(roadmap, progress, activeTrack), [roadmap, progress, activeTrack])
  const summary = useMemo(() => summarize(stages, roadmap), [stages, roadmap])
  const stageLabels = useMemo(
    () => new Map(stages.filter((s) => s.kind === 'theme').map((s) => [s.id, `${s.number}. ${s.name}`])),
    [stages],
  )

  // A etapa aberta no modal; null com o modal fechado.
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const selectedIndex = stages.findIndex((s) => s.key === selectedKey)
  const selected = stages[selectedIndex] ?? null
  const closeStage = useCallback(() => setSelectedKey(null), [])

  const notice = backupNotice(meta, now(), hasAnyProgress(progress))

  function reportSaveFailure() {
    setProblems((list) => [...new Set([...list, 'O navegador não deixou salvar a última mudança. Exporte o progresso e o caderno para não perder nada.'])])
  }

  // Grava na hora (FR-15); se o navegador recusar, o estado segue na tela para dar tempo de exportar.
  function commitProgress(next: ProgressState) {
    if (!store.saveProgress(next)) reportSaveFailure()
    setProgress(next)
  }

  function commitNotebook(next: NotebookState) {
    if (!store.saveNotebook(next)) reportSaveFailure()
    setNotebook(next)
  }

  function commitCollege(next: CollegeState) {
    if (!store.saveCollege(next)) reportSaveFailure()
    setCollegeState(next)
  }

  function commitRoute(next: RouteState) {
    if (!store.saveRoute(next)) reportSaveFailure()
    setRouteState(next)
  }

  function selectTrack(track: TrackId) {
    store.saveTrackPref(track)
    setActiveTrack(track)
    setSelectedKey(null)
  }

  function apply(result: RuleResult): RuleResult {
    if (result.ok) commitProgress(result.state)
    return result
  }

  const themeActions: ThemeActions = {
    setStatus: (themeId, status) => apply(setThemeStatus(progress, roadmap, themeId, status, today)),
    setCheck: (themeId, key, value) => apply(setCheck(progress, themeId, key, value)),
    setNote: (themeId, note) => apply(setThemeNote(progress, themeId, note)),
    stop: (themeId) => apply(stopTheme(progress, themeId)),
  }

  const notebookActions: NotebookActions = {
    add(themeId, text) {
      const result = addNote(notebook, themeId, text, now())
      if (!result.ok) return result
      commitNotebook(result.state)
      return { ok: true }
    },
    remove: (note) => commitNotebook(removeNote(notebook, note)),
  }

  function toggleTheme() {
    const next = nextTheme(theme)
    store.saveThemePref(next)
    setSavedTheme(next)
  }

  function exportFile(kind: TransferKind) {
    const at = now()
    const nextMeta = { ...meta }
    if (kind === 'progress') {
      download(PROGRESS_FILENAME, toJson(exportProgress(progress, at)))
      nextMeta.lastProgressExportAt = at.toISOString()
      setTransfer({ kind: 'success', title: 'Progresso exportado.', body: 'Salve o arquivo em data/progress.json e faça commit.' })
    } else {
      download(NOTEBOOK_FILENAME, toJson(exportNotebook(notebook, at)))
      nextMeta.lastNotebookExportAt = at.toISOString()
      setTransfer({ kind: 'success', title: 'Caderno exportado.', body: 'Salve o arquivo em labs/notebook.json, fora do git.' })
    }
    store.saveMeta(nextMeta)
    setMeta(nextMeta)
  }

  async function importFile(kind: TransferKind, file: File) {
    const refuse = (reason: string) =>
      setTransfer({ kind: 'danger', title: 'Esse arquivo não pôde ser importado.', body: `${reason} Nada foi alterado.` })
    if (file.size > MAX_IMPORT_BYTES) return refuse('O arquivo passa de 5 MB.')

    let text: string
    try {
      text = await file.text()
    } catch {
      return refuse('Não deu para ler o arquivo.')
    }

    if (kind === 'progress') {
      const result = importProgress(text, roadmap)
      if (!result.ok) return refuse(result.reason)
      commitProgress(result.value)
      setTransfer({ kind: 'success', title: 'Progresso importado.', body: 'A página voltou ao estado do arquivo.' })
      return
    }

    const result = importNotebook(text)
    if (!result.ok) return refuse(result.reason)
    const replacing = notebook.notes.length
    if (replacing > 0 && !window.confirm(`Importar troca o caderno atual (${replacing} anotações) pelo do arquivo. Continuar?`)) {
      return refuse('Importação cancelada.')
    }
    commitNotebook(result.value)
    setTransfer({ kind: 'success', title: 'Caderno importado.', body: `${result.value.notes.length} anotações no caderno.` })
  }

  const collegeActions: CollegeActions = {
    setStatus: (subjectId, status) => commitCollege(setSubjectStatus(collegeState, subjectId, status, now())),
    updateReflection: (subjectId, patch) => commitCollege(updateSubjectReflection(collegeState, subjectId, patch, now())),
    exportFile() {
      download(COLLEGE_FILENAME, toJson(exportCollege(collegeState, now())))
      setCollegeTransfer({ kind: 'success', title: 'Faculdade exportada.', body: 'Arquivo college.json gerado com suas matérias e anotações.' })
    },
    async importFile(file) {
      const refuse = (reason: string) =>
        setCollegeTransfer({ kind: 'danger', title: 'Esse arquivo não pôde ser importado.', body: `${reason} Nada foi alterado.` })
      if (file.size > MAX_IMPORT_BYTES) return refuse('O arquivo passa de 5 MB.')
      let text: string
      try {
        text = await file.text()
      } catch {
        return refuse('Não deu para ler o arquivo.')
      }
      const result = importCollege(text, college)
      if (!result.ok) return refuse(result.reason)
      commitCollege(result.value)
      setCollegeTransfer({ kind: 'success', title: 'Faculdade importada.', body: 'Matérias e anotações restauradas do arquivo.' })
    },
  }

  const reading = useMemo(() => new Map(progress.reading.map((r) => [r.source_id, r.status])), [progress.reading])

  function renderStage() {
    if (!selected) return null
    if (selected.kind === 'theme') {
      const stageTheme = findTheme(roadmap, selected.id)
      const entry = stageTheme ? findThemeProgress(progress, stageTheme.id) : undefined
      if (!stageTheme || !entry) return null
      const sources = stageTheme.source_ids.flatMap((id) => roadmap.sources.filter((s) => s.id === id))
      return (
        <ThemeDetail
          key={selected.key}
          stage={selected}
          theme={stageTheme}
          track={findTrack(roadmap, stageTheme.track_id)}
          projectCode={roadmap.realProjects.find((p) => p.level_id === stageTheme.level_id)?.code ?? null}
          entry={entry}
          references={sources.filter((s) => !isBook(s))}
          books={sources.filter(isBook)}
          notes={notesFor(notebook, stageTheme.id)}
          today={today}
          actions={themeActions}
          notebook={notebookActions}
        />
      )
    }
    const project = roadmap.realProjects.find((p) => p.code === selected.id)
    if (!project) return null
    const steps = stages
      .filter((s) => s.kind === 'theme' && s.level === project.level_id)
      .flatMap((s) => {
        const stepTheme = findTheme(roadmap, s.id)
        return stepTheme ? [{ stage: s, theme: stepTheme }] : []
      })
    const trackIds = [...new Set(steps.map((s) => s.theme.track_id))]
    const groups: PlanGroup[] = trackIds.map((trackId) => ({
      track: findTrack(roadmap, trackId),
      steps: steps.filter((s) => s.theme.track_id === trackId),
    }))
    return (
      <ProjectDetail
        key={selected.key}
        stage={selected}
        project={project}
        progress={projectProgress(progress, roadmap, project.code, activeTrack)}
        groups={groups}
      />
    )
  }

  return (
    <div className="mx-auto max-w-[1000px] px-5 pb-16 pt-8 sm:px-6">
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="m-0 text-h1 font-medium">Backend Atlas</h1>
          <p className="m-0 text-muted">Roadmap de back-end, do júnior ao sênior</p>
        </div>
        <Button variant="secondary" onClick={toggleTheme}>
          {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
        </Button>
      </header>

      <div role="tablist" aria-label="Seções do Atlas" className="mb-7 flex flex-wrap gap-2 border-b border-border pb-3">
        {(
          [
            ['roadmap', 'Roadmap'],
            ['route', 'Rota'],
            ['college', 'Faculdade'],
          ] as const
        ).map(([id, label]) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(id)}
              className={`cursor-pointer rounded-pill border px-4 py-1.5 text-small font-medium transition-colors duration-150 ease-atlas ${
                active ? 'border-text bg-text text-bg' : 'border-border bg-surface text-muted hover:text-text'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {problems.length > 0 || notice ? (
        <div className="mb-6 grid gap-2.5">
          {problems.map((problem) => (
            <Alert key={problem} kind="danger" title="Atenção ao que está salvo.">
              {problem}
            </Alert>
          ))}
          {notice ? (
            <Alert
              kind="warning"
              title={notice.daysSince === null ? 'Você ainda não exportou o progresso.' : `Último export do progresso há ${notice.daysSince} dias.`}
              action={
                <Button variant="secondary" onClick={() => exportFile('progress')}>
                  Exportar agora
                </Button>
              }
            >
              O navegador pode apagar o que está salvo aqui.
            </Alert>
          ) : null}
        </div>
      ) : null}

      {tab === 'roadmap' ? (
        <main className="grid gap-12">
          <RoadSection
            levels={roadmap.levels}
            tracks={roadmap.tracks}
            activeTrack={activeTrack}
            onSelectTrack={selectTrack}
            stages={stages}
            summary={summary}
            selectedKey={selected?.key ?? null}
            onSelect={setSelectedKey}
          />

          {selected ? (
            <StageDialog
              label={`Etapa selecionada: ${selected.kind === 'project' ? selected.code : selected.name}`}
              prev={stages[selectedIndex - 1] ?? null}
              next={stages[selectedIndex + 1] ?? null}
              onNavigate={setSelectedKey}
              onClose={closeStage}
            >
              {renderStage()}
            </StageDialog>
          ) : null}

          <Shelf roadmap={roadmap} reading={reading} stageLabels={stageLabels} onReading={(id, status) => apply(setReading(progress, id, status))} />

          <BackupSection meta={meta} message={transfer} onExport={exportFile} onImport={(kind, file) => void importFile(kind, file)} />
        </main>
      ) : tab === 'route' ? (
        <main>
          <RouteSection
            themes={roadmap.themes}
            state={routeState}
            onToggleStep={(stepId) => commitRoute(toggleRouteStep(routeState, stepId))}
          />
        </main>
      ) : (
        <main>
          <CollegeSection curriculum={college} state={collegeState} transfer={collegeTransfer} actions={collegeActions} />
        </main>
      )}

      <footer className="mt-12 text-caption text-muted">
        Os dados vêm de data/roadmap.json e deste navegador; nada sai da sua máquina sem o export. Sem aulas: o conteúdo está nas fontes.
      </footer>
    </div>
  )
}
