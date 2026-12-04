import { daysElapsed } from './dates'
import type { Meta } from './schemas'

export const BACKUP_WARNING_DAYS = 7

/**
 * Aviso de backup (ADR-0005): o navegador pode apagar o localStorage, então a página lembra de
 * exportar quando o último export do progresso passou de 7 dias, ou quando nunca houve um e já
 * existe progresso a perder. `daysSince` é null quando nunca houve export.
 */
export function backupNotice(meta: Meta, now: Date, hasProgress: boolean): { daysSince: number | null } | null {
  const last = meta.lastProgressExportAt
  if (last === null) return hasProgress ? { daysSince: null } : null
  const overLimit = now.getTime() - Date.parse(last) > BACKUP_WARNING_DAYS * 24 * 60 * 60 * 1000
  return overLimit ? { daysSince: daysElapsed(last, now) } : null
}
