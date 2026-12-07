// Regras da aba Faculdade (matriz curricular, status simultâneo por matéria e anotações de estudo).
import {
  COLLEGE_TEXT_MAX_LENGTH,
  CollegeFileSchema,
  FORMAT_VERSION,
  formatIssues,
  type CollegeCurriculum,
  type CollegeFile,
  type CollegeState,
  type Subject,
  type SubjectProgress,
  type SubjectStatus,
  type SubjectTag,
} from './schemas'
import { readVersioned, type ImportResult } from './transfer'

export const COLLEGE_FILENAME = 'college.json'

export const SUBJECT_STATUS_LABEL: Record<SubjectStatus, string> = {
  todo: 'A fazer',
  doing: 'Fazendo',
  done: 'Concluída',
}

export const SUBJECT_TAG_LABEL: Record<SubjectTag, string> = {
  php: 'PHP',
  js: 'JS',
  extension: 'Extensão',
  core: 'Base',
}

function defaultSubjectProgress(subject: Subject): SubjectProgress {
  return {
    subject_id: subject.id,
    status: 'todo',
    learned: '',
    difficulty: '',
    notes: '',
    updated_at: null,
  }
}

export function emptyCollegeState(curriculum: CollegeCurriculum): CollegeState {
  return normalizeCollegeState({ formatVersion: FORMAT_VERSION, subjects: [] }, curriculum)
}

export function normalizeCollegeState(state: CollegeState, curriculum: CollegeCurriculum): CollegeState {
  const saved = new Map(state.subjects.map((s) => [s.subject_id, s]))
  const knownIds = new Set(curriculum.subjects.map((s) => s.id))
  const subjects = curriculum.subjects.map((subject) => {
    const entry = saved.get(subject.id)
    return entry ? { ...defaultSubjectProgress(subject), ...entry } : defaultSubjectProgress(subject)
  })
  return {
    formatVersion: FORMAT_VERSION,
    subjects: [...subjects, ...state.subjects.filter((s) => !knownIds.has(s.subject_id))],
  }
}

export function findSubjectProgress(state: CollegeState, subjectId: string): SubjectProgress | undefined {
  return state.subjects.find((s) => s.subject_id === subjectId)
}

function updateSubject(
  state: CollegeState,
  subjectId: string,
  patch: Partial<SubjectProgress>,
): CollegeState {
  return {
    ...state,
    subjects: state.subjects.map((s) => (s.subject_id === subjectId ? { ...s, ...patch } : s)),
  }
}

/** Altera o status de uma matéria (permite várias em "Fazendo" ao mesmo tempo). */
export function setSubjectStatus(
  state: CollegeState,
  subjectId: string,
  status: SubjectStatus,
  now: Date,
): CollegeState {
  const entry = findSubjectProgress(state, subjectId)
  if (!entry || entry.status === status) return state
  return updateSubject(state, subjectId, { status, updated_at: now.toISOString() })
}

export type ReflectionPatch = Partial<Pick<SubjectProgress, 'learned' | 'difficulty' | 'notes'>>

/** Atualiza os registros de aprendizado, dificuldade ou anotações de uma matéria. */
export function updateSubjectReflection(
  state: CollegeState,
  subjectId: string,
  patch: ReflectionPatch,
  now: Date,
): CollegeState {
  const entry = findSubjectProgress(state, subjectId)
  if (!entry) return state
  const clamped: ReflectionPatch = {}
  if (patch.learned !== undefined) clamped.learned = patch.learned.slice(0, COLLEGE_TEXT_MAX_LENGTH)
  if (patch.difficulty !== undefined) clamped.difficulty = patch.difficulty.slice(0, COLLEGE_TEXT_MAX_LENGTH)
  if (patch.notes !== undefined) clamped.notes = patch.notes.slice(0, COLLEGE_TEXT_MAX_LENGTH)
  return updateSubject(state, subjectId, { ...clamped, updated_at: now.toISOString() })
}

export function hasSubjectNotes(entry: SubjectProgress): boolean {
  return entry.learned.trim() !== '' || entry.difficulty.trim() !== '' || entry.notes.trim() !== ''
}

export function summarizeCollege(
  state: CollegeState,
  curriculum: CollegeCurriculum,
): { total: number; done: number; doing: number; todo: number } {
  let done = 0
  let doing = 0
  let todo = 0
  for (const subject of curriculum.subjects) {
    const status = findSubjectProgress(state, subject.id)?.status ?? 'todo'
    if (status === 'done') done += 1
    else if (status === 'doing') doing += 1
    else todo += 1
  }
  return { total: curriculum.subjects.length, done, doing, todo }
}

export function exportCollege(state: CollegeState, now: Date): CollegeFile {
  return {
    formatVersion: FORMAT_VERSION,
    exportedAt: now.toISOString(),
    subjects: state.subjects,
  }
}

export function importCollege(text: string, curriculum: CollegeCurriculum): ImportResult<CollegeState> {
  const read = readVersioned(text)
  if (!read.ok) return read
  const parsed = CollegeFileSchema.safeParse(read.value)
  if (!parsed.success) {
    return { ok: false, reason: `O formato não confere: ${formatIssues(parsed.error).join('; ')}.` }
  }
  return {
    ok: true,
    value: normalizeCollegeState({ formatVersion: FORMAT_VERSION, subjects: parsed.data.subjects }, curriculum),
  }
}
