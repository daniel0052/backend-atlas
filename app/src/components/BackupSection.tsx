import { useRef, type ChangeEvent, type ReactNode } from 'react'
import { formatDateTime } from '../domain/dates'
import type { Meta } from '../domain/schemas'
import { Alert, Button, PANEL } from './ui'

export type TransferKind = 'progress' | 'notebook'
export type TransferMessage = { kind: 'success' | 'danger'; title: string; body: string }

/**
 * Backup e export (FR-17): o progresso vai para data/progress.json (público) e o caderno para
 * labs/notebook.json (privado). Importar valida o arquivo antes de tocar no que está salvo.
 */
export function BackupSection({
  meta,
  message,
  onExport,
  onImport,
}: {
  meta: Meta
  message: TransferMessage | null
  onExport: (kind: TransferKind) => void
  onImport: (kind: TransferKind, file: File) => void
}) {
  return (
    <section aria-labelledby="backup-title">
      <h2 id="backup-title" className="m-0 mb-1 text-h2 font-medium">
        Backup e export
      </h2>
      <p className="m-0 mb-4 text-small text-muted">O que você marca fica só neste navegador, que pode apagar tudo. Exporte para guardar.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <TransferCard
          kind="progress"
          title="Progresso"
          where={
            <>
              Público. Salve em <code className="font-mono text-caption">data/progress.json</code> e faça commit: o tutor e o README leem dele.
              Não leva o caderno.
            </>
          }
          last={meta.lastProgressExportAt}
          onExport={onExport}
          onImport={onImport}
        />
        <TransferCard
          kind="notebook"
          title="Caderno"
          where={
            <>
              Privado. Salve em <code className="font-mono text-caption">labs/notebook.json</code>, fora do git. Nunca vai para o repositório.
            </>
          }
          last={meta.lastNotebookExportAt}
          onExport={onExport}
          onImport={onImport}
        />
      </div>
      {message ? (
        <div className="mt-4">
          <Alert kind={message.kind} title={message.title}>
            {message.body}
          </Alert>
        </div>
      ) : null}
    </section>
  )
}

const NAMES: Record<TransferKind, { export: string; import: string; input: string }> = {
  progress: { export: 'Exportar progresso', import: 'Importar progresso', input: 'Arquivo do progresso para importar' },
  notebook: { export: 'Exportar caderno', import: 'Importar caderno', input: 'Arquivo do caderno para importar' },
}

function TransferCard({
  kind,
  title,
  where,
  last,
  onExport,
  onImport,
}: {
  kind: TransferKind
  title: string
  where: ReactNode
  last: string | null
  onExport: (kind: TransferKind) => void
  onImport: (kind: TransferKind, file: File) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const names = NAMES[kind]

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) onImport(kind, file)
  }

  return (
    <div className={`${PANEL} flex flex-col gap-3`}>
      <div>
        <h3 className="m-0 text-h3 font-medium">{title}</h3>
        <p className="m-0 mt-1 text-small text-muted">{where}</p>
      </div>
      <p className="m-0 text-caption text-muted">{last ? `Último export: ${formatDateTime(last)}` : 'Ainda não exportado.'}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        <Button variant={kind === 'progress' ? 'primary' : 'secondary'} onClick={() => onExport(kind)}>
          {names.export}
        </Button>
        <Button variant="ghost" onClick={() => input.current?.click()}>
          {names.import}
        </Button>
        <input ref={input} type="file" accept=".json,application/json" aria-label={names.input} className="sr-only" tabIndex={-1} onChange={onFile} />
      </div>
    </div>
  )
}
