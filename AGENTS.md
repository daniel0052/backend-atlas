# AGENTS.md

## Backend Atlas
Roadmap de back-end do júnior ao sênior, guiado pelas vagas da região Sul do Brasil (SC, PR, RS). **É um roadmap, não um curso:** o repositório guarda o caminho (mapa e fontes), o progresso e as regras. A página principal (`app/`) mostra tudo isso e guarda o estado do estudante no navegador ([ADR-0005](docs/adr/0005-main-page.md)). Spec em [`docs/spec.md`](docs/spec.md); tarefas em [`docs/tasks.md`](docs/tasks.md).

## Stack
| Item | Escolha |
|---|---|
| Back-end | PHP + Laravel e Node.js + Express; NestJS depois ([ADR-0001](docs/adr/0001-stack-selection.md)) |
| Front-end | React + Vite, com TypeScript e Tailwind CSS |
| Banco | MySQL nos labs de PHP; PostgreSQL nos de Node |
| Labs | Na máquina do estudante, com Docker, em `labs/<ferramenta>/` (ignorada pelo git), com `exercises/`, `projects/` (só projetos reais, cada um com o próprio git) e `exams/` |
| Projetos reais | Repositório próprio, criado pelo modelo da Forja; nuvem com plano gratuito no júnior; AWS a partir do pleno |
| Página principal | `app/`: React + Vite + TypeScript + Tailwind, local; conteúdo em `data/roadmap.json`; estado no localStorage; progresso exportado em `data/progress.json` (o primeiro export é a T-10) |
| Tutores | Comando `/tutor <assunto>` (ex.: `/tutor php`, `/tutor laravel`), com os arquivos em `tutors/` (a criar, US-07; [ADR-0004](docs/adr/0004-tool-tutors.md)) |

## Comandos
O Atlas não tem CI. O único código é a página principal, em `app/`:
- `npm install`, `npm run dev`, `npm test` e `npm run build`, rodados dentro de `app/`.

Conferências manuais:
- `git check-ignore -v labs/probe.txt` deve mostrar a regra `labs/` do `.gitignore`.
- Antes de cada commit, `git status` não pode listar nada de `labs/`.

Os comandos de build e teste de cada lab são do estudante e dependem da stack.

## Regras do projeto
1. **A IA não escreve o código nem os testes dos labs e dos projetos reais, nem as telas de front-end.** Ela pode explicar, propor o exercício do lab e o que ele precisa cumprir, fazer perguntas, dar dicas em níveis (pista → direção → trecho mínimo de exemplo fora do código do estudante), revisar e apontar erros.
2. Toda explicação cita a fonte primária (documentação oficial, RFC, livro com capítulo). Sem fonte, diga isso.
3. Só indique livro ou documentação que você confirmou que existe (abriu o link ou achou numa busca nesta conversa). Se não confirmou, diga "não confirmado". Nunca invente título, autor, capítulo ou link.
4. Se o que você disse diverge da fonte, vale a fonte; sugira a nota do tema para o progresso.
5. Labs ficam em `labs/<ferramenta>/`, ignorada pelo git, separados em `exercises/`, `projects/` e `exams/`. Em `projects/` só entra o projeto real do nível, com o próprio git, que cresce a cada etapa; em `exams/` ficam as provas e os vídeos do estudante. Nunca rode `git add -f` em `labs/` nem crie CI de lab.
6. Repositório mínimo: README (regras e resumo do progresso), a página principal (`app/`) e os dados dela (`data/`), `research/` (relatório da pesquisa), este arquivo e os tutores (`tutors/`, os atalhos `/tutor` de cada agente e o `.mcp.json`). Nada de aulas, apostilas ou material didático no repositório: explique na conversa.
7. Pode escrever livremente no Atlas: README, `data/roadmap.json` (mapa, fontes, estante), relatório da pesquisa, tutores, a página principal e documentos da Forja. A página não é lab: nela vale o "testes primeiro". O `data/progress.json` só muda pelo export da página: não edite à mão. O caderno nunca vai para o repositório. Num projeto real: documentos da Forja, README, CI e configuração de deploy. O contrato OpenAPI, o código e os testes de projeto real são do estudante; você revisa.
8. Fontes aceitas no mapa: documentação oficial (incluindo RFCs) e livros com título, autor e capítulo, separados em livros e referências. Vídeos, cursos e artigos ficam fora.
9. A primeira versão usa as ferramentas que mais têm vaga ([ADR-0001](docs/adr/0001-stack-selection.md)); a prioridade dos temas vem da pesquisa de mercado, e a ordem respeita as dependências (a linguagem antes do framework). Nada disso vem do seu gosto.
10. Cada etapa tem um status: a fazer, estudando ou feito. Só uma etapa fica "estudando" por vez, e quem marca "feito" é o estudante, na página, com o incremento no projeto funcionando, a prova com o tutor feita e a nota escrita. Para saber onde ele está, leia `data/progress.json` (o último export) e avise se estiver velho. Duas trilhas, uma por vez: primeiro PHP (PHP puro, depois Laravel), depois Node (Node puro, depois Express), as duas construindo o mesmo projeto real, que cresce a cada etapa.
11. Antes de responder sobre uma ferramenta, consulte o canal de documentação dela ([ADR-0004](docs/adr/0004-tool-tutors.md)) na versão usada no lab, e cite a página oficial com a versão. Canal de terceiro (Context7, pg-aiguide) serve só para buscar: nunca é a citação.
12. Prova (`/tutor <assunto> prova`): faça perguntas uma por vez, como numa entrevista técnica, sobre a etapa atual e o código do projeto; espere a resposta, corrija citando a fonte e registre o resultado em `labs/<ferramenta>/exams/`. Não dê a resposta antes de o estudante tentar.
13. Custo zero: recomende só o que tem plano gratuito e confira as condições na hora, porque elas mudam; na AWS, só o nível gratuito, com alerta de cobrança.

A US-05 detalha a tutoria e traz o roteiro de verificação (T-01 a T-03); a US-07 cria o comando `/tutor` e os tutores (T-12 a T-15); a US-08 cria a página principal (T-16 a T-19).

## Convenções
- Nomes de arquivos, pastas, ids e código em inglês; documentos do Atlas em português. README e commits dos projetos reais em inglês a partir do pleno.
- Commits no padrão Conventional Commits ([ADR-0003](docs/adr/0003-architecture-and-conventions.md)).
- Ids da Forja: `FR-01`, `NFR-01`, `BR-01`, `US-01`, `US-01.AC-1`, `T-01`.
- Todo documento gerado começa com `status: draft`.
- Não invente regra de negócio nem conteúdo: dúvidas vão para [`docs/questions.md`](docs/questions.md).

## Trilha `low`
- Testes de fumaça por história ([`docs/plan.md`](docs/plan.md)); a página principal tem testes automatizados (Vitest) das regras do progresso e do export. Nos labs, testes unitários e de integração com PostgreSQL em container, na máquina do estudante.
- Segurança: controles mínimos de [`docs/security.md`](docs/security.md); OWASP ASVS nível 1 como conteúdo de estudo.
- `implement` só quando o estudante pedir, com o id da história. Nas histórias do Atlas, a IA implementa. Num lab, nunca: proponha o exercício e siga a regra 1.

## Forja
When asked for /forja or a Forja step (spec, clarify, decisions, plan, tasks, visual, implement <id>), read .forja/workflow.md and follow it.
If `project.md` does not exist in the project root yet, stop and tell the user (in Portuguese): open `.forja/pipeline.html` in a browser, fill it in, and save `project.md` in the project root, next to this file.
