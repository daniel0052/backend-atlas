---
status: draft
id: spec
project: Backend Atlas
type: api
size: medium
track: low
source: project.md (revisão de 2026-12-02)
updated: 2026-12-03
---

# Backend Atlas: especificação

> Gerado pela Forja (etapa `spec`, papel Analyst) a partir de `project.md`. Nenhuma regra de negócio foi inventada: onde houve suposição, o id da pergunta ou da suposição aparece ao lado, com o detalhe em [`questions.md`](questions.md).

## 1. Visão
Roadmap de back-end do júnior ao sênior, com foco inicial no mercado da região Sul do Brasil (SC, PR, RS) e depois no internacional. **É um roadmap, não um curso:** o repositório mostra o caminho (o que estudar, em que ordem, em quais fontes) e o progresso do estudante; não produz aulas, apostilas nem material didático. O roadmap.sh/backend é referência, não verdade absoluta: a ordem e a stack seguem o que as vagas da região pedem.

O estudante aprende praticando em **labs**: exercícios pequenos, um por tema (ex.: uma API de tarefas para aprender HTTP), escritos à mão no computador dele. **Os labs não vão para o repositório**: são rascunho de aprendizagem. No GitHub ficam o roadmap com o progresso e, ao fim de cada nível, um projeto real em repositório próprio. A IA é **tutora**: explica, faz perguntas, revisa e aponta a fonte oficial, mas não escreve o código dos labs nem dos projetos reais.

A primeira versão foca nas ferramentas que mais têm vaga na região: PHP com Laravel e MySQL, Node.js com Express e PostgreSQL, e React no front-end. Um comando ativa a LLM como **tutora** de uma ferramenta ou conteúdo (ex.: `/tutor php`, `/tutor laravel`), com a documentação oficial da versão em uso: o tutor da própria ferramenta, quando existe, ou um criado no Atlas. Cada ferramenta tem uma pasta de estudo local, fora do git, com exercícios, projetos e provas.

A **página principal** é um app web local (React + Vite + TypeScript + Tailwind CSS) com a estrada do roadmap (onde o estudante está), o mapa, o progresso, o caderno de anotações e a estante de livros. O estado fica no localStorage do navegador. Exportar publica o progresso no repositório, onde o tutor e o README leem, e guarda o caderno só com o estudante.

## 2. Problema
- Estudar com IA sem saber se ela ensina certo.
- Perder meses em projetos grandes sem terminar.

## 3. Objetivo e métricas
**Objetivo:** avançar no roadmap sem calendário fixo (estudo quando dá), sempre com um tema por vez, fontes oficiais conferidas e um projeto real publicado e funcionando ao fim de cada nível.

| Id | Métrica | Meta | Como medir |
|---|---|---|---|
| M-01 | Temas "estudando" ao mesmo tempo | No máximo 1 | Progresso na página (US-04, US-08) |
| M-02 | Temas feitos com fonte oficial conferida | 100% | Mapa e progresso na página (US-03, US-04) |
| M-03 | Labs dentro do limite de 1 a 3 semanas | Todos; os que estouram têm o que faltou anotado | Data de início no progresso ([S-15](questions.md)) |
| M-04 | Projeto real publicado e funcionando por nível concluído | 1 por nível | Link de deploy e CI verde no repositório do projeto (US-06) |

Não há meta por data (BR-18).

## 4. Personas
O `project.md` não tem seção de Perfis; as personas saem do Resumo e do Objetivo.

| Id | Persona | Quem é | O que precisa |
|---|---|---|---|
| P-01 | Estudante (autor) | Desenvolvedor que já usa Node/NestJS, estuda sem horário fixo e quer entrar e crescer em back-end no Sul do Brasil. Escreve todo o código e os testes dos labs e dos projetos reais. | Saber o que estudar, em que ordem e em que fonte; conferir se a IA ensinou certo; terminar o que começa. |
| P-02 | Recrutador ou avaliador técnico | Quem visita o GitHub do estudante. Só lê. | Ver o caminho percorrido no README do Atlas e, nos projetos reais, que o sistema funciona e tem testes. |

## 5. Atores do sistema
| Id | Ator | O que faz | Como se autentica |
|---|---|---|---|
| A-01 | IA tutora (qualquer agente: Claude Code, Codex, Gemini CLI, Copilot, Cursor ou outro) | Faz a pesquisa de mercado (US-01), mantém README e relatório (BR-09) e segue as regras de tutoria do `AGENTS.md` nos labs e projetos reais (US-05). | Não se autentica: age na sessão do estudante, com as permissões dele. As regras valem por instrução no repositório. |
| A-02 | Canais de documentação (servidores MCP e índices llms.txt, como Laravel Boost, MDN, AWS Documentation e Context7) | Entregam ao agente o texto da documentação da versão em uso (US-07). | Os públicos não pedem autenticação; o Laravel Boost roda local, dentro de cada lab Laravel. |

O único código do Atlas é a página principal, publicada no GitHub Pages por um workflow que roda os testes antes (R-55); ela não fala com nenhum servidor (BR-31). Cada projeto real tem o próprio CI, no repositório dele.

## 6. Matriz de autoria (permissões)
Faz o papel da matriz de Permissões da Forja: cada ✔ é uma regra verificável; o que não tem ✔ é proibido para aquele ator.

| Artefato | Estudante | IA | Base |
|---|:---:|:---:|---|
| Código e testes dos labs (fora do repositório) | ✔ | | BR-01, BR-05 |
| Telas do front-end de apoio | ✔ | | BR-14 |
| Código e testes dos projetos reais | ✔ | | BR-01 |
| Nota do tema no progresso | ✔ | | BR-06 |
| Marcar um tema como feito | ✔ | | BR-06 |
| Enunciado de exercício e de prova, e o que cada um precisa cumprir | ✔ (aprova) | ✔ (propõe) | BR-01, BR-29 |
| Respostas das provas | ✔ | | BR-29 |
| Correção das provas, citando a fonte | | ✔ | BR-29 |
| README (regras e resumo do progresso) | ✔ | ✔ | BR-09 |
| Conteúdo-base da página (`data/roadmap.json`: mapa, temas, fontes, estante) | ✔ | ✔ | BR-09, BR-32 |
| Página principal (`app/`), primeira versão | ✔ | ✔ | BR-31 |
| Progresso exportado (`data/progress.json`) | ✔ | | BR-06, BR-32 |
| Caderno de anotações (no navegador e no export privado) | ✔ | | BR-32 |
| Relatório da pesquisa de mercado | ✔ | ✔ | BR-09, BR-10 |
| Regras de tutoria no `AGENTS.md` | ✔ | ✔ | BR-08, BR-09 |
| Tutores (arquivos em `tutors/`, atalho `/tutor` de cada agente, configuração de canais) | ✔ | ✔ | BR-08, BR-26 |
| Documentos da Forja de um projeto real (spec, ADRs, plano, tarefas) | ✔ | ✔ | BR-22 |
| README, CI e configuração de deploy de um projeto real | ✔ | ✔ | BR-22 |
| Contrato OpenAPI de um projeto real | ✔ | | BR-22 (a IA revisa) |
| Aulas, apostilas e material didático | | | BR-21 (fora do repositório) |

Sobre os artefatos sem ✔ na coluna dela, a IA pode explicar na conversa, fazer perguntas, dar dicas em níveis (pista → direção → trecho mínimo de exemplo fora do código do estudante) e revisar apontando erros, sem reescrever o arquivo do estudante (BR-01).

## 7. Requisitos funcionais
| Id | Requisito | Histórias |
|---|---|---|
| FR-01 | Pesquisa de mercado feita pela IA em fontes públicas: vagas de back-end e full stack da região Sul, contadas por linguagem, framework de back-end, framework de front-end, banco, nuvem e nível. Confirma as ferramentas da primeira versão e ordena os temas. | US-01 |
| FR-02 | Relatório curto da pesquisa no repositório, com as fontes e a data. | US-01 |
| FR-03 | Stack da primeira versão: as ferramentas que mais têm vaga, registradas no ADR-0001; a pesquisa formal confirma ou corrige. | US-02 |
| FR-04 | Mapa do roadmap na página principal, a partir de `data/roadmap.json`: níveis júnior, pleno e sênior; em duas trilhas (PHP e Node); cada etapa com o que entra no projeto real, o assunto do tutor e as fontes que a validam. | US-03, US-08 |
| FR-05 | Prioridade dos temas definida pela pesquisa, com o roadmap.sh/backend como referência; a ordem respeita as dependências (a linguagem antes do framework, BR-30). | US-03 |
| FR-06 | Fontes por tema: só documentação oficial (incluindo RFCs) e livros (título, autor e capítulo). Vídeos, cursos e artigos ficam fora do repositório. | US-03, US-05 |
| FR-07 | Regras do roadmap resumidas no README. | US-03 |
| FR-08 | Progresso na página: status de cada etapa (a fazer, estudando, feito), a prova da etapa (incremento no projeto, prova com o tutor, vídeo opcional) e uma linha de nota; publicado no repositório pelo export (`data/progress.json`) e resumido no README. | US-04, US-08 |
| FR-09 | Regras de tutoria no `AGENTS.md`, lidas por qualquer agente de IA. | US-05 |
| FR-10 | Projetos reais: um por nível, que cresce a cada etapa, em repositório próprio criado pelo modelo da Forja, com deploy, README com demo, documentação da API e testes no CI; o Atlas aponta para ele. | US-04, US-06 |
| FR-11 | Front-end de apoio: uma etapa de cada trilha é uma interface simples que consome a API do projeto, marcada no mapa. | US-03, US-05 |
| FR-12 | Tutor por ferramenta ou conteúdo, ativado pelo comando `/tutor <assunto>` (ex.: `/tutor php`, `/tutor laravel`): usa o tutor da ferramenta, quando existe; senão, um criado no Atlas, com as fontes oficiais, o canal de documentação e a leitura da versão em uso. | US-07 |
| FR-13 | Pasta de estudo por ferramenta em `labs/<ferramenta>/`, ignorada pelo git, com as subpastas `exercises/`, `projects/` e `exams/`. | US-05, US-07 |
| FR-14 | Provas: em cada etapa, o estudante liga o tutor (`/tutor <assunto> prova`), e ele faz perguntas, como numa entrevista técnica; o estudante responde e o tutor corrige citando a fonte. Vídeo explicando a etapa é opcional. | US-04, US-07, US-08 |
| FR-15 | Página principal local com a estrada do roadmap (onde estou), o mapa, o progresso, o caderno de anotações por tema e a estante. | US-08 |
| FR-16 | Estante, em duas partes: livros (autor, capítulos, temas e status de leitura: a ler, lendo, lido) e referências (documentação oficial e RFCs, com link e temas). | US-03, US-08 |
| FR-17 | Exportar e importar: o progresso (público, `data/progress.json`) e o caderno (privado), em JSON reimportável. | US-04, US-08 |

## 8. Requisitos não funcionais
| Id | Requisito | Origem |
|---|---|---|
| NFR-01 | Testes unitários e de integração com banco real em container, nos labs (na máquina do estudante) e nos projetos reais (no CI de cada um). | `project.md` › Técnico (Testes) |
| NFR-02 | MySQL nos labs e projetos reais em PHP; PostgreSQL nos de Node. | Técnico (Banco) |
| NFR-03 | Labs locais com Docker; projetos reais publicados, com nuvem em plano gratuito no júnior. | Técnico (Hospedagem) |
| NFR-04 | Documentos do Atlas em português; nomes e código em inglês sempre; README e commits dos projetos reais em inglês a partir do pleno (BR-17). | `project.md` › Perguntas |
| NFR-05 | O status de cada tema fica num lugar só: o localStorage da página. O repositório só recebe o que o export publica em `data/progress.json`. | FR-08 |
| NFR-06 | Legibilidade: o README do Atlas mostra caminho e progresso a quem não conhece o projeto; o README de cada projeto real diz o que ele prova, como rodar, como testar, e tem demo. | Objetivo |
| NFR-07 | Front-end (dos labs e da página principal) em React com Vite e TypeScript (nenhum código-fonte em JavaScript puro), com estilos em Tailwind CSS. | BR-14, BR-16 |
| NFR-08 | Repositório mínimo: README (regras e resumo do progresso), página principal (`app/`) e dados dela (`data/`), relatório da pesquisa, `AGENTS.md` e tutores (`tutors/`, um atalho `/tutor` por agente, como os do `/forja`, e os canais MCP em `.mcp.json`), além dos arquivos do modelo da Forja ([S-16](questions.md)). Os labs ficam em `labs/<ferramenta>/`, ignorada pelo git; nada de lab nem de CI no GitHub. | BR-05, BR-08, BR-28, BR-31 |
| NFR-09 | A página funciona sem servidor e sem rede: o estado fica no localStorage, e nada sai da máquina sem o export. | BR-31, BR-32 |
| NFR-10 | O export é JSON legível, com versão de formato, e importar o que foi exportado devolve o mesmo estado. | FR-17 |
| NFR-11 | A página tem modo claro e escuro com contraste WCAG AA (4,5:1 para texto) nos dois. O modo segue o sistema e pode ser trocado na página, com a escolha salva. | BR-34 |
| NFR-12 | As animações são curtas, nunca atrasam uma ação e ficam desligadas quando o sistema pede menos movimento (`prefers-reduced-motion`). | BR-34 |

### Segurança (trilha `low`, tipo `api`, sem fatores de risco)
No Atlas, o único código é a página principal: nele valem NFR-SEC-01, NFR-SEC-07 (o React já escapa a saída), NFR-SEC-10 e NFR-SEC-12. Os demais são conteúdo de estudo nos labs (a IA confere na revisão e os inclui no que o lab precisa cumprir) e requisitos dos projetos reais, que entram na spec de cada um. As referências estão citadas pelo nome da categoria; a versão vigente de cada lista é conferida na etapa `plan`.

| Id | Requisito | Referência |
|---|---|---|
| NFR-SEC-01 | Segredos só em variáveis de ambiente; `.env` no `.gitignore`; `.env.example` sem valores reais; nada de segredo em código, log ou commit. | Controle mínimo da Forja; OWASP Top 10 (Security Misconfiguration) |
| NFR-SEC-02 | Validação de entrada no servidor e consultas parametrizadas (nada de SQL concatenado). | OWASP Top 10 (Injection) |
| NFR-SEC-03 | Respostas de erro sem stack trace nem detalhe interno. | OWASP API Security Top 10 2023, API8 (Security Misconfiguration) |
| NFR-SEC-04 | Autenticação pelo padrão definido em ADR de cada projeto real. | OWASP API Security Top 10 2023, API2 (Broken Authentication) |
| NFR-SEC-05 | Senhas com hash forte (Argon2id ou bcrypt), nunca reversível. | OWASP Password Storage Cheat Sheet |
| NFR-SEC-06 | CORS restrito às origens conhecidas (o front-end de apoio). | OWASP API Security Top 10 2023, API8 |
| NFR-SEC-07 | Front-end: saída escapada (contra XSS) e cabeçalhos de segurança (CSP, HSTS, X-Content-Type-Options) quando publicado. | OWASP Top 10 (Injection, Security Misconfiguration) |
| NFR-SEC-08 | Dependências com versão fixada e verificação de vulnerabilidades no CI dos projetos reais. | OWASP Top 10 (componentes vulneráveis e cadeia de suprimentos) |
| NFR-SEC-09 | HTTPS em todo projeto real publicado. | Controle mínimo da Forja |
| NFR-SEC-10 | Nenhum dado pessoal real no relatório, nos labs e nos projetos reais; dados de exemplo fictícios; nome e contato de recrutador não entram no relatório. | BR-13; LGPD art. 6º, III (necessidade) |
| NFR-SEC-11 | Segurança aparece no mapa como tema de estudo, com o OWASP ASVS nível 1 entre as fontes. | `project.md` › Técnico (Segurança) |
| NFR-SEC-12 | O caderno nunca vai para o repositório: o export público (`data/progress.json`) não o inclui. A página não chama nenhum servidor, e o JSON importado é validado antes de entrar no localStorage. | LGPD art. 6º, III (necessidade); OWASP Top 10 (Injection) |

## 9. Regras de negócio
| Id | Regra |
|---|---|
| BR-01 | **A IA não escreve o código nem os testes dos labs e dos projetos reais.** Ela pode explicar conceitos, propor o exercício do lab e o que ele precisa cumprir, fazer perguntas que levem à solução, dar dicas em níveis (primeiro uma pista, depois a direção, só por último um trecho mínimo de exemplo fora do código do estudante), revisar o código e apontar erros. |
| BR-02 | Toda explicação da IA cita a fonte primária (documentação oficial, RFC, livro com capítulo). Se a IA não tiver fonte, diz isso. |
| BR-03 | Indicação de livro ou documentação pela IA só com link ou referência que ela confirmou que existe; se não confirmou, diz isso. Nada de título inventado. |
| BR-04 | Quando o que a IA disse diverge da fonte, vale a fonte, e a divergência vira a nota do tema no progresso. |
| BR-05 | Labs ficam só no computador do estudante, numa pasta fora do repositório (ou ignorada pelo git). Nada de lab no GitHub, nada de CI de lab. Escolha (Q-14): pasta `labs/` na raiz do Atlas, listada no `.gitignore`, para que o agente aberto ali leia o `AGENTS.md` da raiz. A organização interna está na BR-28. |
| BR-06 | Uma etapa é marcada como feita quando o incremento dela funciona no projeto real, com testes passando na máquina do estudante, a prova com o tutor está feita e a nota está escrita. O vídeo explicando a etapa é opcional. Conferência do estudante, sem checagem automática (R-43). |
| BR-07 | Cada etapa tem um limite de 1 a 3 semanas de estudo. Estourou: para, anota o que faltou e segue para a próxima etapa. A etapa volta para "a fazer", com o que faltou na nota, e precisa virar "feita" antes de o projeto real do nível ser publicado como pronto (Q-05). |
| BR-08 | O repositório é mínimo: README com regras e resumo do progresso; a página principal (`app/`) e os dados dela (`data/`); relatório da pesquisa; regras de tutoria no `AGENTS.md`; os tutores (`tutors/`, o atalho `/tutor` de cada agente e o `.mcp.json`). Nada além disso. |
| BR-09 | A IA pode escrever livremente o que não é lab nem projeto real: README, mapa, o relatório da pesquisa, os tutores, a página principal e o conteúdo-base dela. |
| BR-10 | A pesquisa de mercado é feita pela IA em fontes públicas (sites de vagas que permitem consulta, relatórios e pesquisas salariais publicadas), sem raspar sites que proíbem coleta automatizada, como o LinkedIn. Prazo de 1 semana. |
| BR-11 | A prioridade dos temas sai da pesquisa de mercado; as ferramentas da primeira versão são as que mais têm vaga (BR-25). Nenhuma das duas coisas sai do gosto da IA. A ordem respeita as dependências: a linguagem vem antes do framework (BR-30, R-42). |
| BR-12 | O projeto real do nível nasce na primeira etapa e cresce a cada uma: cada etapa entrega um incremento nele, e esse incremento é a prova prática da etapa. Escopo de MVP definido na spec dele. Ele só é publicado como pronto com todas as etapas do nível feitas (R-45). O projeto é um só: o P1 continua o J1 e o S1 continua o P1, no mesmo repositório, e o tutor mentor valida o projeto final (R-52). |
| BR-13 | Projeto real nunca usa dados pessoais reais nem marca de empresa real; dados de exemplo são fictícios. |
| BR-14 | Front-end sempre em TypeScript (nunca JavaScript puro) e Tailwind CSS. A regra de tutoria vale igual: o estudante escreve as telas. |
| BR-15 | Front-end entra só quando ensina algo de back-end: consumir a API, login e sessão, upload, paginação, tempo real. Nada de tema só de visual. |
| BR-16 | Stack da primeira versão: PHP com Laravel e MySQL; Node.js com Express e PostgreSQL; front-end com React, Vite, TypeScript e Tailwind CSS; nuvem AWS a partir do pleno. NestJS fica para depois ([ADR-0001](adr/0001-stack-selection.md)). |
| BR-17 | Nomes e código em inglês sempre; README e commits dos projetos reais em inglês a partir do nível pleno. |
| BR-18 | Sem calendário fixo: nenhuma meta por data; só o limite de 1 a 3 semanas por lab. |
| BR-19 | Um tema por vez. |
| BR-20 | O roadmap.sh/backend é referência, não verdade absoluta. |
| BR-21 | É um roadmap, não um curso: o repositório não produz aulas, apostilas nem material didático. |
| BR-22 | Num projeto real, a IA escreve os documentos da Forja, o README, o CI e a configuração de deploy. O contrato OpenAPI é do estudante (desenhar a API faz parte do aprendizado) e a IA revisa. Código e testes continuam do estudante (Q-08). |
| BR-23 | O projeto real do júnior é o J1: estoque e pedidos de uma distribuidora, feito para impressionar quem recruta. Os do pleno e do sênior são escolhidos ao chegar em cada nível, com a pesquisa atualizada (Q-06). |
| BR-24 | No mapa, pleno e sênior têm só temas e fontes; o que praticar em cada tema é definido ao começar o nível (Q-11). |
| BR-25 | A primeira versão foca nas ferramentas que mais têm vaga na região (R-17). |
| BR-26 | Cada ferramenta ou conteúdo tem um tutor, ativado por comando (`/tutor <assunto>`, ex.: `/tutor php`, `/tutor laravel`). Se a ferramenta tem tutor próprio, usamos; senão, criamos um que force a LLM a ser precisa e a ensinar o conteúdo corretamente (Q-18, Q-19). |
| BR-27 | O canal de documentação (MCP ou llms.txt, oficial ou de terceiro) só busca o texto: a citação é sempre a página oficial, com a versão. |
| BR-28 | Cada ferramenta tem uma pasta de estudo em `labs/<ferramenta>/`, fora do git, separada por tipo: `exercises/`, `projects/` e `exams/` (nomes em inglês, BR-17). Em `projects/` só entram projetos reais, cada um com o próprio repositório git (Q-16). |
| BR-29 | Cada etapa tem prova com o tutor: o estudante liga a IA (`/tutor <assunto> prova`), e ela faz perguntas uma por vez, como numa entrevista técnica, sobre a etapa e o código do projeto; o estudante responde, e a IA corrige citando a fonte. São de 6 a 8 perguntas; o estudante passa quando acerta pelo menos 3 de cada 4 sem ajuda e explica o próprio código (R-49). O resultado fica em `labs/<ferramenta>/exams/`, assim como o vídeo opcional em que o estudante explica a etapa (R-43). |
| BR-30 | Duas trilhas, uma por vez: primeiro PHP (PHP puro, depois Laravel, com MySQL), depois Node (Node puro, depois Express, com PostgreSQL). Em cada trilha, a linguagem vem antes do framework, e o framework entra refazendo o que foi feito na linguagem pura. As duas trilhas constroem o mesmo projeto real, e o J1 fica publicado nas duas stacks (R-44, que substitui a Q-21). |
| BR-31 | A página principal é um app web local em React + Vite + TypeScript + Tailwind CSS, que roda na máquina do estudante (`npm run dev`) e também no GitHub Pages (R-55). É ferramenta de estudo, não lab: a IA escreve a primeira versão, e o estudante pode reescrevê-la depois como exercício de React (Q-22, Q-27, Q-28, Q-30). |
| BR-32 | Dados da página: o conteúdo-base (mapa, temas, fontes, estante) fica em `data/roadmap.json`, mantido pela IA; o estado do estudante (status, notas, caderno, leitura) fica no localStorage. Exportar gera o progresso (`data/progress.json`, público, lido pelo tutor e pelo README) e o caderno (privado, guardado em `labs/`, fora do git) (Q-29). |
| BR-33 | A página mostra o roadmap como uma linha única em serpentina, da esquerda para a direita e descendo alternado (a estrada é só o conceito, sem desenho), com um ponto por etapa, cor por status, um marcador na etapa atual, as zonas de nível (júnior, pleno, sênior), a entrada de cada trilha e um contador; e uma estante com livros (com status de leitura) e referências separados (R-47). A etapa abre num modal, e o que é de lab ou do projeto (incremento, prova, planta do projeto real) tem visual blueprint (R-48). Nada além disso na primeira versão (Q-24, Q-25, Q-26, R-39). |
| BR-34 | A página tem design inovador e criativo, com animações e modo claro e escuro. Direção: uma estrada em serpentina (linha do tempo em serpentina), que começa à esquerda, vai para a direita e desce alternando. Cada ponto é uma etapa, e as zonas de nível mostram se o estudante está no júnior, no pleno ou no sênior (R-39). A estrada é só uma linha, sem ilustrações (R-40). A Blueprint como direção da página, as estradas desenhadas e as três interfaces de rodovia foram descartadas; a Blueprint volta só como visual do que é de lab e do projeto (R-48). Os ajustes do esboço saem da Q-33. |
| BR-35 | Custo zero: tudo o que o estudante usa tem plano gratuito. A IA recomenda a hospedagem gratuita e confere as condições na hora do deploy, porque os planos mudam; na AWS (pleno), só o nível gratuito, com alerta de cobrança (R-46). |

## 10. Escopo
**Dentro desta versão**
- Pesquisa de mercado pela IA, com relatório curto, para confirmar a stack da primeira versão e ordenar os temas (US-01, US-02).
- Tutores por ferramenta ou conteúdo, ativados pelo comando `/tutor`, com exercícios e provas na pasta de estudo de cada ferramenta (US-07).
- Página principal local, com estrada, mapa, progresso, caderno e estante (US-08); conteúdo-base do mapa e regras no README (US-03); progresso e publicação pelo export (US-04).
- Regras de tutoria no `AGENTS.md`, valendo para labs e projetos reais (US-05).
- Projetos reais: a regra de início, o link e o status no Atlas; cada um nasce no próprio repositório pelo modelo da Forja. O do júnior é o J1 (US-06, BR-23).

**Fora do escopo**
- Labs no repositório, modelo de lab e CI de lab (BR-05).
- CI no Atlas, e código fora da página principal (BR-08, BR-31).
- Servidor ou banco para o estado da página: ele continua no navegador (Q-30, R-55).
- Aulas, apostilas e material didático (BR-21).
- Vídeos, cursos e artigos como fontes (FR-06).
- Metas e prazos por data, além do limite por lab (BR-18).
- A IA escrever código, testes ou telas de labs e projetos reais (BR-01, BR-14).
- O código e a spec detalhada dos projetos reais: ficam no repositório de cada um.
- Dados pessoais reais, marcas reais, usuários reais.
- Temas só de visual (BR-15).
- NestJS, Angular e Next.js na primeira versão: têm menos vagas na região (BR-25).
- Raspagem de sites que proíbem coleta automatizada (BR-10).
- Pesquisa do mercado internacional ([Q-12](questions.md), suposição).

## 11. Histórias
| Id | História | Quem implementa | Depende de | Bloqueada por |
|---|---|---|---|---|
| [US-01](stories/US-01-market-research.md) | Pesquisa de mercado e relatório | IA | — | — |
| [US-02](stories/US-02-stack-decision.md) | Confirmar a stack com a pesquisa | IA compara e atualiza o ADR; estudante decide se algo muda | US-01 | — |
| [US-03](stories/US-03-roadmap-map.md) | Conteúdo-base do mapa (`data/roadmap.json`) e regras no README | IA | US-01 | — |
| [US-04](stories/US-04-progress.md) | Progresso: regras de status, export público e resumo no README | IA monta; estudante marca status, escreve as notas e exporta | US-08 | — |
| [US-05](stories/US-05-tutor-mode.md) | Regras de tutoria no `AGENTS.md` e `labs/` ignorada | IA | — | — |
| [US-06](stories/US-06-portfolio-projects.md) | Projeto real por nível | Estudante: código, testes e contrato OpenAPI; IA: documentos da Forja, README, CI, deploy e o link no Atlas | US-04 e os temas do nível | — |
| [US-07](stories/US-07-tool-tutors.md) | Tutor por ferramenta ou conteúdo (`/tutor`) | IA | US-05 | — |
| [US-08](stories/US-08-main-page.md) | Página principal (app local) | IA escreve a primeira versão (BR-31) | — | — |

## 12. Como a Forja se aplica a este projeto
- **Repositório mínimo (BR-08):** o Atlas tem README, a página principal (`app/`) e os dados dela (`data/`), o relatório da pesquisa, o `AGENTS.md` e os tutores (`tutors/`, atalhos `/tutor` e `.mcp.json`), além dos arquivos do modelo da Forja ([S-16](questions.md)). O README que a Forja pede (nome, selos, sobre, escopo, stack, como rodar, status) é montado em volta das regras e do resumo do progresso. A página tem design próprio, inovador e tecnológico, com animações e modo claro e escuro (BR-34). Mesmo com o tipo `api`, ela ganha `design/tokens.json` e `design/preview.html`, como a etapa visual da Forja pede para páginas web ([ADR-0005](adr/0005-main-page.md)).
- **Tipo `api`:** o Atlas não expõe API; o único código é a página principal, local. As regras de "Web e API" da Forja (OpenAPI com lint, convenções, ambientes, CI, health check) valem em cada projeto real, no repositório dele ([S-08](questions.md), [S-11](questions.md)). O modelo de dados do Atlas é o dos arquivos da página ([`data-model.md`](data-model.md)).
- **Stack:** a primeira versão usa as ferramentas que mais têm vaga (BR-25, [ADR-0001](adr/0001-stack-selection.md)); a US-02 confere com a pesquisa formal. Os tutores de cada ferramenta estão no [ADR-0004](adr/0004-tool-tutors.md).
- **`implement` e a BR-01:** as histórias do Atlas são README, relatório, `AGENTS.md`, `.gitignore`, tutores, a página principal e o conteúdo-base dela, que a IA pode escrever (BR-09, BR-31). Na página, o passo "testes primeiro" da Forja vale normalmente, porque ela não é lab. Labs nunca são histórias: ficam fora do repositório. Cada projeto real roda a Forja no próprio repositório, e o `project.md` dele traz a BR-01 e a BR-22, para que o passo "escreva os testes primeiro" vire tutoria ([S-07](questions.md)).

## 13. Glossário
| Termo | Significado |
|---|---|
| Tema | Assunto do roadmap (ex.: HTTP), com o que praticar no lab e fontes oficiais. |
| Lab | Exercício pequeno de um tema, escrito pelo estudante em `labs/<ferramenta>/exercises/`, fora do git; limite de 1 a 3 semanas. |
| Pasta de estudo | `labs/<ferramenta>/`, com `exercises/`, `projects/` (só projetos reais) e `exams/` (BR-28). |
| Prova | Questões que o tutor propõe sobre um tema; o estudante responde e o tutor corrige citando a fonte (BR-29). |
| Nível | Júnior, pleno ou sênior. |
| Fonte | Documentação oficial (incluindo RFCs) ou livro com título, autor e capítulo, confirmados. |
| Nota | Uma linha por tema no progresso: o que aprendi ou onde a IA divergiu da fonte. |
| Status do tema | A fazer, estudando ou feito. |
| Escada de dicas | Pista → direção → trecho mínimo de exemplo fora do código do estudante. |
| Tutor | A LLM ativada pelo comando `/tutor <assunto>` como tutora de uma ferramenta ou conteúdo, com a documentação oficial da versão em uso; usa o tutor da própria ferramenta quando existe (BR-26). |
| Canal de documentação | MCP ou llms.txt que entrega o texto da documentação; nunca vale como fonte citada (BR-27). |
| Projeto real | Projeto de portfólio de fim de nível, em repositório próprio, publicado. |
| Página principal | App web local em `app/`, com estrada, mapa, progresso, caderno e estante (BR-31). |
| Conteúdo-base | `data/roadmap.json`: níveis, temas, o que praticar, stack, fontes, estante e projetos reais; mantido pela IA (BR-32). |
| Progresso exportado | `data/progress.json`: o estado público do estudante, gerado pelo export da página; o tutor e o README leem dele (BR-32). |
| Caderno | Anotações livres por tema, só no navegador e no export privado em `labs/` (BR-32). |
| Estante | Livros e documentações confirmados, com capítulos, temas e status de leitura (FR-16). |
