import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/400.css'
import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { rawCollege, rawRoadmap } from './data'
import { parseCollege, parseRoadmap } from './domain/schemas'
import { resolveTheme } from './domain/theme'
import { useMediaQuery } from './hooks'
import { browserStorage, createStore } from './storage'

const storage = browserStorage()
const roadmap = parseRoadmap(rawRoadmap)
const college = parseCollege(rawCollege)

// O modo vale antes do primeiro desenho, para a página não piscar.
const systemDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
document.documentElement.dataset.theme = resolveTheme(createStore(storage).loadThemePref(), systemDark)

function Root() {
  const systemPrefersDark = useMediaQuery('(prefers-color-scheme: dark)')
  if (!roadmap.ok) {
    return (
      <main className="mx-auto max-w-[760px] px-6 py-10">
        <h1 className="text-h2 font-medium">O data/roadmap.json não passou na validação</h1>
        <p className="text-muted">Corrija o arquivo e recarregue a página. O que está salvo no navegador não foi tocado.</p>
        <ul className="rounded-card bg-danger-bg p-5 pl-9 text-small text-danger-text">
          {roadmap.issues.map((issue) => (
            <li key={issue}>{issue}</li>
          ))}
        </ul>
      </main>
    )
  }
  if (!college.ok) {
    return (
      <main className="mx-auto max-w-[760px] px-6 py-10">
        <h1 className="text-h2 font-medium">O data/college.json não passou na validação</h1>
        <p className="text-muted">Corrija o arquivo e recarregue a página. O que está salvo no navegador não foi tocado.</p>
        <ul className="rounded-card bg-danger-bg p-5 pl-9 text-small text-danger-text">
          {college.issues.map((issue) => (
            <li key={issue}>{issue}</li>
          ))}
        </ul>
      </main>
    )
  }
  return <App roadmap={roadmap.value} college={college.value} storage={storage} systemPrefersDark={systemPrefersDark} />
}

const container = document.getElementById('root')
if (!container) throw new Error('Falta o elemento #root em index.html')

createRoot(container).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
