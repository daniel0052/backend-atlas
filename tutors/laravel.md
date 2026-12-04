# Tutor: Laravel

Ativado por `/tutor laravel`; a prova, por `/tutor laravel prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `laravel` |
| Carrega junto | [`php`](php.md) |
| Pasta de estudo | `labs/php/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | `laravel/framework` no `composer.lock` do app; ou `php artisan --version`. |

## Etapas do mapa
- 4. Laravel (Júnior, trilha PHP)
- 5. Testes (Júnior, trilha PHP)
- 6. Autenticação (Júnior, trilha PHP)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | Laravel Boost (MCP com busca na documentação da versão instalada): <https://laravel.com/ai/boost> | Oficial |
| 2 | Documentação do Laravel, pela versão: <https://laravel.com/php/docs> | Oficial |

O Boost é dependência de desenvolvimento do app Laravel (`labs/php/projects/j1/`), não do Atlas. Ao instalar, copie [`laravel-boost-guideline.md`](laravel-boost-guideline.md) para `.ai/guidelines/tutoring.md` do app e deixe a Tinker desligada (ADR-0004). Sem `llms.txt` no site.

## Fontes da estante
- Laravel: documentação (Laravel): <https://laravel.com/php/docs>
- Livro: Refactoring (2ª edição) (Martin Fowler): <https://martinfowler.com/books/refactoring.html>
- Laravel: Testing (Laravel): <https://laravel.com/php/docs/testing>
- PHPUnit Manual (Sebastian Bergmann): <https://docs.phpunit.de/>
- Laravel: Authentication (Laravel): <https://laravel.com/php/docs/authentication>
- OWASP Authentication Cheat Sheet (OWASP Foundation): <https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html>

## O que a prova cobre
- Rotas, controllers e o ciclo de uma requisição
- Eloquent, migrations e relações
- Validação e tratamento de erros
- O que o Laravel resolveu no J1 que antes estava escrito à mão

## Pergunta de teste (US-07.AC-13)
Como validar o corpo de um POST e devolver 422 com os erros, na versão do app? A resposta cita laravel.com/php/docs com a versão.
