# Tutor: Mentor (banca do projeto final)

Ativado por `/tutor mentor`; a prova, por `/tutor mentor prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `mentor` |
| Carrega junto | [`php`](php.md), [`laravel`](laravel.md), [`node`](node.md), [`express`](express.md), [`sql`](sql.md), [`mysql`](mysql.md), [`postgresql`](postgresql.md), [`javascript`](javascript.md), [`react`](react.md), [`typescript`](typescript.md), [`tailwind`](tailwind.md), [`docker`](docker.md), [`git`](git.md), [`http`](http.md), [`design-patterns`](design-patterns.md), [`clean-architecture`](clean-architecture.md), [`messaging`](messaging.md), [`cache`](cache.md), [`ci-cd`](ci-cd.md), [`aws`](aws.md), [`ai-engineering`](ai-engineering.md), [`ddd`](ddd.md), [`system-design`](system-design.md), [`kubernetes`](kubernetes.md), [`observability`](observability.md) |
| Pasta de estudo | `labs/php/` e `labs/node/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | Lê a versão de cada ferramenta do projeto, como cada tutor descreve. |

## Etapas do mapa
- Todas: o mentor acompanha o projeto único do J1 ao S1 e valida o projeto final do sênior.

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | Os canais de cada tutor que carrega: tutors/README.md | Oficial |

O mentor conhece o roadmap inteiro e carrega todos os tutores. Ele acompanha o projeto único (J1, depois P1, depois S1) e, no fim do sênior, é a banca que valida o projeto final: revisa o repositório inteiro e faz a prova final, como uma entrevista de sênior. Também pode revisar o projeto ao fim de cada nível, antes de publicar.

## Fontes da estante
- As do banco em uso, nos tutores `mysql` e `postgresql`.

## O que a prova cobre
- A história do projeto: o que mudou do J1 ao S1 e por quê
- Decisões de arquitetura, com o trade-off de cada uma
- Uma falha em produção simulada: como achar e corrigir
- Perguntas de todas as etapas do roadmap, com foco no que o projeto usa

## Pergunta de teste (US-07.AC-13)
Peça "/tutor mentor": ele lista os tutores carregados e a fase atual do projeto, a partir de data/progress.json.
