// Exportar e importar (FR-17, ADR-0005 item 4): dois arquivos, cada um com a versão do formato.
// Importar valida tudo antes de devolver o estado; quem chama só grava se der certo (NFR-SEC-12).
import { checkProgressIntegrity, normalizeProgress } from './rules'
import {
  FORMAT_VERSION,
  formatIssues,
  NotebookFileSchema,
  ProgressFileSchema,
  type NotebookFile,
  type NotebookState,
  type ProgressFile,
  type ProgressState,
  type Roadmap,
} from './schemas'

export const PROGRESS_FILENAME = 'progress.json'
export const NOTEBOOK_FILENAME = 'notebook.json'
export const MAX_IMPORT_BYTES = 5 * 1024 * 1024

export type ImportResult<T> = { ok: true; value: T } | { ok: false; reason: string }

/** progress.json: público, sem o caderno (BR-32). */
export function exportProgress(state: ProgressState, now: Date): ProgressFile {
  return {
    formatVersion: FORMAT_VERSION,
    exportedAt: now.toISOString(),
    themes: state.themes,
    reading: state.reading,
  }
}

/** notebook.json: privado, para guardar em labs/, fora do git. */
export function exportNotebook(notebook: NotebookState, now: Date): NotebookFile {
  return { formatVersion: FORMAT_VERSION, exportedAt: now.toISOString(), notes: notebook.notes }
}

/** JSON legível (NFR-10), com quebra de linha no fim para o diff do git ficar limpo. */
export function toJson(file: ProgressFile | NotebookFile | { formatVersion: number; exportedAt: string }): string {
  return `${JSON.stringify(file, null, 2)}\n`
}

export function readVersioned(text: string): ImportResult<Record<string, unknown>> {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { ok: false, reason: 'O arquivo não é um JSON válido.' }
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return { ok: false, reason: 'O arquivo não é um objeto com formatVersion.' }
  }
  const version = (data as Record<string, unknown>).formatVersion
  if (version === undefined) return { ok: false, reason: 'O arquivo não tem formatVersion.' }
  if (version !== FORMAT_VERSION) {
    return {
      ok: false,
      reason: `O arquivo é da versão ${String(version)} do formato, e esta página lê a versão ${FORMAT_VERSION}. Não há migração para ela.`,
    }
  }
  return { ok: true, value: data as Record<string, unknown> }
}

export function importProgress(text: string, roadmap: Roadmap): ImportResult<ProgressState> {
  const read = readVersioned(text)
  if (!read.ok) return read
  const parsed = ProgressFileSchema.safeParse(read.value)
  if (!parsed.success) return { ok: false, reason: `O formato não confere: ${formatIssues(parsed.error).join('; ')}.` }

  const { themes, reading } = parsed.data
  const state = normalizeProgress({ formatVersion: FORMAT_VERSION, themes, reading }, roadmap)
  const problems = checkProgressIntegrity(state, roadmap)
  if (problems.length > 0) return { ok: false, reason: `O progresso quebra as regras: ${problems.join(' ')}` }
  return { ok: true, value: state }
}

export function importNotebook(text: string): ImportResult<NotebookState> {
  const read = readVersioned(text)
  if (!read.ok) return read
  const parsed = NotebookFileSchema.safeParse(read.value)
  if (!parsed.success) return { ok: false, reason: `O formato não confere: ${formatIssues(parsed.error).join('; ')}.` }
  return { ok: true, value: { formatVersion: FORMAT_VERSION, notes: parsed.data.notes } }
}
