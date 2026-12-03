---
status: draft
updated: 2026-12-02
---

# Perguntas e suposições

Cada pergunta aberta tem a suposição usada para seguir e a coluna **Bloqueia** (histórias que não podem ser implementadas sem a resposta). "Não sei ainda" é uma resposta válida: a pergunta continua aberta e o que depende dela continua bloqueado. Ao responder, a pergunta vai para **Respondidas**, com a resposta e a data.

**Mudança pedida no chat em 2026-12-02:** a stack passa a ser PHP **e** Node, e cada ferramenta ganha um "tutor": o oficial, se a ferramenta tiver (MCP, skill, llms.txt), ou um criado por nós para forçar a IA a dar resposta precisa e atualizada. Q-15, Q-17 e Q-20 foram respondidas pela regra R-17 ("a primeira versão foca no que mais tem vaga"); Q-16, Q-18 e Q-19, no chat de 2026-12-02. Tudo já está no `project.md`, na spec e nos ADRs. A Q-21, a parte da Q-16 que ficou sem resposta, foi respondida em seguida. **Nada bloqueia.**

## Abertas

| Id | Pergunta | Suposição usada para seguir | Bloqueia | Lote |
|---|---|---|---|---|
| Q-12 | **Mercado internacional.** Quando entra, e com que fontes e países? | Fora desta versão; revisitar ao concluir o júnior. | — | 4 |

### Prévia de vagas no LinkedIn (2026-12-02)
Feita pelo buscador, com o resultado restrito ao LinkedIn: sem abrir nem raspar o site (BR-10). Os números vêm de páginas de listagem capturadas em datas desconhecidas, e muitos anúncios são de 2021 a 2023. **Serve como indício, não como contagem.** A pesquisa formal continua sendo a US-01.

| Item | Sinal nas vagas de SC, PR e RS |
|---|---|
| PHP | Forte: cerca de 144 vagas de "Desenvolvedor PHP" em Porto Alegre e região; vagas em Florianópolis, Joinville, Curitiba, Pinhais, Ponta Grossa e Maringá |
| Laravel | O framework PHP dominante: cerca de 31 vagas em Curitiba e região e 14 em Florianópolis; aparece em quase todo anúncio PHP. CodeIgniter aparece raramente |
| Node.js | Forte: de 78 a 246 vagas por região (Curitiba, Porto Alegre), mais em pleno e sênior |
| NestJS | Nenhuma vaga regional encontrada que cite NestJS; aparece em vagas remotas. Os anúncios dizem "Node com framework" |
| Front-end | React aparece bem mais: cerca de 89 vagas em Curitiba e região e 634 em Porto Alegre e região, contra 14 de Angular em Curitiba. Angular aparece em empresas de ERP e indústria (Korp, Viasoft) e junto de PHP (BRy, Excellent Sistemas). Vue.js aparece junto de PHP |
| Banco | MySQL aparece em muitas vagas de PHP (uma como requisito essencial); PostgreSQL aparece junto; SQL Server, em vagas .NET |
| Nuvem | AWS (incluindo SQS e Lambda) aparece em vagas de Node; dados insuficientes para comparar com Azure e GCP |
| Filas e cache | Redis, RabbitMQ, SQS e NATS, em vagas de pleno e sênior |
| Testes | Os anúncios pedem "testes unitários"; Jest aparece numa vaga de Node; PHPUnit não aparece pelo nome |
| Docker | Frequente nas vagas de PHP e Node |
| Fora da stack escolhida | Java, Python e .NET também aparecem fortes em SC (Senior Sistemas, IPM, PTC) |
| Next.js | Nenhuma vaga na região que o cite; só vagas remotas e de São Paulo |
| Express × NestJS | Na página do Brasil, cerca de 123 vagas citam Express.js; NestJS aparece em poucas vagas, quase todas remotas ou fora da região |
| MySQL × PostgreSQL | No Brasil, cerca de 12 mil vagas citam MySQL e 3 mil PostgreSQL (páginas capturadas em datas diferentes); em Curitiba, PostgreSQL aparece em cerca de 120 |
| AWS × Azure (Curitiba) | Cerca de 186 vagas citam AWS e 112 Azure; Azure aparece mais junto de .NET |
| Conceitos no júnior | Git, SQL e modelagem relacional, APIs REST (modelar e consumir), testes unitários e de integração, code review |
| Conceitos no pleno | Clean Architecture, design patterns, microsserviços, mensageria, CI/CD, Docker, nuvem |
| Conceitos no sênior | SOLID, DDD, TDD, arquitetura hexagonal, Kubernetes |

### Levantamento: tutores e canais de documentação por ferramenta (2026-12-02)
Feito por busca na web; confirmar versão e estado de cada item na hora de configurar.

| Ferramenta | O que existe | De quem | Uso proposto |
|---|---|---|---|
| Angular | MCP do Angular CLI (`npx @angular/cli mcp`), com a ferramenta `ai_tutor` (v21+), busca na documentação e boas práticas | Oficial | Usar direto. O `ai_tutor` é um curso de Angular inteiro: usar só nos temas que ensinam back-end (BR-15) |
| Laravel | Laravel Boost: MCP com Search Docs (documentação por versão instalada, mais de 17 mil trechos) e guidelines para agentes, instalado em cada app Laravel | Oficial | Usar em cada lab Laravel. As guidelines ensinam o agente a escrever código: a regra de tutoria precisa entrar em `.ai/guidelines` |
| Node.js | `nodejs.org/llms.txt`, um índice das páginas da API em Markdown, também por versão | Oficial (sem MCP) | Tutor nosso apontando para o llms.txt da versão do lab |
| NestJS | `docs.nestjs.com/llms.txt` e `llms-full.txt`; os MCPs que existem são de terceiros | Oficial (sem MCP) | Tutor nosso com o llms.txt |
| PHP | Nada encontrado no php.net (nem llms.txt nem MCP) | — | Tutor nosso apontando para o manual do php.net |
| Docker | `docs.docker.com/llms.txt` e páginas em `.md`; Gordon e MCP Toolkit da Docker | Oficial | Tutor nosso com o llms.txt |
| PostgreSQL | pg-aiguide: MCP de busca no manual oficial, por versão | Terceiro (TigerData), conteúdo oficial | Canal; a citação é sempre a página do postgresql.org |
| HTTP, HTML, CSS, JS | MCP do MDN (experimental, pode ser retirado) | Oficial (Mozilla) | Usar nos temas de HTTP e no front-end de apoio |
| React | `react.dev/llms.txt` no ar, com páginas em Markdown; MCPs só de terceiros | Oficial (sem MCP) | Tutor nosso, com o llms.txt |
| Express | `expressjs.com/llms.txt` (v4 e v5), publicado em maio de 2026 | Oficial (sem MCP) | Tutor nosso, com o llms.txt |
| MySQL | Nada oficial para IA na documentação (o MCP da Oracle é para o HeatWave) | — | Tutor nosso, apontando para `dev.mysql.com/doc` |
| AWS | AWS Documentation MCP Server (awslabs) e AWS Knowledge MCP (remoto) | Oficial | Usar a partir do pleno |
| Tailwind CSS | llms.txt proposto num PR do tailwindcss.com, sem confirmação | Não confirmado | Tutor nosso |
| Qualquer biblioteca | Context7: MCP genérico de documentação por versão | Terceiro (Upstash) | Canal de reserva; nunca vale como fonte citada |
| TypeScript | Handbook em `typescriptlang.org`; nenhum llms.txt oficial encontrado | Oficial (só a página) | Tutor nosso |

Regra que vale para todos: o canal (MCP ou llms.txt, oficial ou de terceiro) só busca o texto. A citação é sempre a página oficial, com a versão (BR-02, BR-03).

## Sugestões de projeto real (registro da Q-06)
O júnior ficou com o **J1** (BR-23). As sugestões de pleno e sênior ficam aqui como ponto de partida para quando você chegar nesses níveis, com a pesquisa atualizada. Todas com dados e empresas fictícios (BR-13).

| Nível | Id | Sugestão | Setor | O que prova |
|---|---|---|---|---|
| Júnior | **J1 (escolhido)** | Estoque e pedidos de uma distribuidora: produtos, entradas e saídas, pedidos que baixam o estoque, alerta de estoque mínimo. | Varejo e atacado | CRUD, SQL e transações, validação, autenticação, testes de integração, Docker |
| Júnior | J2 | Ordens de serviço de manutenção industrial: máquinas, ordens abertas e fechadas, peças usadas, histórico por máquina. | Indústria | Modelagem relacional, regras de estado, relatórios com SQL |
| Júnior | J3 | Insumos e safra de uma cooperativa: talhões, aplicações de insumo, colheita por safra, estoque de insumos. | Agro | Relacionamentos, agregações, paginação e filtros |
| Pleno | P1 | Pedidos com pagamento assíncrono, fila e observabilidade. | Varejo e e-commerce B2B | Mensageria, idempotência, webhooks, logs, métricas e rastreamento |
| Pleno | P2 | Rastreamento de entregas: coleta, trânsito e entrega como eventos, integração com transportadora fictícia, notificações. | Logística | Eventos, retentativa, integrações externas, cache |
| Pleno | P3 | Integração entre um ERP fictício e uma loja: sincronização de pedidos e notas, com reprocessamento de falhas. | ERP | Integração resiliente, idempotência, filas com reprocessamento |
| Sênior | S1 | Plataforma multi-tenant de gestão (mini-ERP) com alta disponibilidade. | ERP | Multi-tenant, isolamento de dados, alta disponibilidade, escala |
| Sênior | S2 | Telemetria de sensores para agro ou indústria: ingestão de alto volume, séries temporais, alertas por cliente. | Agro e indústria | Alto volume, particionamento, processamento de streams, multi-tenant |
| Sênior | S3 | Marketplace B2B de atacado regional, com busca, pagamentos e conciliação. | Varejo | Busca, consistência entre serviços, conciliação financeira, segurança |

## Suposições menores (não bloqueiam; corrija se discordar)
Os ids são estáveis; os que saíram estão listados no fim.

| Id | Suposição | Onde aparece |
|---|---|---|
| S-02 | O repositório do Atlas é público: o progresso, com as notas, faz parte do portfólio. | Objetivo, NFR-06 |
| S-05 | Na contagem, cada tecnologia soma 1 por vaga; a mesma vaga em mais de um site entra uma vez; nome e contato de recrutador não entram no relatório. | US-01 |
| S-07 | O `project.md` de cada projeto real traz a BR-01 e a BR-22, para que o `/forja implement` de lá vire tutoria em vez de escrever testes e código. | spec §12, US-06 |
| S-08 | Não há `docs/api/openapi.yaml` no Atlas: ele não é uma API e não tem código. | spec §12 |
| S-10 | "Confirmou que existe" (BR-03) quer dizer que o agente abriu o link ou achou a referência numa busca na mesma conversa. Sem isso, a indicação sai marcada "não confirmado". | US-03, US-05 |
| S-11 | As regras de "Web e API" da Forja (OpenAPI com lint, convenções, ambientes, CI, health check) valem em cada projeto real, no repositório dele. | spec §12, US-06, ADR-0003 |
| S-13 | A amostra é o que a IA conseguir reunir em 1 semana nas fontes públicas; tamanho, período, termos e fontes ficam documentados no relatório. | US-01 |
| S-15 | O checklist guarda a data em que o tema virou "estudando", só para saber quando chega o limite de 1 a 3 semanas. Não é meta de data. | US-04 |
| S-16 | "Nada além disso" (BR-08) vale para o conteúdo de estudo. Os arquivos do modelo da Forja continuam: `.forja/`, atalhos das ferramentas (agora também os do `/tutor`), `docs/` da Forja, `project.md`, `CLAUDE.md`, `GEMINI.md` e `.gitignore`. | NFR-08, US-03, ADR-0002 |

Saíram: S-01 (GitHub Actions no Atlas) e S-09 (Dependabot), porque o Atlas não tem CI nem código; S-03 (quem escreve as notas), que virou a BR-06; S-04 (esqueleto do lab) e S-06 (lab 00 sem código), porque labs e pesquisa não são mais pastas de código no repositório; S-12 (front-end na regra de reserva) e S-14 ("diferença pequena"), porque a stack passou a seguir a R-17.

## Respondidas

| Id | Pergunta | Resposta | Data | Onde entrou |
|---|---|---|---|---|
| R-01 | Inglês? (e a antiga Q-09, idioma no júnior) | Nomes e código em inglês sempre; README e commits dos projetos reais em inglês a partir do pleno. | 2026-12-01 (`project.md`) | BR-17, NFR-04 |
| R-02 | Front-end: linguagem e estilos? | TypeScript e Tailwind CSS; o framework (React ou Angular) sai da pesquisa. | 2026-11-30 (`project.md`) | BR-14, BR-16, US-02 |
| R-03 | Banco de dados? | PostgreSQL. | 2026-11-30 (`project.md`) | NFR-02 |
| R-04 | Testes? | Unitário e integração com banco real em containers, nos labs e nos projetos reais. | 2026-12-01 (`project.md`) | NFR-01 |
| R-05 | Qual a stack principal? (antiga Q-03, critério; substituída pela R-18) | A mais pedida nas vagas júnior e pleno da região; se a diferença entre as duas primeiras for pequena, o estudante escolhe com os números. Reserva: Node/NestJS se a pesquisa não sair em 1 semana. | 2026-12-01 (`project.md`) | BR-10, BR-16, US-02, ADR-0001 |
| R-06 | (antiga Q-13) O CI deve recusar commits com coautoria de IA em código de lab? | Não se aplica: labs ficam fora do repositório e não há CI de lab nem checagem automática. | 2026-12-01 (`project.md`) | BR-05, BR-06 |
| R-07 | (antiga Q-01) Recorte da pesquisa? | Região Sul inteira (SC, PR, RS), contando vagas presenciais, híbridas e remotas de empresas da região. | 2026-12-01 (`project.md`) | US-01 |
| R-08 | (antiga Q-02) Quem coleta as vagas? | A IA, em fontes públicas, sem raspar sites que proíbem coleta automatizada. O estudante não coleta à mão. | 2026-12-01 (`project.md`) | BR-10, US-01 |
| R-09 | (antiga Q-04) Calendário? | Sem horário fixo e sem metas por data; só o limite de 1 a 3 semanas por lab. | 2026-12-01 (`project.md`) | BR-18, objetivo |
| R-10 | (antiga Q-07) Deploy do projeto real júnior? | Nuvem com plano gratuito no júnior. | 2026-12-01 (`project.md`) | NFR-03, US-06 |
| R-11 | (antiga Q-10) Convenções de API nos labs? | Fora do escopo do Atlas: os labs ficam fora do repositório. Nos projetos reais, as convenções são decididas em ADR de cada projeto (S-11). | 2026-12-01 (revisão do `project.md`) | S-11, ADR-0003 |
| R-12 | (Q-05) Tema cujo lab estoura o limite? | Volta para "a fazer", com o que faltou na nota. Precisa virar "feito" antes do projeto real do nível. | 2026-12-01 (`project.md`) | BR-07, US-04, US-06 |
| R-13 | (Q-14) Onde ficam os labs? | Na pasta `labs/` dentro do Atlas, listada no `.gitignore`: o agente lê as regras de tutoria do `AGENTS.md` da raiz e nada vai para o GitHub. | 2026-12-01 (`project.md`) | BR-05, US-05, ADR-0002 |
| R-14 | (Q-06) Quais projetos reais? | Júnior: J1, estoque e pedidos de uma distribuidora. Pleno e sênior ficam para quando chegar nesses níveis, com a pesquisa atualizada. | 2026-12-01 (`project.md`) | BR-23, US-06 |
| R-15 | (Q-08) O que a IA escreve num projeto real? | README, CI e configuração de deploy, além dos documentos da Forja. O contrato OpenAPI é do estudante e a IA revisa. Código e testes continuam do estudante. | 2026-12-01 (`project.md`) | BR-22, US-06 |
| R-16 | (Q-11) Pleno e sênior no mapa? | Só temas e fontes; o que praticar em cada tema é definido ao começar o nível. | 2026-12-01 (`project.md`) | BR-24, US-03 |
| R-17 | Critério da primeira versão? | Focar no que mais tem vaga. | 2026-12-02 (chat) | Q-15, Q-17, Q-20 |
| R-18 | (Q-15) Frameworks? | PHP com Laravel; Node.js com Express. NestJS fica para depois. | 2026-12-02 (chat, pela R-17) | BR-16, ADR-0001 |
| R-19 | (Q-17) Papel da pesquisa e front-end? | A pesquisa formal confirma a stack e ordena os temas. Front-end: React com Vite, TypeScript e Tailwind CSS. | 2026-12-02 (chat, pela R-17) | BR-11, BR-16, US-01, US-02 |
| R-20 | (Q-20) Banco? | MySQL nos labs de PHP; PostgreSQL nos de Node. | 2026-12-02 (chat, pela R-17) | NFR-02, BR-16, ADR-0001 |
| R-21 | Nuvem? | AWS a partir do pleno; no júnior, plano gratuito para o projeto real. | 2026-12-02 (chat, pela R-17) | BR-16, ADR-0001 |
| R-22 | (Q-16) Como organizar os labs? | Uma pasta por ferramenta, fora do git, onde o estudante estuda, faz exercícios e projetos. Dentro, subpastas por tipo: exercícios, projetos, provas. Projeto é sempre projeto real. Como os nomes ficam em inglês (BR-17): `labs/<ferramenta>/exercises/`, `projects/` e `exams/`. A parte de dividir os temas entre as stacks virou a Q-21. | 2026-12-02 (chat) | BR-28, FR-13, ADR-0002 |
| R-23 | (Q-18) Onde ficam os tutores? | O tutor é a LLM, ativada por comando para cada ferramenta ou conteúdo (ex.: tutor de PHP com Laravel, ou só de PHP). Proposta registrada no ADR-0004: `/tutor <assunto>`, com arquivos em `tutors/` e um atalho por agente, como os do `/forja`. | 2026-12-02 (chat) | BR-26, FR-12, ADR-0004, US-07 |
| R-24 | (Q-19) Formato do tutor? | Se a ferramenta tem tutor próprio, usamos; se não, criamos um para a LLM ser precisa e ensinar corretamente. Na stack atual nenhuma tem tutor próprio, então todos são nossos, usando os canais oficiais de documentação. | 2026-12-02 (chat) | BR-26, ADR-0004 |
| R-25 | (Q-21) Um tema do júnior é feito nas duas stacks? E o J1? | Os temas comuns (HTTP, SQL, testes, Docker, autenticação) são feitos nas duas: primeiro em Laravel, depois em Express. O limite de 1 a 3 semanas vale para o tema inteiro. O J1 fica numa stack só, escolhida ao fim do júnior. | 2026-12-02 (chat) | BR-30, US-03, US-04, US-06 |
