// Regras da aba Rota (cronograma passo a passo dentro de cada etapa e níveis de exercício).
import { FORMAT_VERSION, type RouteLevel, type RouteState, type RouteStep, type Theme } from './schemas'

export const ROUTE_LEVEL_LABEL: Record<RouteLevel, string> = {
  beginner: 'Iniciante',
  intermediate: 'Médio',
  advanced: 'Avançado',
}

export const ROUTE_LEVEL_HINT: Record<RouteLevel, string> = {
  beginner: 'Guiado: classes, funções e variáveis informadas para destravar a escrita.',
  intermediate: 'Semi-guiado: requisitos e direção, deixando você decidir parte da estrutura.',
  advanced: 'Autônomo: apenas enunciado e saída esperada; você decide tudo.',
}

export function emptyRouteState(): RouteState {
  return { formatVersion: FORMAT_VERSION, completed: [] }
}

export function isStepCompleted(state: RouteState, stepId: string): boolean {
  return state.completed.includes(stepId)
}

export function toggleRouteStep(state: RouteState, stepId: string): RouteState {
  const exists = state.completed.includes(stepId)
  return {
    formatVersion: FORMAT_VERSION,
    completed: exists ? state.completed.filter((id) => id !== stepId) : [...state.completed, stepId],
  }
}

export function orderedRouteSteps(theme: Theme): RouteStep[] {
  return [...theme.route].sort((a, b) => a.order - b.order)
}

export function summarizeRoute(
  steps: RouteStep[],
  state: RouteState,
): { total: number; done: number; percent: number; nextStep: RouteStep | null } {
  const doneSet = new Set(state.completed)
  const sorted = [...steps].sort((a, b) => a.order - b.order)
  const done = sorted.filter((s) => doneSet.has(s.id)).length
  const total = sorted.length
  const percent = total > 0 ? Math.round((done / total) * 100) : 0
  const nextStep = sorted.find((s) => !doneSet.has(s.id)) ?? null
  return { total, done, percent, nextStep }
}
