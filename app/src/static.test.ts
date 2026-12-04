import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const srcDir = import.meta.dirname
const appDir = resolve(srcDir, '..')

const allFiles = readdirSync(srcDir, { recursive: true, encoding: 'utf8' }).map((f) => f.replaceAll('\\', '/'))
const isTest = (f: string) => /\.test\.tsx?$/.test(f) || f.startsWith('test/')
const sourceFiles = allFiles.filter((f) => /\.(ts|tsx)$/.test(f) && !isTest(f))
const read = (f: string) => readFileSync(resolve(srcDir, f), 'utf8')

describe('código da página (US-08)', () => {
  // US-08.AC-12 (NFR-07)
  it('é TypeScript: nenhum .js nem .jsx em src/ ou na configuração', () => {
    expect(allFiles.filter((f) => /\.(js|jsx|mjs|cjs)$/.test(f))).toEqual([])
    const rootFiles = readdirSync(appDir, { encoding: 'utf8' })
    expect(rootFiles.filter((f) => /\.(js|jsx|mjs|cjs)$/.test(f))).toEqual([])
    expect(sourceFiles.length).toBeGreaterThan(5)
  })

  // US-08.AC-8 (NFR-09, NFR-SEC-12)
  it('não faz requisição de rede', () => {
    const network = /\bfetch\s*\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|navigator\.serviceWorker|import\(\s*['"]https?:/
    const offenders = sourceFiles.filter((f) => network.test(read(f)))
    expect(offenders).toEqual([])
  })

  // US-08.AC-9 (NFR-SEC-07)
  it('não injeta HTML: nada de dangerouslySetInnerHTML, innerHTML nem eval', () => {
    const unsafe = /dangerouslySetInnerHTML|\.innerHTML\s*=|outerHTML\s*=|insertAdjacentHTML|\beval\s*\(|new Function\s*\(/
    const offenders = sourceFiles.filter((f) => unsafe.test(read(f)))
    expect(offenders).toEqual([])
  })

  // US-08.AC-8: o mapa vem de data/roadmap.json, empacotado; nada é baixado
  it('lê o mapa de data/roadmap.json por import, não pela rede', () => {
    expect(read('data.ts')).toMatch(/from '\.\.\/\.\.\/data\/roadmap\.json'/)
  })
})
