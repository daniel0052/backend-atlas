import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { realRoadmap } from './test/fixtures'

// T-23: confere os tutores em tutors/ contra o mapa (US-07, R-53).
const dir = resolve(import.meta.dirname, '../../tutors')
const files = readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'README.md' && f !== 'laravel-boost-guideline.md')
const topics = files.map((f) => f.replace(/\.md$/, ''))
const read = (topic: string) => readFileSync(resolve(dir, `${topic}.md`), 'utf8')
const depsOf = (text: string) => [...(text.match(/^\| Carrega junto \|(.*)\|$/m)?.[1] ?? '').matchAll(/\[`([a-z-]+)`\]/g)].map((m) => m[1]!)

describe('tutores (US-07)', () => {
  // R-53: toda etapa do mapa, em todos os níveis, tem um tutor que existe
  it('toda etapa aponta para um tutor que existe', () => {
    for (const theme of realRoadmap.themes) {
      expect(theme.tutor, theme.id).not.toBeNull()
      expect(existsSync(resolve(dir, `${theme.tutor}.md`)), `${theme.id} → ${theme.tutor}`).toBe(true)
    }
  })

  // US-07.AC-2: as dependências carregam junto
  it('toda dependência de tutor existe', () => {
    for (const topic of topics) for (const dep of depsOf(read(topic))) expect(topics, `${topic} → ${dep}`).toContain(dep)
  })

  // US-07.AC-3, AC-13: o que todo tutor precisa ter
  it('todo tutor tem versão, canal, fontes, prova e pergunta de teste', () => {
    for (const topic of topics) {
      const text = read(topic)
      for (const section of ['| Versão em uso |', '## Canal da documentação', '## Fontes da estante', '## O que a prova cobre', '## Pergunta de teste']) {
        expect(text, `${topic}: ${section}`).toContain(section)
      }
      expect(text, topic).toContain(`/tutor ${topic} prova`)
    }
  })

  // R-53: o mentor conhece tudo
  it('o mentor carrega todos os outros tutores', () => {
    const deps = depsOf(read('mentor'))
    expect(deps.sort()).toEqual(topics.filter((t) => t !== 'mentor').sort())
  })

  it('o índice lista todos os tutores', () => {
    const index = readFileSync(resolve(dir, 'README.md'), 'utf8')
    for (const topic of topics) expect(index, topic).toContain(`[\`${topic}\`](${topic}.md)`)
  })
})
