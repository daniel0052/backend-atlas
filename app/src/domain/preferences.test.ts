import { describe, expect, it } from 'vitest'
import { daysBefore, NOW } from '../test/fixtures'
import { backupNotice, BACKUP_WARNING_DAYS } from './backup'
import { daysBetween, localDate } from './dates'
import { nextTheme, resolveTheme } from './theme'

describe('aviso de backup (US-08.AC-10)', () => {
  const meta = (last: Date | null) => ({
    formatVersion: 1 as const,
    lastProgressExportAt: last ? last.toISOString() : null,
    lastNotebookExportAt: null,
  })

  it('avisa quando o último export de progresso tem mais de 7 dias', () => {
    expect(BACKUP_WARNING_DAYS).toBe(7)
    expect(backupNotice(meta(daysBefore(NOW, 9)), NOW, true)).toEqual({ daysSince: 9 })
  })

  it('não avisa com um export recente', () => {
    expect(backupNotice(meta(daysBefore(NOW, 2)), NOW, true)).toBeNull()
    expect(backupNotice(meta(daysBefore(NOW, 7)), NOW, true)).toBeNull()
  })

  it('avisa quando nunca exportou e já há progresso; sem progresso, não', () => {
    expect(backupNotice(meta(null), NOW, true)).toEqual({ daysSince: null })
    expect(backupNotice(meta(null), NOW, false)).toBeNull()
  })
})

describe('modo claro e escuro (US-08.AC-13)', () => {
  it('segue o sistema quando não há escolha salva', () => {
    expect(resolveTheme(null, true)).toBe('dark')
    expect(resolveTheme(null, false)).toBe('light')
  })

  it('a escolha salva vale mais que o sistema', () => {
    expect(resolveTheme('light', true)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
  })

  it('o botão alterna entre os dois modos', () => {
    expect(nextTheme('light')).toBe('dark')
    expect(nextTheme('dark')).toBe('light')
  })
})

describe('datas', () => {
  it('usa a data local, sem o fuso mudar o dia', () => {
    expect(localDate(NOW)).toBe('2026-12-03')
    expect(daysBetween('2026-11-28', '2026-12-03')).toBe(5)
  })
})
