import { describe, expect, it } from 'vitest'
import { NOW } from '../test/fixtures'
import { addNote, emptyNotebook, notesFor, removeNote } from './notebook'

describe('caderno (US-08)', () => {
  // US-08.AC-4
  it('guarda a anotação com o tema e a data', () => {
    const result = addNote(emptyNotebook(), 'http', '  PUT é idempotente.  ', NOW)
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.state.notes).toEqual([{ theme_id: 'http', created_at: NOW.toISOString(), text: 'PUT é idempotente.' }])
  })

  // US-08.AC-4
  it('não guarda anotação vazia', () => {
    expect(addNote(emptyNotebook(), 'http', '   ', NOW).ok).toBe(false)
  })

  // US-08.AC-4
  it('lista as anotações do tema, da mais nova para a mais antiga, e apaga uma', () => {
    let notebook = emptyNotebook()
    for (const [i, text] of ['primeira', 'segunda'].entries()) {
      const result = addNote(notebook, 'http', text, new Date(NOW.getTime() + i * 1000))
      if (!result.ok) throw new Error(result.message)
      notebook = result.state
    }
    const other = addNote(notebook, 'sql', 'de outro tema', NOW)
    if (!other.ok) throw new Error(other.message)
    notebook = other.state

    expect(notesFor(notebook, 'http').map((n) => n.text)).toEqual(['segunda', 'primeira'])
    const first = notesFor(notebook, 'http')[1]!
    expect(notesFor(removeNote(notebook, first), 'http').map((n) => n.text)).toEqual(['segunda'])
  })

  // US-08.AC-4: duas anotações no mesmo milissegundo não se confundem
  it('não repete a data de duas anotações do mesmo tema', () => {
    const a = addNote(emptyNotebook(), 'http', 'a', NOW)
    if (!a.ok) throw new Error(a.message)
    const b = addNote(a.state, 'http', 'b', NOW)
    if (!b.ok) throw new Error(b.message)
    const dates = b.state.notes.map((n) => n.created_at)
    expect(new Set(dates).size).toBe(2)
  })
})
