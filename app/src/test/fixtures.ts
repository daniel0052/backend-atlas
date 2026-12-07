import { rawCollege, rawRoadmap } from '../data'
import { parseCollege, parseRoadmap, type CollegeCurriculum, type Roadmap } from '../domain/schemas'

export function mustParse(input: unknown): Roadmap {
  const result = parseRoadmap(input)
  if (!result.ok) throw new Error(result.issues.join('\n'))
  return result.value
}

export function mustParseCollege(input: unknown): CollegeCurriculum {
  const result = parseCollege(input)
  if (!result.ok) throw new Error(result.issues.join('\n'))
  return result.value
}

/** Mapa pequeno para as regras: duas etapas da trilha PHP, uma da Node e uma do pleno. */
export const fixtureInput = {
  formatVersion: 1,
  levels: [
    { id: 'junior', name: 'Júnior' },
    { id: 'mid', name: 'Pleno' },
  ],
  tracks: [
    { id: 'php', name: 'PHP', path: 'PHP → Laravel', lab_dir: 'labs/php' },
    { id: 'node', name: 'Node', path: 'Node.js → Express', lab_dir: 'labs/node' },
  ],
  themes: [
    { id: 'php-http', level_id: 'junior', track_id: 'php', order: 1, name: 'HTTP', project_step: 'O J1 vira uma API em PHP puro.', tutor: 'http', source_ids: ['rfc-9110'] },
    { id: 'php-database', level_id: 'junior', track_id: 'php', order: 2, name: 'Banco de dados', project_step: 'A API grava no MySQL com PDO.', tutor: 'sql', source_ids: ['pg', 'ddia'] },
    { id: 'node-http', level_id: 'junior', track_id: 'node', order: 3, name: 'HTTP', project_step: 'A API com o módulo http do Node.', tutor: 'http', source_ids: ['rfc-9110'] },
    { id: 'cache', level_id: 'mid', order: 1, name: 'Cache', project_step: '', source_ids: [] },
  ],
  sources: [
    { id: 'rfc-9110', kind: 'rfc', title: 'RFC 9110', author: 'IETF', chapters: 'seção 9', url: 'https://www.rfc-editor.org/rfc/rfc9110' },
    { id: 'pg', kind: 'docs', title: 'PostgreSQL Documentation', author: 'PGDG', url: 'https://www.postgresql.org/docs/current/' },
    { id: 'ddia', kind: 'book', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', url: null },
  ],
  realProjects: [{ code: 'J1', level_id: 'junior', name: 'Estoque', pitch: 'API de estoque.', links: [] }],
}

export const roadmap = mustParse(fixtureInput)

/** O data/roadmap.json do repositório, o mesmo que a página abre. */
export const realRoadmap = mustParse(rawRoadmap)

/** O data/college.json do repositório, a matriz de Sistemas para Internet. */
export const realCollege = mustParseCollege(rawCollege)

/** Meio-dia no fuso local: a data local é sempre 2026-12-03. */
export const NOW = new Date(2026, 11, 3, 12, 0, 0)
export const TODAY = '2026-12-03'

export function daysBefore(date: Date, days: number): Date {
  return new Date(date.getTime() - days * 24 * 60 * 60 * 1000)
}
