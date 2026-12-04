# Tutor: SQL

Ativado por `/tutor sql`; a prova, por `/tutor sql prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `sql` |
| Carrega junto | nada |
| Pasta de estudo | `labs/php/` e `labs/node/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | A versão do banco da trilha: a imagem do `docker compose` (MySQL na trilha PHP, PostgreSQL na Node). |

## Etapas do mapa
- Nenhuma etapa usa este tutor como assunto principal; ele entra como dependência de outro.

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-03)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | Manual do banco em uso: tutors/mysql.md ou tutors/postgresql.md | Oficial |

O SQL é o mesmo nas duas trilhas; onde os bancos divergem, cite o manual de cada um.

## Fontes da estante
- As do banco em uso, nos tutores `mysql` e `postgresql`.

## O que a prova cobre
- Chaves primária e estrangeira, índices e restrições
- JOIN, agrupamento e subconsulta
- Transações
- Por que as tabelas do J1 ficaram como ficaram

## Pergunta de teste (US-07.AC-13)
Qual a diferença entre `WHERE` e `HAVING`? A resposta cita o manual do banco em uso, com a versão.
