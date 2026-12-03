---
status: draft
updated: 2026-12-01
---

# Modelo de dados

O Atlas não tem banco nem código. Este é o modelo do **conteúdo** do README e do relatório: ele define as colunas das tabelas (ADR-0002) e o que cada uma pode guardar. Os labs e os projetos reais têm os próprios modelos de dados, no código do estudante e no repositório de cada projeto.

```mermaid
erDiagram
    LEVEL ||--|{ THEME : "agrupa"
    THEME ||--|{ SOURCE : "validada por"
    THEME ||--|| PROGRESS_ENTRY : "tem"
    LEVEL ||--o| REAL_PROJECT : "fecha com"
    MARKET_REPORT ||--|{ JOB_COUNT : "resume"
    THEME }o--o{ TOOL : "usa"
    TOOL ||--|| TUTOR : "tem"

    LEVEL {
        string name "júnior, pleno, sênior"
    }
    THEME {
        string name "ex.: HTTP"
        string practice "o que praticar no lab; vazio no pleno e no sênior até o nível começar (BR-24)"
        bool has_frontend "só para os temas da BR-15"
        string order_note "motivo quando diverge do roadmap.sh (BR-20)"
        string stacks "as duas nos temas comuns; senão, a da ferramenta (BR-30)"
    }
    TOOL {
        string name "ex.: Laravel"
        string version_source "composer.json, package.json ou docker compose"
    }
    TUTOR {
        string topic "argumento do /tutor (ex.: php, laravel, http)"
        string kind "da ferramenta ou nosso"
        string channel "MCP, llms.txt ou página"
        string channel_owner "oficial ou terceiro"
        string docs_url "página oficial citada (BR-27)"
    }
    SOURCE {
        string kind "documentação oficial, RFC ou livro"
        string title
        string author "livros"
        string chapter "livros"
        string url "confirmado (BR-03)"
    }
    PROGRESS_ENTRY {
        string status "a fazer, estudando, feito"
        bool laravel_done "exercício em Laravel passou; vazio se o tema não usa Laravel"
        bool express_done "exercício em Express passou; vazio se o tema não usa Express"
        date since "quando virou estudando (S-15)"
        string note "uma linha: o que aprendi ou divergência da IA"
    }
    REAL_PROJECT {
        string code "ex.: J1"
        string repo_url
        string deploy_url
        string status
    }
    MARKET_REPORT {
        date date
        string sources "links das fontes públicas"
        int sample_size
        string period
        string search_terms
        string limits
    }
    JOB_COUNT {
        string category "linguagem, framework back, framework front, banco, nuvem, nível"
        string value "ex.: PostgreSQL"
        int count_junior_mid "júnior + pleno (BR-16)"
        int count_total
    }
```

## Dados pessoais e sensíveis
| Campo | Classificação | Regra |
|---|---|---|
| `PROGRESS_ENTRY.note` | Texto livre, público (S-02) | Nunca guarda dado pessoal de terceiros; registra só aprendizado e divergências da IA. |
| `MARKET_REPORT` / `JOB_COUNT` | Agregado, sem pessoa | Só contagens: nome e contato de recrutador nunca entram (NFR-SEC-10, S-05). |
| Demais campos | Não pessoais | — |

Nenhum campo é sensível no sentido da LGPD (art. 5º, II).

## Regras de integridade
- No máximo um `PROGRESS_ENTRY` com status "estudando" por vez (BR-19).
- `since` só é preenchido enquanto o status é "estudando".
- Num tema comum, o status só vira "feito" com `laravel_done` e `express_done` marcados (BR-30).
- Um `REAL_PROJECT` só aparece com status diferente de "a fazer" quando todos os `THEME` do nível estão "feito" (BR-12).
- Todo `THEME` do júnior tem ao menos uma `SOURCE` (FR-06).
