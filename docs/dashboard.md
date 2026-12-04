---
status: draft
updated: 2026-12-03
---

# Dashboard

| Item | Valor |
|---|---|
| Projeto | Backend Atlas · `api` · `medium` · trilha `low` · sem fatores de risco |
| Stack | PHP + Laravel + MySQL · Node.js + Express + PostgreSQL · React + Vite + TypeScript + Tailwind CSS · Docker · AWS no pleno |
| Página principal | App local em `app/` (React + Vite + TypeScript + Tailwind): estrada, mapa, progresso, caderno e estante; estado no localStorage; export para `data/progress.json` (público) e `labs/notebook.json` (privado); o roadmap como linha em serpentina com zonas de nível, sem desenho de estrada, com modo claro e escuro ([tokens](../design/tokens.json) e [prévia](../design/preview.html)) |
| Estudo | Duas trilhas, uma por vez (PHP → Laravel, depois Node → Express), construindo o mesmo J1, que cresce a cada etapa; prova por etapa com o tutor (`/tutor <assunto> prova`) e vídeo opcional; pastas `labs/<ferramenta>/` com `exercises/`, `projects/` e `exams/`, fora do git; custo zero |
| Requisitos | 17 FR · 12 NFR · 12 NFR-SEC · 35 BR |
| Histórias | 8 (US-01 a US-08), nenhuma bloqueada |
| Tarefas | 21 (T-01 a T-21), 16 feitas (T-01: protocolo de tutoria; T-02: `labs/` no `.gitignore`; T-04 e T-05: pesquisa de vagas e conferência da stack; T-08: trilha Node e prioridade pela pesquisa; T-06: regras no README; T-07: trilha PHP do mapa conferida; T-12 a T-14: canais, tutores e `/tutor`; T-16 a T-21: a página principal) |
| ADRs | 5, todos aceitos menos o ADR-0003 (`proposed`) |
| Dúvidas abertas | 1 (Q-12, não bloqueia) · 9 suposições menores |
| Fase | 0 · estrutura mínima; da fase 2, a página está pronta (US-08), com o `data/roadmap.json` de exemplo |
| Próximos passos | Começar a etapa 1: criar o J1 (T-11) e usar o `/tutor php` (T-15 e T-03) |
| Pesquisa | [`research/2026-12-south-region.md`](../research/2026-12-south-region.md): 97 vagas no Sul (32 júnior ou pleno); confirma PHP + Laravel, Node.js, React, PostgreSQL e MySQL, e AWS |

Documentos: [spec](spec.md) · [histórias](stories/) · [perguntas](questions.md) · [ADRs](adr/) · [modelo de dados](data-model.md) · [plano](plan.md) · [segurança](security.md) · [tarefas](tasks.md)
