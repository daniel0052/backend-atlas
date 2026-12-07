---
status: draft
updated: 2026-12-06
---

# Dashboard

| Item | Valor |
|---|---|
| Projeto | Backend Atlas · `api` · `medium` · trilha `low` · sem fatores de risco |
| Stack | PHP + Laravel + MySQL · Node.js + Express + PostgreSQL · React + Vite + TypeScript + Tailwind CSS · Docker · AWS no pleno |
| Página principal | App local em `app/` (React + Vite + TypeScript + Tailwind): aba **Roadmap** (seletor `PHP` / `JS/TS`, estrada em serpentina, progresso, caderno e estante) e aba **Faculdade** (matriz Sistemas para Internet com 33 matérias, status simultâneo e registros de aprendizado/dificuldade); estado no localStorage; export para `data/progress.json`, `labs/notebook.json` e `college.json`; modo claro e escuro ([tokens](../design/tokens.json) e [prévia](../design/preview.html)) |
| Estudo | Duas trilhas, uma por vez (PHP → Laravel, depois Node → Express), construindo o mesmo J1, que cresce a cada etapa; prova por etapa com o tutor (`/tutor <assunto> prova`) e vídeo opcional; pastas `labs/<ferramenta>/` com `exercises/`, `projects/` e `exams/`, fora do git; custo zero |
| Requisitos | 17 FR · 12 NFR · 12 NFR-SEC · 35 BR |
| Histórias | 8 (US-01 a US-08), nenhuma bloqueada |
| Tarefas | 23 (T-01 a T-23), 19 feitas (incluindo T-07, T-08, T-09, T-16 a T-23; faltam T-03, T-10, T-11 e T-15) |
| ADRs | 5, todos aceitos menos o ADR-0003 (`proposed`) |
| Dúvidas abertas | 1 (Q-12, não bloqueia) · 9 suposições menores |
| Fase | 2 · página principal e mapa prontos (incluindo pleno/sênior, seletor de trilha e aba Faculdade) |
| Próximos passos | Começar a etapa 1: criar o J1 (T-11) e usar o `/tutor php` (T-15 e T-03) |
| Pesquisa | [`research/2026-12-south-region.md`](../research/2026-12-south-region.md): 97 vagas no Sul (32 júnior ou pleno); confirma PHP + Laravel, Node.js, React, PostgreSQL e MySQL, e AWS |

Documentos: [spec](spec.md) · [histórias](stories/) · [perguntas](questions.md) · [ADRs](adr/) · [modelo de dados](data-model.md) · [plano](plan.md) · [segurança](security.md) · [tarefas](tasks.md)
