# Tutores

Um arquivo por ferramenta ou conteúdo, ativado pelo comando `/tutor <assunto> [assunto...] [prova]` ([ADR-0004](../docs/adr/0004-tool-tutors.md)). O protocolo de tutoria fica num lugar só, no [`AGENTS.md`](../AGENTS.md): a escada de dicas, as fontes, a revisão e a prova. Cada tutor diz o que é dele: as etapas do mapa, a versão em uso, o canal da documentação, as fontes e o que a prova cobre.

| Assunto | Carrega junto | Canal principal |
|---|---|---|
| [`php`](php.md) | — | Manual do PHP, direto na página de cada assunto |
| [`laravel`](laravel.md) | `php` | Laravel Boost (MCP com busca na documentação da versão instalada) |
| [`node`](node.md) | `typescript` | `llms.txt` do Node.js |
| [`express`](express.md) | `node` | `llms.txt` do Express (v4 e v5) |
| [`sql`](sql.md) | — | Manual do banco em uso |
| [`mysql`](mysql.md) | `sql` | Manual de referência, pela versão |
| [`postgresql`](postgresql.md) | `sql` | Documentação, pela versão |
| [`react`](react.md) | `typescript`, `tailwind` | `llms.txt` do React |
| [`typescript`](typescript.md) | — | Handbook |
| [`tailwind`](tailwind.md) | — | Documentação |
| [`docker`](docker.md) | — | `llms.txt` do Docker Docs |
| [`git`](git.md) | — | Documentação do Git |
| [`http`](http.md) | — | RFCs no RFC Editor |

Canais conferidos em 2026-12-03 (T-12). Eles mudam rápido: confira de novo ao trocar de versão, com a pergunta de teste de cada tutor.

Também aqui: [`laravel-boost-guideline.md`](laravel-boost-guideline.md), a guideline de tutoria que vai para `.ai/guidelines/` de cada app Laravel.
