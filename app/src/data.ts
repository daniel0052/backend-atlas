// O conteúdo-base vem de data/roadmap.json, empacotado pelo Vite (ADR-0005): nada é baixado.
// O tipo fica `unknown` de propósito, porque o arquivo só vale depois de passar pelo esquema.
import collegeJson from '../../data/college.json'
import roadmapJson from '../../data/roadmap.json'

export const rawRoadmap: unknown = roadmapJson
export const rawCollege: unknown = collegeJson
