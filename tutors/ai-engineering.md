# Tutor: Spec-Driven Development e Engenharia de IA

Ativado por `/tutor ai-engineering`; a prova, por `/tutor ai-engineering prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `ai-engineering` |
| Carrega junto | [`http`](http.md), [`ci-cd`](ci-cd.md) |
| Pasta de estudo | `labs/php/` e `labs/node/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | Versão do SDK ou API de LLM declarada no projeto e versão atual do OWASP Top 10 for LLM Applications. |

## Etapas do mapa
- 9. Spec-Driven Dev e IA (Pleno)
- 4. Sistemas com IA (Sênior)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-06)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | OWASP Top 10 for LLM Applications: <https://genai.owasp.org/llm-top-10/> | Oficial (OWASP) |
| 2 | Documentação oficial da Forja do repositório (spec, ADRs, tarefas) | Projeto |

No Júnior a IA não escreve código para construir base sólida. A partir do Pleno, o foco passa a ser **Spec-Driven Development (SDD)** — especificar contratos, critérios de aceite e testes antes de delegar código a agentes —, revisão rigorosa de PRs gerados por IA e integração segura de LLMs em produção.

## Fontes da estante
- OWASP Top 10 for LLM Applications (OWASP Foundation): <https://genai.owasp.org/llm-top-10/>
- Designing Data-Intensive Applications (Martin Kleppmann e Chris Riccomini): <https://www.oreilly.com/library/view/designing-data-intensive/9781098119058/>

## O que a prova cobre
- Como estruturar uma spec verificável (contratos, invariantes e testes) antes de usar um agente de código
- Auditoria de código gerado por IA: race conditions, falhas de autenticação/autorização e alucinação de APIs
- Riscos do OWASP Top 10 for LLM Applications (Prompt Injection, Excessive Agency, vazamento de dados)
- Em sistemas com IA (Sênior): RAG, avaliação automatizada (evals), controle de custo/tokens e latência

## Pergunta de teste (US-07.AC-13)
O que é *Excessive Agency* em aplicações com LLM e como mitigá-lo no back-end? A resposta cita o OWASP Top 10 for LLM Applications.
