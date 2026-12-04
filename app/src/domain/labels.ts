import type { Stage } from './serpentine'

const STAGE_STATUS: Record<Stage['status'], string> = { done: 'feita', studying: 'estudando', todo: 'a fazer' }
const PROJECT_STATUS: Record<Stage['status'], string> = { done: 'feito', studying: 'em andamento', todo: 'a fazer' }

/** O nome de cada ponto para o leitor de tela: número, nome, nível e status. */
export function buildNodeLabel(stage: Stage): string {
  const status = stage.kind === 'project' ? PROJECT_STATUS[stage.status] : STAGE_STATUS[stage.status]
  const head = stage.kind === 'project' ? `${stage.code}, projeto real: ${stage.name}` : `${stage.number}. ${stage.name}`
  const where = stage.track ? `${stage.levelName}, trilha ${stage.track === 'php' ? 'PHP' : 'Node'}` : stage.levelName
  const extras = [stage.here ? 'você está aqui' : null, stage.detail].filter(Boolean).join(', ')
  return `${head} (${where}): ${status}${extras ? `, ${extras}` : ''}`
}
