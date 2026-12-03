---
status: draft
updated: 2026-12-02
---

# Dashboard

| Item | Valor |
|---|---|
| Projeto | Backend Atlas · `api` · `medium` · trilha `low` · sem fatores de risco |
| Stack | PHP + Laravel + MySQL · Node.js + Express + PostgreSQL · React + Vite + TypeScript + Tailwind CSS · Docker · AWS no pleno |
| Página principal | App local em `app/` (React + Vite + TypeScript + Tailwind): estrada, mapa, progresso, caderno e estante; estado no localStorage; export para `data/progress.json` (público) e `labs/notebook.json` (privado); o roadmap como linha em serpentina com zonas de nível, sem desenho de estrada, com modo claro e escuro ([tokens](../design/tokens.json) e [prévia](../design/preview.html)) |
| Estudo | Comando `/tutor <assunto>`; pastas `labs/<ferramenta>/` com `exercises/`, `projects/` e `exams/`, fora do git; temas comuns nas duas stacks, primeiro em Laravel |
| Requisitos | 17 FR · 12 NFR · 12 NFR-SEC · 34 BR |
| Histórias | 8 (US-01 a US-08), nenhuma bloqueada |
| Tarefas | 20 (T-01 a T-20), 2 feitas (T-02: `labs/` no `.gitignore`; T-20: tokens e prévia) |
| ADRs | 5, todos aceitos menos o ADR-0003 (`proposed`) |
| Dúvidas abertas | 1 (Q-12, não bloqueia) · 9 suposições menores |
| Fase | 0 · estrutura mínima; a página (fase 2) pode correr em paralelo |
| Próximas histórias | US-05 (tutoria), US-07 (`/tutor`) e US-08 (página principal) |

Documentos: [spec](spec.md) · [histórias](stories/) · [perguntas](questions.md) · [ADRs](adr/) · [modelo de dados](data-model.md) · [plano](plan.md) · [segurança](security.md) · [tarefas](tasks.md)
