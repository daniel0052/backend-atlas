import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { KEYS } from './storage'
import { daysBefore, NOW, realRoadmap } from './test/fixtures'

type Download = (filename: string, text: string) => void
type User = ReturnType<typeof userEvent.setup>

const CHECK_PROJECT = 'Incremento no projeto funcionando, com testes passando'
const CHECK_EXAM = 'Prova com o tutor feita'
const CHECK_VIDEO = 'Vídeo explicando a etapa (opcional)'

function setup(options: { systemPrefersDark?: boolean } = {}) {
  const fetchSpy = vi.fn()
  const xhrSpy = vi.fn()
  vi.stubGlobal('fetch', fetchSpy)
  vi.stubGlobal('XMLHttpRequest', xhrSpy)
  const download = vi.fn<Download>()
  const user = userEvent.setup()
  const view = render(
    <App
      roadmap={realRoadmap}
      storage={localStorage}
      now={() => NOW}
      download={download}
      systemPrefersDark={options.systemPrefersDark ?? false}
    />,
  )
  return { user, download, fetchSpy, xhrSpy, ...view }
}

function stored(key: string): unknown {
  return JSON.parse(localStorage.getItem(key) ?? 'null')
}

function themeEntry(themeId: string) {
  const progress = stored(KEYS.progress) as { themes: Array<{ theme_id: string; status: string }> } | null
  return progress?.themes.find((t) => t.theme_id === themeId)
}

/** Fecha o modal da etapa, se estiver aberto: com ele aberto, o resto da página fica inerte. */
async function closeStage(user: User) {
  const dialog = screen.queryByRole('dialog')
  if (dialog) await user.click(within(dialog).getByRole('button', { name: 'Fechar' }))
}

/** Abre uma etapa clicando no ponto da linha e devolve o modal. */
async function openStage(user: User, name: RegExp) {
  await closeStage(user)
  await user.click(screen.getByRole('button', { name }))
  return screen.getByRole('dialog', { name: /^Etapa selecionada/ })
}

beforeEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})

afterEach(() => cleanup())

describe('página principal (US-08)', () => {
  // US-08.AC-2
  it('mostra a linha em serpentina com as etapas numeradas, o seletor de trilha, os projetos, o stepper e o contador', () => {
    const { fetchSpy } = setup()
    const road = screen.getByRole('group', { name: /Linha do roadmap/ })
    expect(within(road).getAllByRole('button', { name: /^\d+\. / })).toHaveLength(24)
    expect(within(road).getByRole('button', { name: /^J1, projeto real/ })).toBeTruthy()
    expect(within(road).getByRole('button', { name: /^1\. PHP \(Júnior, trilha PHP\): a fazer, você está aqui/ })).toBeTruthy()
    expect(within(road).getByText('JÚNIOR')).toBeTruthy()
    expect(within(road).getByText('PLENO')).toBeTruthy()
    expect(within(road).getByText('PHP → Laravel')).toBeTruthy()
    expect(within(road).queryByText('JS/TS → Node.js → Express')).toBeNull()

    const selector = screen.getByRole('group', { name: 'Trilha do júnior' })
    expect(within(selector).getByRole('button', { name: /PHP/ }).getAttribute('aria-pressed')).toBe('true')
    expect(within(selector).getByRole('button', { name: /JS\/TS/ }).getAttribute('aria-pressed')).toBe('false')

    const stepper = screen.getByRole('navigation', { name: 'Níveis' })
    expect(within(stepper).getByText('Júnior').getAttribute('aria-current')).toBe('step')
    expect(screen.getByText('Etapa 1 · 0 de 12 feitas no júnior')).toBeTruthy()
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('troca a trilha do júnior entre PHP e JS/TS e salva a escolha', async () => {
    const { user } = setup()
    const selector = screen.getByRole('group', { name: 'Trilha do júnior' })
    await user.click(within(selector).getByRole('button', { name: /JS\/TS/ }))
    expect(localStorage.getItem(KEYS.track)).toBe('node')

    const road = screen.getByRole('group', { name: /Linha do roadmap/ })
    expect(within(road).getByRole('button', { name: /^1\. Node\.js/ })).toBeTruthy()
    expect(within(road).getByText('JS/TS → Node.js → Express')).toBeTruthy()
    expect(within(road).queryByText('PHP → Laravel')).toBeNull()
  })

  // US-08.AC-3: a etapa abre num modal, sem descer a página
  it('abre a etapa num modal, passa para a próxima e fecha', async () => {
    const { user } = setup()
    let dialog = await openStage(user, /^2\. HTTP/)
    expect(within(dialog).getByRole('heading', { name: 'HTTP' })).toBeTruthy()

    await user.click(within(dialog).getByRole('button', { name: 'Próxima etapa: Banco de dados' }))
    dialog = screen.getByRole('dialog')
    expect(within(dialog).getByRole('heading', { name: 'Banco de dados' })).toBeTruthy()

    await user.click(within(dialog).getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Abrir etapa' }))
    expect(within(screen.getByRole('dialog')).getByRole('heading', { name: 'PHP' })).toBeTruthy()

    // Esc fecha, e o mesmo ponto abre de novo
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
    await user.click(screen.getByRole('button', { name: /^1\. PHP/ }))
    expect(screen.getByRole('dialog')).toBeTruthy()
  })

  // US-08.AC-3, US-08.AC-17: o que entra no projeto e a prova, em blueprint; referências e livros separados
  it('abre uma etapa com o incremento no projeto, a prova, a trilha, as referências e os livros', async () => {
    const { user } = setup()
    let detail = await openStage(user, /^5\. Testes/)
    expect(within(detail).getByRole('heading', { name: 'Testes' })).toBeTruthy()
    expect(within(detail).getByText(/Etapa 5 · Júnior · PHP → Laravel/)).toBeTruthy()

    // US-03.AC-5: a etapa fora da ordem do roadmap.sh diz o motivo
    expect(within(detail).getByText(/O roadmap.sh põe testes depois de CI\/CD/)).toBeTruthy()

    const blueprint = within(detail).getByRole('group', { name: 'No projeto e prova da etapa' })
    expect(blueprint.className).toContain('atlas-blueprint')
    expect(within(blueprint).getByText(/Testes de unidade e de API no J1/)).toBeTruthy()
    expect(within(blueprint).getByText('labs/php/projects/j1/')).toBeTruthy()
    expect(within(blueprint).getByText('/tutor laravel prova')).toBeTruthy()
    for (const name of [CHECK_PROJECT, CHECK_EXAM, CHECK_VIDEO]) {
      expect(within(blueprint).getByRole('checkbox', { name })).toBeTruthy()
    }

    const link = within(detail).getByRole('link', { name: /Laravel: Testing/ })
    expect(link.getAttribute('href')).toBe('https://laravel.com/php/docs/testing')
    expect(link.getAttribute('rel')).toContain('noopener')
    expect(within(detail).getByLabelText('Status da etapa')).toBeTruthy()
    expect(within(detail).getByLabelText('Nota da etapa')).toBeTruthy()

    detail = await openStage(user, /^3\. Banco de dados/)
    const books = within(detail).getByRole('list', { name: 'Livros' })
    expect(within(books).getByRole('link', { name: /^SQL – Guia Prático/ })).toBeTruthy()
    const references = within(detail).getByRole('list', { name: 'Referências' })
    expect(within(references).getByRole('link', { name: /MySQL 8.4 Reference Manual/ })).toBeTruthy()
  })

  // US-04.AC-2 (BR-19)
  it('não deixa abrir uma segunda etapa "estudando" e diz qual está aberta', async () => {
    const { user } = setup()
    let detail = await openStage(user, /^1\. PHP/)
    await user.selectOptions(within(detail).getByLabelText('Status da etapa'), 'studying')
    expect(themeEntry('php-language')?.status).toBe('studying')

    detail = await openStage(user, /^2\. HTTP/)
    await user.selectOptions(within(detail).getByLabelText('Status da etapa'), 'studying')
    expect(within(detail).getByRole('alert').textContent).toContain('PHP')
    expect(themeEntry('php-http')?.status).toBe('todo')
    expect((within(detail).getByLabelText('Status da etapa') as HTMLSelectElement).value).toBe('todo')
  })

  // US-04.AC-3, US-04.AC-9 (BR-06)
  it('só marca "feita" com o incremento no projeto, a prova com o tutor e a nota', async () => {
    const { user } = setup()
    const detail = await openStage(user, /^1\. PHP/)
    const status = within(detail).getByLabelText('Status da etapa')
    await user.selectOptions(status, 'studying')
    await user.click(within(detail).getByRole('checkbox', { name: CHECK_PROJECT }))
    await user.type(within(detail).getByLabelText('Nota da etapa'), 'Classes e tipos em PHP 8.')

    await user.selectOptions(status, 'done')
    expect(within(detail).getByRole('alert').textContent).toMatch(/prova com o tutor/)
    expect(themeEntry('php-language')?.status).toBe('studying')

    await user.click(within(detail).getByRole('checkbox', { name: CHECK_EXAM }))
    await user.selectOptions(status, 'done')
    expect(themeEntry('php-language')).toMatchObject({
      status: 'done',
      project_done: true,
      exam_done: true,
      video_done: false,
      note: 'Classes e tipos em PHP 8.',
    })
  })

  // US-04.AC-7, US-06.AC-1 (BR-12): a planta do projeto real, em blueprint
  it('abre a planta do J1 com o incremento de cada etapa da trilha selecionada', async () => {
    const { user } = setup()
    const detail = await openStage(user, /^J1, projeto real/)
    const plan = within(detail).getByRole('group', { name: 'Planta do projeto J1' })
    expect(plan.className).toContain('atlas-blueprint')
    expect(within(plan).getByRole('heading', { name: 'J1 · Estoque e pedidos de uma distribuidora' })).toBeTruthy()
    expect(within(plan).getByText(/Ainda não começou · 0 de 11 etapas feitas/)).toBeTruthy()
    expect(within(plan).getByRole('list', { name: 'PHP → Laravel' })).toBeTruthy()
    expect(within(plan).queryByRole('list', { name: 'JS/TS → Node.js → Express' })).toBeNull()
    expect(within(plan).getByText(/A API grava produtos e pedidos no MySQL/)).toBeTruthy()
  })

  // US-08.AC-4
  it('salva a anotação do caderno na hora, com data, e ela continua lá ao recarregar', async () => {
    const { user, unmount } = setup()
    const detail = await openStage(user, /^1\. PHP/)
    await user.type(within(detail).getByLabelText('Nova anotação no caderno'), 'match é estrito; switch não.')
    await user.click(within(detail).getByRole('button', { name: 'Salvar anotação' }))

    expect(stored(KEYS.notebook)).toEqual({
      formatVersion: 1,
      notes: [{ theme_id: 'php-language', created_at: NOW.toISOString(), text: 'match é estrito; switch não.' }],
    })

    unmount()
    const again = setup()
    const reopened = await openStage(again.user, /^1\. PHP/)
    expect(within(reopened).getByText('match é estrito; switch não.')).toBeTruthy()
  })

  // US-08.AC-9 (NFR-SEC-07)
  it('mostra HTML ou script da anotação como texto', async () => {
    const { user, container } = setup()
    const detail = await openStage(user, /^1\. PHP/)
    const payload = '<img src=x onerror="alert(1)"><script>alert(2)</script>'
    await user.type(within(detail).getByLabelText('Nova anotação no caderno'), payload)
    await user.click(within(detail).getByRole('button', { name: 'Salvar anotação' }))
    expect(within(detail).getByText(payload)).toBeTruthy()
    expect(container.querySelector('img')).toBeNull()
    expect(document.querySelector('dialog img, dialog script')).toBeNull()
  })

  // US-08.AC-5 (FR-16, R-47)
  it('separa a estante em livros, com status de leitura, e referências', async () => {
    const { user } = setup()
    const books = screen.getByRole('region', { name: 'Livros' })
    const title = 'SQL – Guia Prático (4ª edição, Novatec, 2023)'
    const book = within(books).getByRole('listitem', { name: title })
    expect(within(book).getByText('Alice Zhao')).toBeTruthy()
    expect(within(book).getByText(/Banco de dados/)).toBeTruthy()
    expect(within(book).getByRole('link', { name: title }).getAttribute('href')).toBe('https://www.martinsfontespaulista.com.br/sql---guia-pratico-1025273/p')
    await user.selectOptions(within(book).getByLabelText(`Leitura: ${title}`), 'read')
    const progress = stored(KEYS.progress) as { reading: Array<{ source_id: string; status: string }> }
    expect(progress.reading).toContainEqual({ source_id: 'sql-guia-pratico', status: 'read' })

    const references = screen.getByRole('region', { name: 'Referências' })
    const rfc = within(references).getByRole('row', { name: /RFC 9110: HTTP Semantics/ })
    expect(within(rfc).getByText('IETF')).toBeTruthy()
    expect(within(rfc).getByText(/seções 9/)).toBeTruthy()
    expect(within(references).queryByLabelText(/^Leitura:/)).toBeNull()
    expect(within(books).queryByText('RFC 9110: HTTP Semantics')).toBeNull()
  })

  // US-04.AC-10, US-08.AC-6 (BR-32, NFR-SEC-12)
  it('exporta o progresso sem o caderno e o caderno à parte', async () => {
    const { user, download } = setup()
    const detail = await openStage(user, /^1\. PHP/)
    await user.type(within(detail).getByLabelText('Nova anotação no caderno'), 'anotação privada')
    await user.click(within(detail).getByRole('button', { name: 'Salvar anotação' }))
    await closeStage(user)

    await user.click(screen.getByRole('button', { name: 'Exportar progresso' }))
    const [progressName, progressText] = download.mock.calls[0]!
    expect(progressName).toBe('progress.json')
    expect(JSON.parse(progressText)).toMatchObject({ formatVersion: 1, exportedAt: NOW.toISOString() })
    expect(progressText).not.toContain('anotação privada')
    expect(stored(KEYS.meta)).toMatchObject({ lastProgressExportAt: NOW.toISOString() })

    await user.click(screen.getByRole('button', { name: 'Exportar caderno' }))
    const [notebookName, notebookText] = download.mock.calls[1]!
    expect(notebookName).toBe('notebook.json')
    expect(notebookText).toContain('anotação privada')
    const backup = screen.getByRole('region', { name: /^Backup/ })
    expect(within(backup).getByRole('status').textContent).toMatch(/labs\//)
  })

  // US-08.AC-7 (NFR-10, NFR-SEC-12)
  it('recusa um arquivo inválido, mostra o motivo e não mexe no que está salvo', async () => {
    const { user } = setup()
    const detail = await openStage(user, /^1\. PHP/)
    await user.selectOptions(within(detail).getByLabelText('Status da etapa'), 'studying')
    await closeStage(user)
    const before = localStorage.getItem(KEYS.progress)

    const file = new File([JSON.stringify({ formatVersion: 2, themes: [] })], 'progress.json', { type: 'application/json' })
    await user.upload(screen.getByLabelText('Arquivo do progresso para importar'), file)

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toMatch(/não pôde ser importado/)
    expect(alert.textContent).toMatch(/versão 2/)
    expect(localStorage.getItem(KEYS.progress)).toBe(before)
  })

  // US-04.AC-12 (NFR-10)
  it('importar o progresso exportado devolve o mesmo estado', async () => {
    const { user, download } = setup()
    let detail = await openStage(user, /^1\. PHP/)
    await user.selectOptions(within(detail).getByLabelText('Status da etapa'), 'studying')
    await closeStage(user)
    await user.click(screen.getByRole('button', { name: 'Exportar progresso' }))
    const exported = localStorage.getItem(KEYS.progress)
    const [, text] = download.mock.calls[0]!

    detail = await openStage(user, /^1\. PHP/)
    await user.selectOptions(within(detail).getByLabelText('Status da etapa'), 'todo')
    await closeStage(user)
    expect(localStorage.getItem(KEYS.progress)).not.toBe(exported)

    await user.upload(
      screen.getByLabelText('Arquivo do progresso para importar'),
      new File([text], 'progress.json', { type: 'application/json' }),
    )
    await screen.findByText(/Progresso importado/)
    expect(localStorage.getItem(KEYS.progress)).toBe(exported)
    detail = await openStage(user, /^1\. PHP/)
    expect((within(detail).getByLabelText('Status da etapa') as HTMLSelectElement).value).toBe('studying')
  })

  // US-08.AC-10
  it('avisa para exportar quando o último export tem mais de 7 dias', () => {
    localStorage.setItem(
      KEYS.meta,
      JSON.stringify({ formatVersion: 1, lastProgressExportAt: daysBefore(NOW, 9).toISOString(), lastNotebookExportAt: null }),
    )
    setup()
    expect(screen.getByText(/Último export do progresso há 9 dias/)).toBeTruthy()
  })

  it('não avisa quando o export é recente', () => {
    localStorage.setItem(
      KEYS.meta,
      JSON.stringify({ formatVersion: 1, lastProgressExportAt: daysBefore(NOW, 2).toISOString(), lastNotebookExportAt: null }),
    )
    setup()
    expect(screen.queryByText(/Último export do progresso/)).toBeNull()
  })

  // US-08.AC-13 (NFR-11)
  it('segue o modo do sistema, troca pelo botão e guarda a escolha', async () => {
    const { user } = setup({ systemPrefersDark: true })
    expect(document.documentElement.dataset.theme).toBe('dark')
    await user.click(screen.getByRole('button', { name: 'Modo claro' }))
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(KEYS.theme)).toBe('light')
    expect(screen.getByRole('button', { name: 'Modo escuro' })).toBeTruthy()
  })

  // US-08.AC-8 (NFR-09)
  it('não faz requisição de rede enquanto é usada', async () => {
    const { user, fetchSpy, xhrSpy } = setup()
    const detail = await openStage(user, /^1\. PHP/)
    await user.selectOptions(within(detail).getByLabelText('Status da etapa'), 'studying')
    await user.type(within(detail).getByLabelText('Nova anotação no caderno'), 'nota')
    await user.click(within(detail).getByRole('button', { name: 'Salvar anotação' }))
    await closeStage(user)
    await user.click(screen.getByRole('button', { name: 'Exportar progresso' }))
    expect(fetchSpy).not.toHaveBeenCalled()
    expect(xhrSpy).not.toHaveBeenCalled()
  })

  it('abre a aba Faculdade, marca matérias, salva aprendizados e dificuldades e persiste ao recarregar', async () => {
    const { user, unmount } = setup()
    await user.click(screen.getByRole('tab', { name: 'Faculdade' }))

    expect(screen.getByRole('heading', { name: 'Sistemas para Internet' })).toBeTruthy()
    expect(screen.getByText(/0 concluídas · 0 fazendo · 33 a fazer/)).toBeTruthy()

    await user.click(screen.getByRole('button', { name: /4h, 2h Desenvolvimento de Aplicações Backend\b/ }))
    const dialog = screen.getByRole('dialog', { name: /Matéria selecionada: Desenvolvimento de Aplicações Backend/ })
    await user.click(within(dialog).getByRole('button', { name: 'Fazendo' }))
    await user.type(within(dialog).getByLabelText('O que aprendi'), 'Rotas REST e PDO.')
    await user.type(within(dialog).getByLabelText('Maior dificuldade'), 'Tratamento de erros HTTP.')
    await user.click(within(dialog).getByRole('button', { name: 'Fechar' }))

    expect(screen.getByText(/0 concluídas · 1 fazendo · 32 a fazer/)).toBeTruthy()

    await user.click(screen.getByRole('button', { name: /4h, 2h Banco de Dados Relacional/ }))
    const dialog2 = screen.getByRole('dialog', { name: /Matéria selecionada: Banco de Dados Relacional/ })
    await user.click(within(dialog2).getByRole('button', { name: 'Concluída' }))
    await user.click(within(dialog2).getByRole('button', { name: 'Fechar' }))

    expect(screen.getByText(/1 concluídas · 1 fazendo · 31 a fazer/)).toBeTruthy()

    // Filtra apenas por matérias em andamento
    await user.click(within(screen.getByRole('group', { name: 'Filtrar por status' })).getByRole('button', { name: 'Fazendo' }))
    expect(screen.getByRole('button', { name: /4h, 2h Desenvolvimento de Aplicações Backend\b/ })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /4h, 2h Banco de Dados Relacional/ })).toBeNull()

    unmount()
    const again = setup()
    await again.user.click(screen.getByRole('tab', { name: 'Faculdade' }))
    expect(screen.getByText(/1 concluídas · 1 fazendo · 31 a fazer/)).toBeTruthy()
    await again.user.click(screen.getByRole('button', { name: /4h, 2h Desenvolvimento de Aplicações Backend\b/ }))
    const reopened = screen.getByRole('dialog')
    expect((within(reopened).getByLabelText('O que aprendi') as HTMLTextAreaElement).value).toBe('Rotas REST e PDO.')
    expect((within(reopened).getByLabelText('Maior dificuldade') as HTMLTextAreaElement).value).toBe('Tratamento de erros HTTP.')
  })

  it('abre a aba Rota, mostra os 10 passos do PHP com níveis e persiste passos concluídos', async () => {
    const { user, unmount } = setup()
    await user.click(screen.getByRole('tab', { name: 'Rota' }))

    expect(screen.getByRole('heading', { name: 'PHP' })).toBeTruthy()
    expect(screen.getByText('0 de 10 passos concluídos')).toBeTruthy()
    expect(screen.getByText(/1\. Sintaxe, strict_types, variáveis e saída CLI/)).toBeTruthy()

    await user.click(screen.getByRole('button', { name: 'Concluir passo 1' }))
    expect(screen.getByText('1 de 10 passos concluídos')).toBeTruthy()
    expect(screen.getByText(/2\. Condicionais \(if \/ elseif \/ match\)/)).toBeTruthy()

    unmount()
    const again = setup()
    await again.user.click(screen.getByRole('tab', { name: 'Rota' }))
    expect(screen.getByText('1 de 10 passos concluídos')).toBeTruthy()
  })
})
