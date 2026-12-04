import { READING_LABEL, type RuleResult } from '../domain/rules'
import { isBook, type ReadingStatus, type Roadmap, type SourceKind } from '../domain/schemas'
import { ExternalLink, PANEL } from './ui'

const KIND_LABEL: Record<SourceKind, string> = { docs: 'doc', rfc: 'rfc', spec: 'spec', book: 'livro' }
const READING_ORDER: ReadingStatus[] = ['to_read', 'reading', 'read']
const SELECT = 'rounded-control border border-border bg-surface px-2 py-1 text-small text-text'
const TH = 'border-b border-border p-2 text-left text-caption font-medium text-muted'
const TD = 'border-b border-border p-2 align-top'

/**
 * A estante (FR-16), em duas partes (R-47): livros, com status de leitura, e referências
 * (documentação oficial, RFCs e especificações), que se consultam, sem status.
 */
export function Shelf({
  roadmap,
  reading,
  stageLabels,
  onReading,
}: {
  roadmap: Roadmap
  reading: Map<string, ReadingStatus>
  /** Rótulo de cada etapa que cita a fonte (ex.: "3. Banco de dados"), pelo id da etapa. */
  stageLabels: Map<string, string>
  onReading: (sourceId: string, status: ReadingStatus) => RuleResult
}) {
  const stagesBySource = new Map<string, string[]>()
  for (const theme of roadmap.themes) {
    for (const sourceId of theme.source_ids) {
      stagesBySource.set(sourceId, [...(stagesBySource.get(sourceId) ?? []), stageLabels.get(theme.id) ?? theme.name])
    }
  }
  const stagesOf = (id: string) => (stagesBySource.get(id) ?? []).join(' · ')
  const books = roadmap.sources.filter(isBook)
  const references = roadmap.sources.filter((s) => !isBook(s))
  const read = books.filter((b) => reading.get(b.id) === 'read').length

  return (
    <section aria-labelledby="shelf-title" className="grid gap-8">
      <h2 id="shelf-title" className="m-0 text-h2 font-medium">
        Estante
      </h2>

      <section aria-labelledby="books-title">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="books-title" className="m-0 text-h3 font-medium">
            Livros
          </h3>
          <span className="text-small text-muted">
            {read} de {books.length} lidos
          </span>
        </div>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {books.map((book) => (
            <li
              key={book.id}
              aria-labelledby={`book-${book.id}`}
              className={`${PANEL} flex flex-col gap-1 border-l-4 border-l-muted py-4 sm:py-4`}
            >
              <div id={`book-${book.id}`} className="font-medium">
                {book.url ? <ExternalLink href={book.url}>{book.title}</ExternalLink> : book.title}
              </div>
              <div className="text-small text-muted">{book.author}</div>
              {book.chapters ? <div className="text-caption text-muted">Capítulos: {book.chapters}</div> : null}
              {stagesOf(book.id) ? <div className="text-caption text-muted">Etapas: {stagesOf(book.id)}</div> : null}
              <div className="mt-2">
                <select
                  aria-label={`Leitura: ${book.title}`}
                  className={SELECT}
                  value={reading.get(book.id) ?? 'to_read'}
                  onChange={(e) => onReading(book.id, e.target.value as ReadingStatus)}
                >
                  {READING_ORDER.map((status) => (
                    <option key={status} value={status}>
                      {READING_LABEL[status]}
                    </option>
                  ))}
                </select>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="references-title">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="references-title" className="m-0 text-h3 font-medium">
            Referências
          </h3>
          <span className="text-small text-muted">{references.length} · documentação oficial, RFCs e especificações</span>
        </div>
        <div className={`${PANEL} overflow-x-auto px-3 py-3 sm:px-4 sm:py-4`}>
          <table className="w-full border-collapse text-small">
            <thead>
              <tr>
                <th className={TH}>Tipo</th>
                <th className={TH}>Referência</th>
                <th className={TH}>Capítulos ou seções</th>
                <th className={TH}>Etapas</th>
              </tr>
            </thead>
            <tbody>
              {references.map((source) => (
                <tr key={source.id} className="[&:last-child>td]:border-b-0">
                  <td className={TD}>
                    <span className="rounded-control border border-border px-1.5 py-px font-mono text-caption uppercase text-muted">
                      {KIND_LABEL[source.kind]}
                    </span>
                  </td>
                  <td className={TD}>
                    {source.url ? <ExternalLink href={source.url}>{source.title}</ExternalLink> : <span>{source.title}</span>}
                    <div className="text-caption text-muted">{source.author}</div>
                  </td>
                  <td className={TD}>{source.chapters || <span className="text-muted">—</span>}</td>
                  <td className={`${TD} text-muted`}>{stagesOf(source.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  )
}
