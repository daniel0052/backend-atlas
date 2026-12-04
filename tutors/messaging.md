# Tutor: Mensageria

Ativado por `/tutor messaging`; a prova, por `/tutor messaging prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `messaging` |
| Carrega junto | [`docker`](docker.md) |
| Pasta de estudo | `labs/php/` e `labs/node/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | A imagem do RabbitMQ no `docker compose`. |

## Etapas do mapa
- 23. Mensageria (Pleno)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | Tutoriais e documentação do RabbitMQ: <https://www.rabbitmq.com/tutorials> | Oficial |

Sem `llms.txt` (conferido em 2026-12-03).

## Fontes da estante
- RabbitMQ Tutorials (RabbitMQ): <https://www.rabbitmq.com/tutorials>

## O que a prova cobre
- Fila, exchange e confirmação de mensagem
- O que acontece quando o consumidor cai
- Qual parte do projeto ficou assíncrona e por quê

## Pergunta de teste (US-07.AC-13)
O que é ack de mensagem no RabbitMQ? A resposta cita rabbitmq.com.
