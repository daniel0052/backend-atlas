---
status: draft
updated: 2026-12-03
---

# Modelo de dados

O Atlas não tem banco. Os dados da página principal vivem em quatro lugares ([ADR-0005](adr/0005-main-page.md)):

| Onde | O que guarda | Quem escreve | Público? |
|---|---|---|---|
| `data/roadmap.json` | Conteúdo-base: níveis, trilhas, etapas, fontes (livros e referências) e projetos reais | A IA (US-03) | Sim |
| localStorage (`atlas:v1:*`) | Estado do estudante: progresso, caderno, leitura, data do último export | A página, pelo uso do estudante | Não: só no navegador |
| `data/progress.json` | O progresso exportado, sem o caderno | O export da página, commitado pelo estudante | Sim |
| `labs/notebook.json` | O caderno exportado | O export da página | Não: `labs/` fica fora do git |

Os labs e os projetos reais têm os próprios modelos de dados, no código do estudante e no repositório de cada projeto.

```mermaid
erDiagram
    LEVEL ||--|{ THEME : "agrupa"
    TRACK ||--o{ THEME : "ordena"
    THEME }o--|{ SOURCE : "validada por"
    THEME }o--o{ TOOL : "usa"
    TOOL ||--|| TUTOR : "tem"
    LEVEL ||--o| REAL_PROJECT : "fecha com"
    THEME ||--o| THEME_PROGRESS : "tem"
    THEME ||--o{ NOTE : "caderno"
    SOURCE ||--o| READING : "leitura"
    MARKET_REPORT ||--|{ JOB_COUNT : "resume"

    LEVEL {
        string id "junior, mid, senior"
        string name "júnior, pleno, sênior"
    }
    THEME {
        string id "ex.: http"
        string level_id
        int order "posição na estrada"
        string name "ex.: HTTP"
        string track_id "php ou node (BR-30); vazio no pleno e no sênior até o nível começar"
        string project_step "o que entra no projeto real nesta etapa; vazio no pleno e no sênior até o nível começar (BR-24)"
        string tutor "assunto do /tutor da prova (ex.: laravel)"
        bool has_frontend "etapa de front-end de apoio (BR-15)"
        string order_note "motivo quando diverge do roadmap.sh (BR-20)"
        string[] source_ids "fontes da estante; no júnior, ao menos uma (FR-06)"
    }
    TRACK {
        string id "php ou node"
        string name "ex.: PHP"
        string path "ex.: PHP → Laravel"
        string lab_dir "ex.: labs/php"
    }
    SOURCE {
        string id "item da estante"
        string kind "book (livro) ou docs, rfc, spec (referência)"
        string title
        string author "autor ou editor"
        string chapters "capítulos ou seções"
        string url "confirmado (BR-03)"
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
    REAL_PROJECT {
        string code "ex.: J1"
        string level_id
        string name "ex.: estoque e pedidos de uma distribuidora"
        string pitch "o que impressiona quem recruta"
        string links "repositório e deploy de cada trilha"
    }
    THEME_PROGRESS {
        string theme_id
        string status "todo, studying, done"
        bool project_done "incremento funcionando no projeto, com testes"
        bool exam_done "prova com o tutor feita"
        bool video_done "vídeo explicando a etapa (opcional)"
        date since "quando virou estudando (S-15)"
        string note "uma linha: o que aprendi ou divergência da IA"
    }
    NOTE {
        string theme_id
        datetime created_at
        string text "anotação livre; privada"
    }
    READING {
        string source_id "só livros"
        string status "to_read, reading, read"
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
        int count_junior_mid "júnior + pleno"
        int count_total
    }
```

## Arquivos e versões
- `roadmap.json`: `{ formatVersion, note?, levels[], tracks[], themes[], sources[], realProjects[] }`. Cada item de `themes` é uma etapa. Links só em https.
- `progress.json`: `{ formatVersion, exportedAt, themes[] (THEME_PROGRESS), reading[] (READING, só livros) }`. Nunca leva o caderno. O status do projeto real não é guardado: vem das etapas do nível.
- `notebook.json`: `{ formatVersion, exportedAt, notes[] (NOTE) }`.
- Todo arquivo importado passa pela validação do esquema antes de entrar no localStorage (NFR-SEC-12). Uma versão diferente só é aceita com migração.

## Dados pessoais e sensíveis
| Campo | Classificação | Regra |
|---|---|---|
| `NOTE.text` (caderno) | Texto livre, **privado** | Fica no navegador e em `labs/notebook.json`; nunca vai para o repositório (BR-32, NFR-SEC-12). |
| `THEME_PROGRESS.note` | Texto livre, público (S-02) | Uma linha de aprendizado ou divergência da IA; nunca guarda dado pessoal de terceiros. |
| `MARKET_REPORT` / `JOB_COUNT` | Agregado, sem pessoa | Só contagens: nome e contato de recrutador nunca entram (NFR-SEC-10, S-05). |
| Demais campos | Não pessoais | — |

Nenhum campo é sensível no sentido da LGPD (art. 5º, II).

## Regras de integridade
- No máximo um `THEME_PROGRESS` com status "studying" por vez (BR-19).
- `since` só é preenchido enquanto o status é "studying".
- Uma etapa só vira "done" com `project_done` e `exam_done` marcados e a nota escrita (BR-06).
- O projeto real fica pronto quando todas as etapas do nível estão "done"; antes disso, está em construção (BR-12).
- Todo `THEME` do júnior tem ao menos uma `SOURCE` (FR-06).
