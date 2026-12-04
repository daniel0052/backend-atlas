---
status: draft
updated: 2026-12-03
---

# Plano

O Atlas é um repositório de documentos com um único código: a página principal, um app web local que guarda o estado do estudante no navegador (BR-31, [ADR-0005](adr/0005-main-page.md)). Não há CI nem deploy (BR-08). O código de estudo acontece em dois lugares que o Atlas só aponta: `labs/` (local, ignorada pelo git) e o repositório de cada projeto real.

## Estrutura de pastas
Definida no [ADR-0002](adr/0002-repository-layout.md):

```text
backend-atlas/
├─ README.md            regras, resumo do progresso e como abrir a página
├─ AGENTS.md            regras do projeto e de tutoria
├─ CLAUDE.md GEMINI.md  apontam para o AGENTS.md
├─ app/                 página principal: React + Vite + TypeScript + Tailwind (US-08)
├─ data/                roadmap.json (conteúdo-base) e progress.json (progresso exportado)
├─ research/            relatório datado de cada pesquisa (US-01)
├─ tutors/ .mcp.json    tutores por ferramenta ou conteúdo, ativados por /tutor (US-07, ADR-0004)
├─ labs/                local, fora do git: notebook.json e <ferramenta>/ com exercises/, projects/, exams/
├─ design/              tokens (claro e escuro) e prévia da página (ADR-0005)
├─ docs/                documentos da Forja
├─ project.md
└─ .forja/ e atalhos
```

## Arquitetura
```mermaid
flowchart LR
    S([Estudante])
    AI([IA tutora])
    subgraph GH["GitHub: Backend Atlas (público)"]
        RM["README: regras e resumo"]
        AG["AGENTS.md: regras de tutoria"]
        RS["research/: relatório"]
        TU["tutors/ e comando /tutor"]
        RJ["data/roadmap.json"]
        PJ["data/progress.json"]
        APP["app/: página principal"]
    end
    DOCS[("Documentação oficial: MCP e llms.txt")]
    subgraph LOCAL["Só na máquina do estudante"]
        BR["Navegador: página + localStorage"]
        LB["labs/: exercícios, provas, caderno exportado"]
    end
    subgraph J1["GitHub: projeto real J1"]
        CODE["código, testes, OpenAPI"]
        CI["CI: lint, testes, dependências"]
    end
    CLOUD[("Nuvem, plano gratuito")]

    APP -->|"npm run dev"| BR
    RJ -->|"conteúdo-base"| BR
    S -->|"marca status, anota, lê"| BR
    BR -->|"exportar progresso"| PJ
    BR -->|"exportar caderno"| LB
    S -->|"escreve código e testes"| LB
    S -->|"escreve"| CODE
    AI -->|"lê"| AG
    AI -->|"consulta antes de responder"| TU
    TU -->|"canal da versão em uso"| DOCS
    AI -->|"lê o progresso"| PJ
    AI -->|"escreve mapa e estante"| RJ
    AI -->|"pesquisa fontes públicas e escreve"| RS
    AI -->|"resume o progresso"| RM
    AI -.->|"dicas, fontes e revisão, sem escrever código"| LB
    AI -.->|"docs da Forja, README, CI, deploy"| J1
    CI -->|"deploy"| CLOUD
```

## Fases de entrega
Sem datas (BR-18). Cada fase termina num estado verificável.

| Fase | O que entra | Histórias | Tarefas | Termina quando |
|---|---|---|---|---|
| 0. Estrutura mínima | Regras de tutoria no `AGENTS.md`, `labs/` ignorada, tutores e comando `/tutor`, seção de regras no README | US-05, US-07, US-03 (regras) | T-01, T-02 ✔, T-03, T-06, T-12 a T-15 | O roteiro de tutoria passa, um arquivo em `labs/` não aparece no `git status` e cada tutor responde com URL oficial e versão |
| 1. Pesquisa | Relatório em `research/` e ADR-0001 conferido | US-01, US-02 | T-04, T-05 | Relatório publicado em até 1 semana, e ADR-0001 com os números da pesquisa formal ao lado dos da prévia |
| 2. Página e mapa | Página principal, com o roadmap como linha em serpentina e zonas de nível (Q-33) e modo claro e escuro; `data/roadmap.json` do júnior completo; pleno e sênior só com temas e fontes; export e resumo no README | US-08, US-03, US-04 | T-16 a T-20, T-07 a T-10 | A página abre com a estrada do júnior, o progresso exporta e importa igual, e o README mostra o resumo |
| 3. Estudo e J1 | Uma etapa por vez, com o J1 crescendo a cada etapa, prova com o tutor, nota e caderno; primeiro a trilha PHP, depois a Node | US-04, US-06 | T-11 (criar o J1 na primeira etapa de cada trilha) | Todas as etapas do júnior "feitas" (sem data) |
| 4. Publicação do J1 | README com demo, documentação da API e CI verde nas duas trilhas, em hospedagem gratuita | US-06 | — | J1 publicado nas duas stacks, com os links no `data/roadmap.json` |

A fase 0, a página (T-16 a T-19) e o começo do mapa (T-07: a trilha PHP) não dependem da pesquisa e podem correr junto com a fase 1.

## Riscos técnicos
| Risco | Efeito | Mitigação |
|---|---|---|
| Amostra pequena ou enviesada nas fontes públicas (o LinkedIn fica de fora) | Stack escolhida com base fraca | O relatório mostra tamanho e limites da amostra (S-13); a US-02 compara com a prévia, e qualquer troca é decisão do estudante; nova pesquisa no pleno |
| A IA indicar fonte que não existe | Estudo em cima de referência falsa | Só referência confirmada (BR-03, S-10); o estudante abre o link antes de marcar o tema como feito |
| Um agente não ler as regras de tutoria (cada ferramenta lê instruções de um jeito) | A IA escreve o código do lab | `AGENTS.md` como fonte única; `CLAUDE.md` e `GEMINI.md` apontam para ele; roteiro manual (T-03) ao trocar de agente |
| Um arquivo de lab ou o caderno subir por engano (`git add -f` ou fora de `labs/`) | Lab ou anotação privada no GitHub (BR-05, BR-32) | `labs/` no `.gitignore`; o export do caderno vai para `labs/`; o `AGENTS.md` proíbe `git add -f` em `labs/`; conferir o `git status` antes de cada commit |
| O navegador apagar o localStorage (limpeza, outro perfil, outro computador) | Perde progresso e caderno desde o último export | Aviso de export depois de 7 dias (US-08.AC-10); export do progresso commitado; export do caderno em `labs/` |
| Esquecer de exportar o progresso | O tutor e o README ficam com o estado velho | O tutor avisa quando o export está velho (US-07.AC-16); o aviso da página |
| Mudar o formato dos dados | Um export antigo não importa | `formatVersion` em todo arquivo; migração na importação (ADR-0005) |
| A página crescer além do necessário | Tempo de estudo vira tempo de ferramenta | A BR-33 limita a primeira versão; a IA escreve a página (BR-31) |
| O design animado atrapalhar a leitura ou a acessibilidade | Página bonita, mas cansativa ou ilegível | Contraste AA conferido nos dois modos (NFR-11); animações curtas, desligadas com `prefers-reduced-motion` (NFR-12); tokens únicos em `design/tokens.json` |
| O README ou o mapa virarem apostila | Fere a BR-21 | Uma frase por "o que praticar", nota de uma linha, caderno privado |
| O plano gratuito de nuvem mudar ou acabar | J1 sem deploy | Provedor escolhido no ADR do J1, na hora; Docker Compose facilita trocar |
| Um canal de documentação mudar, sair do ar ou ser de terceiro (MCP do MDN experimental, Context7, pg-aiguide) | Tutor sem resposta ou com fonte errada | Ordem de preferência do ADR-0004; citação sempre na página oficial (BR-27); pergunta de teste por ferramenta (T-15) |
| As guidelines do Laravel Boost levarem o agente a escrever o código do lab | Fere a BR-01 | Regra de tutoria em `.ai/guidelines` de cada app Laravel (US-07.AC-11) |
| Duas trilhas alongarem o júnior | O J1 demora a ficar pronto | Uma trilha por vez (BR-30): a trilha Node refaz o J1 já com os conceitos conhecidos, então anda mais rápido; o limite de 1 a 3 semanas vale por etapa |
| O J1 não impressionar quem recruta | O portfólio passa despercebido | A spec do J1 define um diferencial que aparece na demo (US-06.AC-9), e cada etapa entrega algo visível no projeto |
| O comando `/tutor` funcionar diferente em cada agente | O tutor não carrega num agente | Arquivo neutro em `tutors/` e atalhos finos, como os do `/forja`; seção "Tutor" no `AGENTS.md` para quem não tem comando; teste por agente (T-15) |
| Muitos temas estourarem o limite | O projeto real do júnior não começa | Pela BR-07, o tema volta para "a fazer" com o que faltou; retomar antes do J1 |

## Estratégia de testes (trilha `low`)
Testes de fumaça por história. A página principal é código, então ganha também testes automatizados que rodam na máquina (`npm test`).

| História | Teste de fumaça | Como |
|---|---|---|
| US-01 | O relatório tem data, fontes com link, amostra, período, termos, limites e as contagens júnior + pleno | Leitura com os critérios da US-01 |
| US-02 | ADR-0001 com os números da pesquisa formal ao lado dos da prévia, e a data em `checked` | Leitura |
| US-03 | `data/roadmap.json` passa na validação do esquema; todo tema do júnior tem o que praticar, stack e pelo menos uma fonte; os links abrem; nenhum vídeo, curso ou artigo | Teste do esquema (Vitest) e abrir cada link |
| US-04 | Uma etapa "estudando" por vez; "feita" só com o incremento no projeto, a prova com o tutor e a nota; exportar e importar devolve o mesmo estado; o export não leva o caderno; o README mostra o resumo | Vitest nas regras e no ciclo de export; leitura do README |
| US-05 | Roteiro: um pedido para cada critério (US-05.AC-1 a AC-15) em pelo menos um agente; `git check-ignore -v labs/probe.txt` mostra a regra `labs/` | Manual |
| US-06 | No repositório do J1: testes unitários e de integração no CI, deploy por HTTPS, OpenAPI validado | CI do J1 |
| US-07 | `/tutor php` e `/tutor laravel` em pelo menos um agente: o tutor carrega, lê a versão e o `data/progress.json`, cita a URL oficial, cria um exercício em `exercises/` e uma prova em `exams/` | Manual |
| US-08 | `npm run build` e `npm test` passam; a página abre com a estrada do júnior; anotar, recarregar e a anotação continua; importar um JSON inválido é recusado sem mexer no estado; nenhuma requisição de rede para dados; o tema troca e fica salvo; contraste AA nos dois modos; com `prefers-reduced-motion`, nada se mexe | Vitest e conferência no navegador (claro, escuro e movimento reduzido) |

Nos labs, os testes (unitários e de integração com banco em container, NFR-01) rodam na máquina do estudante, e a conferência é dele (BR-06).

## Ambientes, CI e operação
- **Atlas:** sem CI nem deploy. A página roda só na máquina (`npm run dev` em `app/`); o README é lido direto no GitHub. Publicar a página no GitHub Pages fica para uma próxima versão (Q-30).
- **Labs:** só local, com Docker, em `labs/<ferramenta>/` (NFR-03, BR-28).
- **Projetos reais:** cada um define no próprio plano os ambientes (desenvolvimento local com Docker Compose; produção em nuvem com plano gratuito no júnior), migrações versionadas, CI com lint, testes, verificação de dependências e lint do OpenAPI, `.env.example` sem valores reais, `GET /health`, logs estruturados sem dados pessoais e backup do banco com teste de restauração (S-11).

## Papéis
Tamanho `medium` com `agents: auto`: papéis em sequência. Nas histórias do Atlas, incluindo a página principal, o Implementer é a IA (BR-09, BR-31). No código de labs e projetos reais, quem implementa é o estudante, e a IA atua só como revisora e tutora (BR-01).
