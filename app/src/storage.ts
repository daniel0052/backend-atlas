// Camada de armazenamento (ADR-0005, item 3): o estado do estudante fica no localStorage,
// em chaves com a versão do formato no nome. Tudo o que é lido passa pelo esquema.
import type { ZodType } from 'zod'
import { emptyCollegeState, normalizeCollegeState } from './domain/college'
import { emptyNotebook } from './domain/notebook'
import { emptyRouteState } from './domain/route'
import { emptyProgress, normalizeProgress } from './domain/rules'
import {
  CollegeStateSchema,
  FORMAT_VERSION,
  MetaSchema,
  NotebookStateSchema,
  ProgressStateSchema,
  RouteStateSchema,
  ThemePrefSchema,
  TrackIdSchema,
  type CollegeCurriculum,
  type CollegeState,
  type Meta,
  type NotebookState,
  type ProgressState,
  type Roadmap,
  type RouteState,
  type ThemePref,
  type TrackId,
} from './domain/schemas'

export const KEYS = {
  progress: 'atlas:v1:progress',
  notebook: 'atlas:v1:notebook',
  meta: 'atlas:v1:meta',
  theme: 'atlas:v1:theme',
  track: 'atlas:v1:track',
  college: 'atlas:v1:college',
  route: 'atlas:v1:route',
} as const

export interface Loaded<T> {
  value: T
  /** Motivo, quando o que estava salvo não pôde ser usado. */
  problem: string | null
}

export function emptyMeta(): Meta {
  return { formatVersion: FORMAT_VERSION, lastProgressExportAt: null, lastNotebookExportAt: null }
}

export function createStore(storage: Storage) {
  function read<T>(key: string, schema: ZodType<T>, fallback: () => T): Loaded<T> {
    let raw: string | null
    try {
      raw = storage.getItem(key)
    } catch {
      return { value: fallback(), problem: 'O navegador não deixou ler o que estava salvo.' }
    }
    if (raw === null) return { value: fallback(), problem: null }

    let data: unknown
    try {
      data = JSON.parse(raw)
    } catch {
      data = undefined
    }
    const result = schema.safeParse(data)
    if (result.success) return { value: result.data, problem: null }

    // Não apaga nada: guarda uma cópia do valor estranho e começa do zero.
    const copyKey = `${key}:invalid`
    try {
      storage.setItem(copyKey, raw)
    } catch {
      // sem espaço para a cópia: segue sem ela
    }
    return {
      value: fallback(),
      problem: `O que estava salvo em ${key} não está no formato esperado. A página começou do zero e guardou uma cópia em ${copyKey}.`,
    }
  }

  function write(key: string, value: unknown): boolean {
    try {
      storage.setItem(key, JSON.stringify(value))
      return true
    } catch {
      return false
    }
  }

  return {
    loadProgress(roadmap: Roadmap): Loaded<ProgressState> {
      const loaded = read(KEYS.progress, ProgressStateSchema, () => emptyProgress(roadmap))
      return { value: normalizeProgress(loaded.value, roadmap), problem: loaded.problem }
    },
    saveProgress: (state: ProgressState) => write(KEYS.progress, state),
    loadNotebook: (): Loaded<NotebookState> => read(KEYS.notebook, NotebookStateSchema, emptyNotebook),
    saveNotebook: (notebook: NotebookState) => write(KEYS.notebook, notebook),
    loadMeta: (): Loaded<Meta> => read(KEYS.meta, MetaSchema, emptyMeta),
    saveMeta: (meta: Meta) => write(KEYS.meta, meta),
    loadThemePref(): ThemePref | null {
      try {
        const result = ThemePrefSchema.safeParse(storage.getItem(KEYS.theme))
        return result.success ? result.data : null
      } catch {
        return null
      }
    },
    saveThemePref(theme: ThemePref): boolean {
      try {
        storage.setItem(KEYS.theme, theme)
        return true
      } catch {
        return false
      }
    },
    loadTrackPref(): TrackId {
      try {
        const result = TrackIdSchema.safeParse(storage.getItem(KEYS.track))
        return result.success ? result.data : 'php'
      } catch {
        return 'php'
      }
    },
    saveTrackPref(track: TrackId): boolean {
      try {
        storage.setItem(KEYS.track, track)
        return true
      } catch {
        return false
      }
    },
    loadCollege(curriculum: CollegeCurriculum): Loaded<CollegeState> {
      const loaded = read(KEYS.college, CollegeStateSchema, () => emptyCollegeState(curriculum))
      return { value: normalizeCollegeState(loaded.value, curriculum), problem: loaded.problem }
    },
    saveCollege: (state: CollegeState) => write(KEYS.college, state),
    loadRoute: (): Loaded<RouteState> => read(KEYS.route, RouteStateSchema, emptyRouteState),
    saveRoute: (state: RouteState) => write(KEYS.route, state),
  }
}

export type Store = ReturnType<typeof createStore>

/** O localStorage, ou um substituto em memória quando o navegador o bloqueia. */
export function browserStorage(): Storage {
  try {
    const storage = window.localStorage
    storage.getItem(KEYS.theme)
    return storage
  } catch {
    const data = new Map<string, string>()
    return {
      get length() {
        return data.size
      },
      clear: () => data.clear(),
      getItem: (key) => data.get(key) ?? null,
      key: (index) => [...data.keys()][index] ?? null,
      removeItem: (key) => void data.delete(key),
      setItem: (key, value) => void data.set(key, String(value)),
    }
  }
}
