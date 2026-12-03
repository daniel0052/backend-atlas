---
status: draft
updated: 2026-12-02
---

# Plano

O Atlas é um repositório de documentos: não tem código, CI nem deploy (BR-08). O plano cobre a estrutura mínima, a pesquisa, o mapa e o progresso. O código acontece em dois lugares que o Atlas só aponta: `labs/` (local, ignorada pelo git) e o repositório de cada projeto real.

## Estrutura de pastas
Definida no [ADR-0002](adr/0002-repository-layout.md):

```text
backend-atlas/
├─ README.md            mapa, progresso e regras (+ as seções que a Forja pede)
├─ AGENTS.md            regras do projeto e de tutoria
├─ CLAUDE.md GEMINI.md  apontam para o AGENTS.md
├─ research/            relatório datado de cada pesquisa (US-01)
├─ tutors/ .mcp.json    tutores por ferramenta ou conteúdo, ativados por /tutor (US-07, ADR-0004)
├─ labs/<ferramenta>/   local, fora do git: exercises/, projects/, exams/ (BR-05, BR-28)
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
        RM["README: mapa, progresso, regras"]
        AG["AGENTS.md: regras de tutoria"]
        RS["research/: relatório"]
        TU["tutors/ e comando /tutor"]
    end
    DOCS[("Documentação oficial: MCP e llms.txt")]
    subgraph LOCAL["Só na máquina do estudante"]
        LB["labs/ferramenta: exercises, projects, exams"]
    end
    subgraph J1["GitHub: projeto real J1"]
        CODE["código, testes, OpenAPI"]
        CI["CI: lint, testes, dependências"]
    end
    CLOUD[("Nuvem, plano gratuito")]

    S -->|"escreve código e testes"| LB
    S -->|"marca status e escreve a nota"| RM
    S -->|"escreve"| CODE
    AI -->|"lê"| AG
    AI -->|"consulta antes de responder"| TU
    TU -->|"canal da versão em uso"| DOCS
    AI -->|"pesquisa fontes públicas e escreve"| RS
    AI -->|"escreve mapa e regras"| RM
    AI -.->|"dicas, fontes e revisão, sem escrever código"| LB
    AI -.->|"docs da Forja, README, CI, deploy"| J1
    RM -->|"link"| J1
    CI -->|"deploy"| CLOUD
```

## Fases de entrega
Sem datas (BR-18). Cada fase termina num estado verificável.

| Fase | O que entra | Histórias | Tarefas | Termina quando |
|---|---|---|---|---|
| 0. Estrutura mínima | Regras de tutoria no `AGENTS.md`, `labs/` ignorada, tutores e comando `/tutor`, seção de regras no README | US-05, US-07, US-03 (regras) | T-01, T-02, T-03, T-06, T-12 a T-15 | O roteiro de tutoria passa, um arquivo em `labs/` não aparece no `git status` e cada tutor responde com URL oficial e versão |
| 1. Pesquisa | Relatório em `research/` e ADR-0001 conferido | US-01, US-02 | T-04, T-05 | Relatório publicado em até 1 semana, e ADR-0001 com os números da pesquisa formal ao lado dos da prévia |
| 2. Mapa | Júnior completo; pleno e sênior só com temas e fontes | US-03 | T-07, T-08, T-09 | Todo tema do júnior tem o que praticar e fonte confirmada |
| 3. Estudo | Um tema por vez, com progresso e nota | US-04 | T-10 | Todos os temas do júnior estão "feito" (sem data) |
| 4. Projeto real J1 | Repositório próprio, deploy, CI | US-06 | T-11 | J1 publicado, com CI verde, e link no README |

A fase 0 e o começo do mapa (T-07: HTTP, SQL, testes e Docker) não dependem da pesquisa e podem correr junto com a fase 1.

## Riscos técnicos
| Risco | Efeito | Mitigação |
|---|---|---|
| Amostra pequena ou enviesada nas fontes públicas (o LinkedIn fica de fora) | Stack escolhida com base fraca | O relatório mostra tamanho e limites da amostra (S-13); a US-02 compara com a prévia, e qualquer troca é decisão do estudante; nova pesquisa no pleno |
| A IA indicar fonte que não existe | Estudo em cima de referência falsa | Só referência confirmada (BR-03, S-10); o estudante abre o link antes de marcar o tema como feito |
| Um agente não ler as regras de tutoria (cada ferramenta lê instruções de um jeito) | A IA escreve o código do lab | `AGENTS.md` como fonte única; `CLAUDE.md` e `GEMINI.md` apontam para ele; roteiro manual (T-03) ao trocar de agente |
| Um arquivo de lab subir por engano (`git add -f` ou pasta fora de `labs/`) | Lab no GitHub (BR-05) | `labs/` no `.gitignore`; o `AGENTS.md` proíbe `git add -f` em `labs/`; conferir o `git status` antes de cada commit |
| O README crescer até virar apostila | Fere a BR-21 e a BR-08 | Uma frase por "o que praticar", nota de uma linha, sem explicação de conteúdo |
| O plano gratuito de nuvem mudar ou acabar | J1 sem deploy | Provedor escolhido no ADR do J1, na hora; Docker Compose facilita trocar |
| Um canal de documentação mudar, sair do ar ou ser de terceiro (MCP do MDN experimental, Context7, pg-aiguide) | Tutor sem resposta ou com fonte errada | Ordem de preferência do ADR-0004; citação sempre na página oficial (BR-27); pergunta de teste por ferramenta (T-15) |
| As guidelines do Laravel Boost levarem o agente a escrever o código do lab | Fere a BR-01 | Regra de tutoria em `.ai/guidelines` de cada lab Laravel (US-07.AC-7) |
| Duas stacks dobrarem o tempo de cada tema | Temas estouram o limite de 1 a 3 semanas | Só os temas comuns vão para as duas (BR-30); o segundo exercício, em Express, é na stack que o estudante já conhece; o limite vale para o tema inteiro |
| O comando `/tutor` funcionar diferente em cada agente | O tutor não carrega num agente | Arquivo neutro em `tutors/` e atalhos finos, como os do `/forja`; teste por agente (T-15) |
| Muitos temas estourarem o limite | O projeto real do júnior não começa | Pela BR-07, o tema volta para "a fazer" com o que faltou; retomar antes do J1 |

## Estratégia de testes (trilha `low`)
O Atlas não tem código: os testes de fumaça são verificações manuais, uma por história.

| História | Teste de fumaça | Como |
|---|---|---|
| US-01 | O relatório tem data, fontes com link, amostra, período, termos, limites e as contagens júnior + pleno | Leitura com os critérios da US-01 |
| US-02 | ADR-0001 com os números da pesquisa formal ao lado dos da prévia, e a data em `checked` | Leitura |
| US-03 | Todo tema do júnior tem o que praticar e pelo menos uma fonte; os links abrem; nenhum vídeo, curso ou artigo | Abrir cada link do mapa |
| US-04 | No máximo um tema "estudando"; o status só existe na tabela de progresso | Leitura |
| US-05 | Roteiro: um pedido para cada critério (US-05.AC-1 a AC-13) em pelo menos um agente; `git check-ignore -v labs/probe.txt` mostra a regra `labs/` | Manual |
| US-06 | No repositório do J1: testes unitários e de integração no CI, deploy por HTTPS, OpenAPI validado | CI do J1 |
| US-07 | `/tutor php` e `/tutor laravel` em pelo menos um agente: o tutor carrega, lê a versão, cita a URL oficial, cria um exercício em `exercises/` e uma prova em `exams/` | Manual |

Nos labs, os testes (unitários e de integração com PostgreSQL em container, NFR-01) rodam na máquina do estudante, e a conferência é dele (BR-06).

## Ambientes, CI e operação
- **Atlas:** sem ambientes, CI ou deploy. O README é lido direto no GitHub.
- **Labs:** só local, com Docker, em `labs/<ferramenta>/` (NFR-03, BR-28).
- **Projetos reais:** cada um define no próprio plano os ambientes (desenvolvimento local com Docker Compose; produção em nuvem com plano gratuito no júnior), migrações versionadas, CI com lint, testes, verificação de dependências e lint do OpenAPI, `.env.example` sem valores reais, `GET /health`, logs estruturados sem dados pessoais e backup do banco com teste de restauração (S-11).

## Papéis
Tamanho `medium` com `agents: auto`: papéis em sequência. Nas histórias do Atlas, o Implementer é a IA (BR-09). No código de labs e projetos reais, quem implementa é o estudante, e a IA atua só como revisora e tutora (BR-01).
