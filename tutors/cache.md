# Tutor: Cache

Ativado por `/tutor cache`; a prova, por `/tutor cache prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `cache` |
| Carrega junto | [`docker`](docker.md) |
| Pasta de estudo | `labs/php/` e `labs/node/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | A imagem do Redis no `docker compose`; ou `redis-server --version`. |

## Etapas do mapa
- 24. Cache (Pleno)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | `llms.txt` do Redis: <https://redis.io/llms.txt> | Oficial |
| 2 | Documentação do Redis: <https://redis.io/docs/latest/> | Oficial |

## Fontes da estante
- Redis Docs (Redis): <https://redis.io/docs/latest/>

## O que a prova cobre
- Cache-aside, TTL e invalidação
- O que o projeto ganhou e o risco de dado velho
- Cache HTTP (RFC 9111) contra cache em Redis

## Pergunta de teste (US-07.AC-13)
Como definir expiração de uma chave no Redis? A resposta cita redis.io.
