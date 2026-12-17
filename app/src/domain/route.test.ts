import { describe, expect, it } from 'vitest'
import { realRoadmap } from '../test/fixtures'
import { emptyRouteState, isStepCompleted, orderedRouteSteps, summarizeRoute, toggleRouteStep } from './route'

describe('rota da etapa', () => {
  const phpTheme = realRoadmap.themes.find((t) => t.id === 'php-language')!

  it('a etapa 1 de PHP tem 10 passos ordenados do iniciante ao avançado', () => {
    const steps = orderedRouteSteps(phpTheme)
    expect(steps).toHaveLength(10)
    expect(steps[0]?.level).toBe('beginner')
    expect(steps.at(-1)?.level).toBe('advanced')
    expect(steps.at(-1)?.id).toBe('php-10-prova-final')
  })

  it('alterna conclusão dos passos, calcula percentual e aponta o próximo passo', () => {
    const steps = orderedRouteSteps(phpTheme)
    let state = emptyRouteState()
    expect(summarizeRoute(steps, state)).toMatchObject({ total: 10, done: 0, percent: 0 })
    expect(summarizeRoute(steps, state).nextStep?.id).toBe('php-01-sintaxe')

    state = toggleRouteStep(state, 'php-01-sintaxe')
    expect(isStepCompleted(state, 'php-01-sintaxe')).toBe(true)
    expect(summarizeRoute(steps, state)).toMatchObject({ total: 10, done: 1, percent: 10 })
    expect(summarizeRoute(steps, state).nextStep?.id).toBe('php-02-condicionais')

    state = toggleRouteStep(state, 'php-01-sintaxe')
    expect(isStepCompleted(state, 'php-01-sintaxe')).toBe(false)
  })
})
