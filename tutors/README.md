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
| [`javascript`](javascript.md) | `http` | MDN Web Docs (Fetch API e HTTP) |
| [`react`](react.md) | `typescript`, `tailwind` | `llms.txt` do React |
| [`typescript`](typescript.md) | — | Handbook |
| [`tailwind`](tailwind.md) | — | Documentação |
| [`docker`](docker.md) | — | `llms.txt` do Docker Docs |
| [`git`](git.md) | — | Documentação do Git |
| [`http`](http.md) | — | RFCs no RFC Editor |
| [`design-patterns`](design-patterns.md) | — | Livro Design Patterns (GoF), pelo capítulo do padrão |
| [`clean-architecture`](clean-architecture.md) | `design-patterns` | Livro Clean Architecture, pelo capítulo |
| [`messaging`](messaging.md) | `docker` | Tutoriais e documentação do RabbitMQ |
| [`cache`](cache.md) | `docker` | `llms.txt` do Redis |
| [`ci-cd`](ci-cd.md) | `git`, `docker` | `llms.txt` do GitHub Docs |
| [`aws`](aws.md) | `docker` | `llms.txt` da documentação da AWS |
| [`ai-engineering`](ai-engineering.md) | `http`, `ci-cd` | OWASP Top 10 for LLM Applications |
| [`ddd`](ddd.md) | `clean-architecture` | Livro Domain-Driven Design, pelo capítulo |
| [`system-design`](system-design.md) | `cache`, `messaging` | Livro Designing Data-Intensive Applications, pelo capítulo |
| [`kubernetes`](kubernetes.md) | `docker` | Documentação do Kubernetes |
| [`observability`](observability.md) | `docker` | `llms.txt` do OpenTelemetry |
| [`mentor`](mentor.md) | `php`, `laravel`, `node`, `express`, `sql`, `mysql`, `postgresql`, `javascript`, `react`, `typescript`, `tailwind`, `docker`, `git`, `http`, `design-patterns`, `clean-architecture`, `messaging`, `cache`, `ci-cd`, `aws`, `ai-engineering`, `ddd`, `system-design`, `kubernetes`, `observability` | Os canais de cada tutor que carrega |

Canais conferidos em 2026-12-03 (T-12). Eles mudam rápido: confira de novo ao trocar de versão, com a pergunta de teste de cada tutor.

Também aqui: [`laravel-boost-guideline.md`](laravel-boost-guideline.md), a guideline de tutoria que vai para `.ai/guidelines/` de cada app Laravel.
