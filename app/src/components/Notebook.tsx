import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { formatDateTime } from '../domain/dates'
import type { Note } from '../domain/schemas'
import type { NotebookActions } from './StageDetail'
import { Alert, Button, FIELD, LABEL, PANEL } from './ui'

/**
 * O caderno do tema (FR-15): cada anotação é salva na hora, com data. O texto aparece sempre como
 * texto, nunca como HTML (NFR-SEC-07).
 */
export function Notebook({
  themeId,
  themeName,
  notes,
  actions,
}: {
  themeId: string
  themeName: string
  notes: Note[]
  actions: NotebookActions
}) {
  const [draft, setDraft] = useState('')
  const [error, setError] = useState<string | null>(null)

  function save(event?: FormEvent) {
    event?.preventDefault()
    const result = actions.add(themeId, draft)
    if (result.ok) {
      setDraft('')
      setError(null)
    } else {
      setError(result.message)
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) save()
  }

  function remove(note: Note) {
    if (window.confirm('Apagar esta anotação? Não dá para desfazer.')) actions.remove(note)
  }

  return (
    <div className={`${PANEL} flex flex-col`}>
      <h3 className="m-0 text-h3 font-medium">Caderno</h3>
      <p className="m-0 mb-4 text-caption text-muted">Privado: fica neste navegador e no export para labs/. Nunca vai para o repositório.</p>

      <form onSubmit={save} className="grid gap-2">
        <label htmlFor="notebook-draft" className={LABEL}>
          Nova anotação no caderno
        </label>
        <textarea
          id="notebook-draft"
          rows={4}
          className={`${FIELD} resize-y`}
          placeholder={`O que aprendi em ${themeName}, com as minhas palavras`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <div className="flex items-center justify-between gap-2">
          <span className="text-caption text-muted">Ctrl + Enter salva</span>
          <Button type="submit" variant="primary">
            Salvar anotação
          </Button>
        </div>
      </form>
      {error ? (
        <div className="mt-3">
          <Alert kind="danger" title="Não salvou.">
            {error}
          </Alert>
        </div>
      ) : null}

      {notes.length > 0 ? (
        <ol className="m-0 mt-4 grid list-none gap-3 p-0">
          {notes.map((note) => (
            <li key={note.created_at} className="border-t border-border pt-3">
              <div className="flex items-center justify-between gap-2">
                <time dateTime={note.created_at} className="text-caption text-muted">
                  {formatDateTime(note.created_at)}
                </time>
                <Button
                  variant="ghost"
                  className="px-2 py-0.5"
                  aria-label={`Apagar a anotação de ${formatDateTime(note.created_at)}`}
                  onClick={() => remove(note)}
                >
                  Apagar
                </Button>
              </div>
              <p className="m-0 mt-1 whitespace-pre-wrap break-words">{note.text}</p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="m-0 mt-4 text-small text-muted">Nenhuma anotação neste tema ainda.</p>
      )}
    </div>
  )
}
