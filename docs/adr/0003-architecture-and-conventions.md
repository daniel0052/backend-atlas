---
status: draft
id: ADR-0003
title: Arquitetura e padrões de labs e projetos reais
decision: proposed
date: 2026-12-01
stories: [US-05, US-06]
---

# ADR-0003 · Arquitetura e padrões de labs e projetos reais

## Contexto
A tabela Técnico deixa arquitetura e padrões "não definidos: o agente propõe em ADR". O Atlas não tem código (BR-08). O código existe em dois lugares, ambos escritos pelo estudante (BR-01): os labs, que são rascunho de aprendizagem em `labs/`, e os projetos reais, cada um no próprio repositório, com a própria Forja (BR-22). A stack ainda sai da pesquisa (ADR-0001).

## Decisão
**No Atlas:** não há arquitetura de código. Valem só a convenção de nomes em inglês (BR-17) e as mensagens de commit abaixo.

**Nos labs:** a arquitetura faz parte do que o tema ensina, então nenhum padrão é imposto antes do tema de arquitetura do mapa. Todo lab segue o mínimo do `project.md` e da segurança:
- nomes e código em inglês (BR-17);
- testes unitários e de integração com PostgreSQL em container (NFR-01, NFR-02);
- segredos só em variável de ambiente, com `.env.example` sem valores reais (NFR-SEC-01);
- consultas parametrizadas e validação de entrada (NFR-SEC-02).

**No projeto real J1** (proposta, nas duas trilhas, primeiro em Laravel e depois em Express, BR-30; a decisão final vai para o ADR do próprio J1, S-11):
- **Monólito em camadas:** rotas/controllers → serviços (regras de negócio) → acesso a dados. Um processo, um banco (MySQL em Laravel, PostgreSQL em Express), Docker Compose para rodar local. Em Laravel, o Eloquent pode fazer o papel do repositório; o ADR do J1 decide.
- **API REST** com as convenções da Forja: versão `/v1`, erros no formato RFC 9457 (Problem Details), paginação, datas em ISO 8601 com fuso. Contrato OpenAPI escrito pelo estudante, revisado pela IA e validado no CI do projeto (BR-22).
- **Autenticação:** o padrão fica para o ADR do J1, como pede a segurança da Forja para APIs (NFR-SEC-04).
- **Formatador e linter** oficiais da stack escolhida, rodando no CI do projeto.

**Commits (Atlas e projetos reais):** Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`). Em português no Atlas e nos projetos do júnior; em inglês nos projetos reais a partir do pleno (BR-17).

## Alternativas consideradas
- **Arquitetura hexagonal (ports and adapters) já no J1.** Rejeitada por ora: traz mais conceitos do que o projeto júnior precisa reaproveitar (BR-12). Pode entrar quando o mapa do pleno for definido (BR-24).
- **MVC do framework sem camada de serviço.** Rejeitada: mistura regra de negócio com HTTP e dificulta o teste unitário das regras, que o `project.md` exige.
- **Mensagens de commit livres.** Rejeitada: commits padronizados deixam o histórico legível para quem avalia o portfólio (P-02), e o padrão é comum em vagas.

## Consequências
- Os ADRs do J1 começam desta proposta, mas podem mudá-la com o que o estudante aprendeu no júnior.
- Nos labs, um padrão de arquitetura só é cobrado depois do tema que o ensina.
- As regras de "Web e API" da Forja (lint de OpenAPI, ambientes, health check, CI) entram no plano do J1, não no Atlas.
