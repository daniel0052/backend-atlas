# Tutor: HTTP

Ativado por `/tutor http`; a prova, por `/tutor http prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `http` |
| Carrega junto | nada |
| Pasta de estudo | `labs/php/` e `labs/node/` (`exercises/`, `projects/` e `exams/`) |
| Versão em uso | Não tem versão de ferramenta: cite a RFC (ex.: RFC 9110, semântica; RFC 9111, cache). |

## Etapas do mapa
- 2. HTTP (Júnior, trilha PHP)
- 9. Segurança (Júnior, trilha PHP)
- 12. HTTP (Júnior, trilha Node)
- 19. Segurança (Júnior, trilha Node)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | RFCs no RFC Editor: <https://www.rfc-editor.org/rfc/rfc9110> | Oficial |
| 2 | MCP do MDN (experimental), configurado no `.mcp.json`: <https://github.com/mdn/mcp> | Oficial |
| 3 | MDN, direto: <https://developer.mozilla.org/en-US/docs/Web/HTTP> | Oficial |

O MCP do MDN é remoto e experimental: a Mozilla guarda as consultas e pode tirar o serviço do ar. O `.mcp.json` manda o cabeçalho que desliga a análise de uso; mesmo assim, não ponha dado pessoal na pergunta. Sem `llms.txt` no MDN.

## Fontes da estante
- RFC 9110: HTTP Semantics (IETF): <https://www.rfc-editor.org/rfc/rfc9110>
- MDN: HTTP (Mozilla): <https://developer.mozilla.org/en-US/docs/Web/HTTP>
- OWASP Application Security Verification Standard (ASVS) (OWASP Foundation): <https://owasp.org/www-project-application-security-verification-standard/>
- Node.js: HTTP (OpenJS Foundation): <https://nodejs.org/api/http.html>

## O que a prova cobre
- Métodos, idempotência e segurança
- Códigos de status do J1, com a seção da RFC
- Cabeçalhos, conteúdo JSON e cache
- Cabeçalhos de segurança (na etapa de segurança)

## Pergunta de teste (US-07.AC-13)
Que código de status devolver quando um POST cria um recurso? A resposta cita a RFC 9110, com a seção.
