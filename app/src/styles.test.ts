import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(resolve(import.meta.dirname, 'index.css'), 'utf8')
const tokens = JSON.parse(readFileSync(resolve(import.meta.dirname, '../../design/tokens.json'), 'utf8')) as {
  modes: Record<'light' | 'dark', Record<string, string>>
  contrast: { results: Array<{ mode: 'light' | 'dark'; pair: string; min: number }> }
}

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

/** Lê as variáveis do bloco de um modo: `:root[data-theme="dark"] { --bg: #...; }`. */
function modeVars(mode: 'light' | 'dark'): Record<string, string> {
  const block = new RegExp(`\\[data-theme="${mode}"\\][^{]*\\{([^}]*)\\}`).exec(css)
  if (!block) throw new Error(`bloco do modo ${mode} não encontrado em index.css`)
  const vars: Record<string, string> = {}
  for (const [, name, value] of block[1]!.matchAll(/--([\w-]+):\s*([^;]+);/g)) vars[name!] = value!.trim()
  return vars
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

describe('visual (US-08)', () => {
  for (const mode of ['light', 'dark'] as const) {
    // US-08.AC-16 (BR-34): a página usa os valores de design/tokens.json
    it(`as cores do modo ${mode} são as de design/tokens.json`, () => {
      const vars = modeVars(mode)
      for (const [name, value] of Object.entries(tokens.modes[mode])) {
        expect(vars[kebab(name)]?.toUpperCase(), `--${kebab(name)}`).toBe(value.toUpperCase())
      }
    })

    // US-08.AC-14 (NFR-11): texto 4,5:1 e elemento gráfico 3:1, medidos no CSS da página
    it(`todo par de contraste do modo ${mode} passa na WCAG AA`, () => {
      const vars = modeVars(mode)
      const pairs = tokens.contrast.results.filter((r) => r.mode === mode)
      expect(pairs.length).toBeGreaterThan(10)
      for (const { pair, min } of pairs) {
        const [fg, bg] = pair.split(' / ').map((p) => vars[kebab(p.trim())]) as [string, string]
        expect(contrast(fg, bg), pair).toBeGreaterThanOrEqual(min)
      }
    })
  }

  // US-08.AC-16: sem a paleta padrão do Tailwind, só os tokens
  it('desliga a paleta padrão do Tailwind', () => {
    expect(css).toMatch(/--color-\*:\s*initial;/)
  })

  // US-08.AC-15 (NFR-12)
  it('com prefers-reduced-motion, nada se mexe', () => {
    const block = /@media \(prefers-reduced-motion: reduce\)\s*\{([\s\S]*?)\n\}/.exec(css)
    expect(block).not.toBeNull()
    expect(block![1]).toMatch(/animation:\s*none\s*!important/)
    expect(block![1]).toMatch(/transition:\s*none\s*!important/)
    expect(block![1]).toMatch(/stroke-dashoffset:\s*0/)
  })

  // US-08.AC-8 (NFR-09): fontes empacotadas, nada carregado de fora
  it('não carrega fonte nem estilo de fora', () => {
    expect(css).not.toMatch(/url\(\s*['"]?https?:/)
    expect(css).not.toMatch(/@import\s+url\(/)
  })
})
