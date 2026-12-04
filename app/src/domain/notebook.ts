// Caderno por tema (FR-15): anotações livres, privadas, com data.
import { FORMAT_VERSION, NOTEBOOK_TEXT_MAX_LENGTH, type Note, type NotebookState } from './schemas'

export type NotebookResult = { ok: true; state: NotebookState } | { ok: false; message: string }

export function emptyNotebook(): NotebookState {
  return { formatVersion: FORMAT_VERSION, notes: [] }
}

export function addNote(notebook: NotebookState, themeId: string, text: string, now: Date): NotebookResult {
  const clean = text.trim()
  if (clean === '') return { ok: false, message: 'Escreva algo antes de salvar.' }
  if (clean.length > NOTEBOOK_TEXT_MAX_LENGTH) {
    return { ok: false, message: `A anotação passou de ${NOTEBOOK_TEXT_MAX_LENGTH.toLocaleString('pt-BR')} caracteres. Divida em duas.` }
  }
  // A data identifica a anotação dentro do tema; duas no mesmo milissegundo ganham 1 ms de diferença.
  const taken = new Set(notebook.notes.filter((n) => n.theme_id === themeId).map((n) => n.created_at))
  let time = now.getTime()
  while (taken.has(new Date(time).toISOString())) time += 1
  const note: Note = { theme_id: themeId, created_at: new Date(time).toISOString(), text: clean }
  return { ok: true, state: { ...notebook, notes: [...notebook.notes, note] } }
}

/** As anotações de um tema, da mais nova para a mais antiga. */
export function notesFor(notebook: NotebookState, themeId: string): Note[] {
  return notebook.notes
    .filter((n) => n.theme_id === themeId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
}

export function removeNote(notebook: NotebookState, note: Pick<Note, 'theme_id' | 'created_at'>): NotebookState {
  return {
    ...notebook,
    notes: notebook.notes.filter((n) => !(n.theme_id === note.theme_id && n.created_at === note.created_at)),
  }
}
