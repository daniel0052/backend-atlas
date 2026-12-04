# Tutor: Docker

Ativado por `/tutor docker`; a prova, por `/tutor docker prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `docker` |
| Carrega junto | nada |
| Pasta de estudo | `labs/php/` e `labs/node/` (`exercises/`, `projects/` e `exams/`) |
| Versão em uso | `docker --version` e `docker compose version`, rodados pelo estudante. |

## Etapas do mapa
- 8. Docker (Júnior, trilha PHP)
- 10. Deploy (Júnior, trilha PHP)
- 18. Docker (Júnior, trilha Node)
- 20. Deploy (Júnior, trilha Node)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | `llms.txt` do Docker Docs: <https://docs.docker.com/llms.txt> | Oficial |
| 2 | Documentação (as páginas também existem em `.md`): <https://docs.docker.com/> | Oficial |

O deploy gratuito também passa por este tutor: a IA recomenda um plano gratuito e confere as condições na hora (BR-35).

## Fontes da estante
- Docker Docs: Get started (Docker): <https://docs.docker.com/get-started/>
- GitHub Actions documentation (GitHub): <https://docs.github.com/en/actions>

## O que a prova cobre
- Imagem, container e volume
- O `compose.yaml` do J1: serviços, rede e variáveis de ambiente
- Como o banco dos testes sobe num container

## Pergunta de teste (US-07.AC-13)
Qual a diferença entre volume e bind mount? A resposta cita docs.docker.com.
