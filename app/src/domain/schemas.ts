import { z } from 'zod'

// Mensagens de validação em português.
z.config(z.locales.pt())

export const FORMAT_VERSION = 1 as const
export const NOTE_MAX_LENGTH = 280
export const NOTEBOOK_TEXT_MAX_LENGTH = 20_000

export const LEVEL_IDS = ['junior', 'mid', 'senior'] as const
export const LevelIdSchema = z.enum(LEVEL_IDS)
export type LevelId = z.infer<typeof LevelIdSchema>

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'use letras minúsculas, números e hífen')

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}
const httpsUrl = z.string().refine(isHttpsUrl, 'use um link https completo')

function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}
const isoDate = z.string().refine(isCalendarDate, 'use uma data no formato AAAA-MM-DD')

function isIsoDateTime(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(value) && !Number.isNaN(Date.parse(value))
}
const isoDateTime = z.string().refine(isIsoDateTime, 'use data e hora ISO 8601 em UTC')

// ---------- roadmap.json (US-03): conteúdo-base, mantido pela IA ----------

export const LevelSchema = z.object({ id: LevelIdSchema, name: z.string().min(1) })
export type Level = z.infer<typeof LevelSchema>

/** Duas trilhas, uma por vez (BR-30): primeiro PHP, depois Node. */
export const TRACK_IDS = ['php', 'node'] as const
export const TrackIdSchema = z.enum(TRACK_IDS)
export type TrackId = z.infer<typeof TrackIdSchema>

export const TrackSchema = z.object({
  id: TrackIdSchema,
  name: z.string().min(1),
  /** Ex.: "PHP → Laravel": a linguagem e depois o framework. */
  path: z.string().min(1),
  lab_dir: z.string().regex(/^labs\/[a-z0-9-]+$/, 'use labs/<ferramenta>'),
})
export type Track = z.infer<typeof TrackSchema>

export const RouteLevelSchema = z.enum(['beginner', 'intermediate', 'advanced'])
export type RouteLevel = z.infer<typeof RouteLevelSchema>

export const RouteStepSchema = z.object({
  id: slug,
  order: z.number().int().min(1),
  title: z.string().min(1),
  level: RouteLevelSchema,
  practice: z.string().min(1),
})
export type RouteStep = z.infer<typeof RouteStepSchema>

/** Uma etapa da estrada. O nome `themes` segue o modelo de dados (THEME). */
export const ThemeSchema = z.object({
  id: slug,
  level_id: LevelIdSchema,
  track_id: TrackIdSchema.nullable().default(null),
  order: z.number().int().min(1),
  name: z.string().min(1),
  /** O que entra no projeto real nesta etapa (BR-12); vazio no pleno e no sênior até o nível começar (BR-24). */
  project_step: z.string(),
  /** Assunto do `/tutor` da prova (BR-29). */
  tutor: slug.nullable().default(null),
  has_frontend: z.boolean().default(false),
  order_note: z.string().default(''),
  source_ids: z.array(slug).default([]),
  route: z.array(RouteStepSchema).default([]),
})
export type Theme = z.infer<typeof ThemeSchema>

/** Livro, ou referência: documentação oficial, RFC ou especificação (R-47). */
export const SourceKindSchema = z.enum(['book', 'docs', 'rfc', 'spec'])
export type SourceKind = z.infer<typeof SourceKindSchema>

export const SourceSchema = z.object({
  id: slug,
  kind: SourceKindSchema,
  title: z.string().min(1),
  author: z.string().min(1),
  chapters: z.string().default(''),
  url: httpsUrl.nullable().default(null),
})
export type Source = z.infer<typeof SourceSchema>

export const isBook = (source: Pick<Source, 'kind'>): boolean => source.kind === 'book'

export const RealProjectLinkSchema = z.object({
  track_id: TrackIdSchema,
  repo_url: httpsUrl.nullable().default(null),
  deploy_url: httpsUrl.nullable().default(null),
})
export type RealProjectLink = z.infer<typeof RealProjectLinkSchema>

export const RealProjectSchema = z.object({
  code: z.string().regex(/^[A-Z]\d+$/, 'use uma letra maiúscula e um número, como J1'),
  level_id: LevelIdSchema,
  name: z.string().min(1),
  /** O que faz o projeto impressionar quem recruta (US-06.AC-9). */
  pitch: z.string().default(''),
  links: z.array(RealProjectLinkSchema).default([]),
})
export type RealProject = z.infer<typeof RealProjectSchema>

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))]
}

export const RoadmapSchema = z
  .object({
    formatVersion: z.literal(FORMAT_VERSION),
    note: z.string().optional(),
    levels: z.array(LevelSchema).min(1),
    tracks: z.array(TrackSchema).default([]),
    themes: z.array(ThemeSchema),
    sources: z.array(SourceSchema),
    realProjects: z.array(RealProjectSchema),
  })
  .superRefine((roadmap, ctx) => {
    const issue = (message: string, path: Array<string | number>) => ctx.addIssue({ code: 'custom', message, path })
    const levelIds = new Set(roadmap.levels.map((l) => l.id))
    const trackIds = new Set(roadmap.tracks.map((t) => t.id))
    const sourceIds = new Set(roadmap.sources.map((s) => s.id))

    for (const id of duplicates(roadmap.levels.map((l) => l.id))) issue(`nível repetido: ${id}`, ['levels'])
    for (const id of duplicates(roadmap.tracks.map((t) => t.id))) issue(`trilha repetida: ${id}`, ['tracks'])
    for (const id of duplicates(roadmap.themes.map((t) => t.id))) issue(`etapa repetida: ${id}`, ['themes'])
    for (const id of duplicates(roadmap.sources.map((s) => s.id))) issue(`fonte repetida: ${id}`, ['sources'])
    for (const id of duplicates(roadmap.realProjects.map((p) => p.code))) issue(`projeto repetido: ${id}`, ['realProjects'])
    for (const id of duplicates(roadmap.realProjects.map((p) => p.level_id))) issue(`mais de um projeto real no nível ${id}`, ['realProjects'])
    for (const key of duplicates(roadmap.themes.map((t) => `${t.level_id}#${t.order}`))) {
      issue(`duas etapas na mesma posição: ${key.replace('#', ', ordem ')}`, ['themes'])
    }

    roadmap.themes.forEach((theme, i) => {
      if (!levelIds.has(theme.level_id)) issue(`a etapa ${theme.id} está num nível fora de levels: ${theme.level_id}`, ['themes', i, 'level_id'])
      if (theme.track_id && !trackIds.has(theme.track_id)) issue(`a etapa ${theme.id} está numa trilha fora de tracks: ${theme.track_id}`, ['themes', i, 'track_id'])
      for (const sourceId of theme.source_ids) {
        if (!sourceIds.has(sourceId)) issue(`a etapa ${theme.id} cita uma fonte fora da estante: ${sourceId}`, ['themes', i, 'source_ids'])
      }
      if (theme.level_id === 'junior') {
        // US-03.AC-13 (BR-30): no júnior, toda etapa pertence a uma trilha.
        if (!theme.track_id) issue(`a etapa ${theme.id} do júnior está sem trilha`, ['themes', i, 'track_id'])
        // FR-06: toda etapa do júnior tem ao menos uma fonte.
        if (theme.source_ids.length === 0) issue(`a etapa ${theme.id} do júnior não tem fonte`, ['themes', i, 'source_ids'])
      }
    })
    roadmap.realProjects.forEach((project, i) => {
      if (!levelIds.has(project.level_id)) issue(`o projeto ${project.code} está num nível fora de levels`, ['realProjects', i, 'level_id'])
      project.links.forEach((link, j) => {
        if (!trackIds.has(link.track_id)) issue(`o projeto ${project.code} tem link numa trilha fora de tracks`, ['realProjects', i, 'links', j])
      })
    })
  })
export type Roadmap = z.infer<typeof RoadmapSchema>

// ---------- progresso (US-04): localStorage e progress.json ----------

export const ThemeStatusSchema = z.enum(['todo', 'studying', 'done'])
export type ThemeStatus = z.infer<typeof ThemeStatusSchema>

/** O progresso de uma etapa: status, a prova da etapa (BR-06, R-43), a data de início e a nota. */
export const ThemeProgressSchema = z.strictObject({
  theme_id: slug,
  status: ThemeStatusSchema,
  /** O incremento da etapa funciona no projeto, com testes passando. */
  project_done: z.boolean(),
  /** A prova com o tutor foi feita. */
  exam_done: z.boolean(),
  /** Vídeo explicando a etapa (opcional). */
  video_done: z.boolean(),
  since: isoDate.nullable(),
  note: z.string().max(NOTE_MAX_LENGTH),
})
export type ThemeProgress = z.infer<typeof ThemeProgressSchema>

export const ReadingStatusSchema = z.enum(['to_read', 'reading', 'read'])
export type ReadingStatus = z.infer<typeof ReadingStatusSchema>
/** Status de leitura: só dos livros (R-47). */
export const ReadingSchema = z.strictObject({ source_id: slug, status: ReadingStatusSchema })
export type Reading = z.infer<typeof ReadingSchema>

export const ProgressStateSchema = z.strictObject({
  formatVersion: z.literal(FORMAT_VERSION),
  themes: z.array(ThemeProgressSchema),
  reading: z.array(ReadingSchema),
})
export type ProgressState = z.infer<typeof ProgressStateSchema>

/** progress.json: o progresso com a data do export. Nunca leva o caderno (NFR-SEC-12). */
export const ProgressFileSchema = z.strictObject({
  formatVersion: z.literal(FORMAT_VERSION),
  exportedAt: isoDateTime,
  themes: z.array(ThemeProgressSchema),
  reading: z.array(ReadingSchema),
})
export type ProgressFile = z.infer<typeof ProgressFileSchema>

// ---------- caderno (US-08): localStorage e notebook.json, privado ----------

export const NoteSchema = z.strictObject({
  theme_id: slug,
  created_at: isoDateTime,
  text: z.string().min(1).max(NOTEBOOK_TEXT_MAX_LENGTH),
})
export type Note = z.infer<typeof NoteSchema>

export const NotebookStateSchema = z.strictObject({
  formatVersion: z.literal(FORMAT_VERSION),
  notes: z.array(NoteSchema),
})
export type NotebookState = z.infer<typeof NotebookStateSchema>

export const NotebookFileSchema = z.strictObject({
  formatVersion: z.literal(FORMAT_VERSION),
  exportedAt: isoDateTime,
  notes: z.array(NoteSchema),
})
export type NotebookFile = z.infer<typeof NotebookFileSchema>

// ---------- meta e tema ----------

export const MetaSchema = z.strictObject({
  formatVersion: z.literal(FORMAT_VERSION),
  lastProgressExportAt: isoDateTime.nullable(),
  lastNotebookExportAt: isoDateTime.nullable(),
})
export type Meta = z.infer<typeof MetaSchema>

export const ThemePrefSchema = z.enum(['light', 'dark'])
export type ThemePref = z.infer<typeof ThemePrefSchema>

// ---------- faculdade (Matriz Sistemas para Internet): data/college.json e atlas:v1:college ----------

export const COLLEGE_TEXT_MAX_LENGTH = 10_000

export const SubjectTagSchema = z.enum(['php', 'js', 'extension', 'core'])
export type SubjectTag = z.infer<typeof SubjectTagSchema>

export const SubjectSchema = z.object({
  id: slug,
  semester: z.number().int().min(1).max(12),
  name: z.string().min(1),
  hours: z.string().min(1),
  tag: SubjectTagSchema,
  prerequisites: z.array(slug).default([]),
})
export type Subject = z.infer<typeof SubjectSchema>

export const CollegeCurriculumSchema = z
  .object({
    formatVersion: z.literal(FORMAT_VERSION),
    course: z.string().min(1),
    semesters: z.array(z.number().int().min(1)).min(1),
    subjects: z.array(SubjectSchema).min(1),
  })
  .superRefine((curriculum, ctx) => {
    const issue = (message: string, path: Array<string | number>) => ctx.addIssue({ code: 'custom', message, path })
    const semesterSet = new Set(curriculum.semesters)
    const subjectIds = new Set(curriculum.subjects.map((s) => s.id))
    for (const id of duplicates(curriculum.subjects.map((s) => s.id))) {
      issue(`matéria repetida: ${id}`, ['subjects'])
    }
    curriculum.subjects.forEach((subject, i) => {
      if (!semesterSet.has(subject.semester)) {
        issue(`a matéria ${subject.id} está num período fora de semesters`, ['subjects', i, 'semester'])
      }
      for (const prereq of subject.prerequisites) {
        if (!subjectIds.has(prereq)) {
          issue(`a matéria ${subject.id} cita um pré-requisito inexistente: ${prereq}`, ['subjects', i, 'prerequisites'])
        }
      }
    })
  })
export type CollegeCurriculum = z.infer<typeof CollegeCurriculumSchema>

export const SubjectStatusSchema = z.enum(['todo', 'doing', 'done'])
export type SubjectStatus = z.infer<typeof SubjectStatusSchema>

export const SubjectProgressSchema = z.strictObject({
  subject_id: slug,
  status: SubjectStatusSchema,
  learned: z.string().max(COLLEGE_TEXT_MAX_LENGTH),
  difficulty: z.string().max(COLLEGE_TEXT_MAX_LENGTH),
  notes: z.string().max(COLLEGE_TEXT_MAX_LENGTH),
  updated_at: isoDateTime.nullable(),
})
export type SubjectProgress = z.infer<typeof SubjectProgressSchema>

export const CollegeStateSchema = z.strictObject({
  formatVersion: z.literal(FORMAT_VERSION),
  subjects: z.array(SubjectProgressSchema),
})
export type CollegeState = z.infer<typeof CollegeStateSchema>

export const CollegeFileSchema = z.strictObject({
  formatVersion: z.literal(FORMAT_VERSION),
  exportedAt: isoDateTime,
  subjects: z.array(SubjectProgressSchema),
})
export type CollegeFile = z.infer<typeof CollegeFileSchema>

// ---------- rota da etapa (cronograma passo a passo): atlas:v1:route ----------

export const RouteStateSchema = z.strictObject({
  formatVersion: z.literal(FORMAT_VERSION),
  completed: z.array(slug),
})
export type RouteState = z.infer<typeof RouteStateSchema>

// ---------- leitura e mensagens ----------

/** Transforma os problemas do zod em frases curtas, com o caminho do campo. */
export function formatIssues(error: z.ZodError, limit = 3): string[] {
  const lines = error.issues.slice(0, limit).map((issue) => {
    const path = issue.path.map(String).join('.')
    return path ? `${path}: ${issue.message}` : issue.message
  })
  const rest = error.issues.length - limit
  if (rest > 0) lines.push(`e mais ${rest} ${rest === 1 ? 'problema' : 'problemas'}`)
  return lines
}

export type ParseResult<T> = { ok: true; value: T } | { ok: false; issues: string[] }

export function parseRoadmap(input: unknown): ParseResult<Roadmap> {
  const result = RoadmapSchema.safeParse(input)
  return result.success ? { ok: true, value: result.data } : { ok: false, issues: formatIssues(result.error, 10) }
}

export function parseCollege(input: unknown): ParseResult<CollegeCurriculum> {
  const result = CollegeCurriculumSchema.safeParse(input)
  return result.success ? { ok: true, value: result.data } : { ok: false, issues: formatIssues(result.error, 10) }
}
