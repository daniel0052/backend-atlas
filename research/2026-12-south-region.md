---
status: draft
date: 2026-12-03
story: US-01
task: T-04
---

# Vagas de back-end e full stack na região Sul (dezembro de 2026)

## Resumo
- **Amostra:** 97 vagas de back-end e full stack de SC, PR e RS, 32 delas de nível júnior ou pleno, publicadas entre 29/12/2025 e 02/12/2026, em três fontes públicas. A base é pequena: os números mostram direção, não precisão.
- **A stack da primeira versão se confirma no recorte júnior + pleno:**
  - PHP é a linguagem mais pedida (31%), e Laravel é o framework de back-end mais citado (25%), seguido de Node.js (22%).
  - No front-end, React lidera (28%).
  - Os bancos mais pedidos são PostgreSQL (47%) e MySQL (28%), e a nuvem, AWS (31%).
- **O Sul pede mais PHP que o resto do país:** PHP aparece em 19% das vagas do Sul, contra 9% no Brasil, e Laravel em 12%, contra 5%. Java e Spring aparecem pouco no júnior + pleno.
- **Express quase não aparece pelo nome:** só 2 das 97 vagas o citam, porque as vagas pedem "Node.js".
- **Vaga júnior é rara:** só 6 das 97 dizem "júnior", contra 29 de pleno e 45 de sênior. Um J1 publicado e bem feito faz diferença.
- **Práticas mais pedidas no júnior + pleno:** APIs REST (69%), Git (66%), Docker (50%) e testes automatizados (41%).

## Fontes, período e termos
| Fonte | Como foi consultada | Vagas no Sul |
|---|---|---:|
| [Sólides Vagas](https://vagas.solides.com.br/) | Busca pública do portal, por termo e por estado. O `robots.txt` libera tudo, e a [política de privacidade](https://solides.com.br/politica-de-privacidade/), que é o documento ligado ao portal, não restringe consulta. | 64 |
| [Portal Gupy](https://portal.gupy.io/) | Busca pública do portal, por termo e por estado. O `robots.txt` libera tudo, e os [termos para candidatos](https://login.gupy.io/candidates/gupy-terms) não restringem consulta. | 22 |
| [GitHub `backend-br/vagas`](https://github.com/backend-br/vagas) | API oficial do GitHub: vagas criadas desde 03/12/2025, com o local no título. | 11 |

- **Coleta:** em 03/12/2026, com uma requisição por segundo. A Gupy e a Sólides mostram só as vagas abertas no dia; o GitHub mostra as dos últimos 12 meses. Ficaram só as vagas publicadas a partir de 03/12/2025.
- **Termos de busca, no título da vaga:** backend, back-end, back end, full stack, fullstack, desenvolvedor, developer, programador, engenheiro de software e software engineer.
- **Por estado:** PR 38, SC 31 e RS 17. As 11 do GitHub trazem o local só no título.
- **Modelo de trabalho:** presencial 48, híbrido 30, remoto 18 e não informado 1.
- **Fontes não usadas:**
  - LinkedIn: proíbe coleta automatizada (BR-10).
  - Catho e Vagas.com.br: o `robots.txt` bloqueia a busca de vagas.
  - ProgramaThor: os termos restringem o uso dos dados obtidos pela plataforma, então ficou de fora por cautela.
  - Indeed e outros sites: não foram conferidos nesta rodada.
  - Nenhuma pesquisa salarial publicada entrou.

## Como as vagas foram contadas
- **Quais vagas entram:** as de back-end e full stack. Contam as que têm "back-end" ou "full stack" no título, e também as de título genérico de desenvolvimento (desenvolvedor, programador, engenheiro de software, analista desenvolvedor) que citam ao menos uma tecnologia de back-end.
- **Quais saem:** front-end, mobile, dados, QA, DevOps, suporte, vagas industriais (como programador de CNC e PCP) e programas de aprendiz.
- **Cada tecnologia soma 1 por vaga,** seja ela obrigatória ou desejável. A mesma vaga em mais de um site entra uma vez só, comparando título e empresa ([S-05](../docs/questions.md)).
- **Nível:** vem do título e da senioridade informada pela vaga. Uma vaga "pleno/sênior" conta nos dois. O recorte júnior + pleno reúne as vagas que citam júnior ou pleno.
- **Brasil:** a coluna serve só de comparação. Usa a Gupy (cuja busca nacional mostra no máximo 100 vagas por termo) e o GitHub, no mesmo período.
- **Privacidade:** nenhum nome, e-mail ou telefone de recrutador foi guardado, só contagens (NFR-SEC-10). Os dados brutos ficaram fora do repositório (BR-08).

## Resultados

### Linguagem
| Tecnologia | Sul, júnior + pleno (32) | Sul, todos (97) | Brasil, comparação (531) |
|---|---:|---:|---:|
| PHP | 10 (31%) | 18 (19%) | 9% |
| Python | 9 (28%) | 36 (37%) | 27% |
| JavaScript | 9 (28%) | 24 (25%) | 17% |
| C# / .NET | 7 (22%) | 16 (16%) | 20% |
| TypeScript | 5 (16%) | 17 (18%) | 21% |
| Java | 4 (13%) | 27 (28%) | 35% |
| Delphi | 1 (3%) | 6 (6%) | 1% |

### Framework de back-end
| Tecnologia | Sul, júnior + pleno (32) | Sul, todos (97) | Brasil, comparação (531) |
|---|---:|---:|---:|
| Laravel | 8 (25%) | 12 (12%) | 5% |
| Node.js | 7 (22%) | 24 (25%) | 24% |
| .NET / ASP.NET | 5 (16%) | 12 (12%) | 18% |
| Django | 4 (13%) | 11 (11%) | 2% |
| FastAPI | 3 (9%) | 5 (5%) | 5% |
| NestJS | 2 (6%) | 4 (4%) | 6% |
| Express | 1 (3%) | 2 (2%) | 2% |
| Spring | 1 (3%) | 9 (9%) | 16% |

### Framework de front-end
| Tecnologia | Sul, júnior + pleno (32) | Sul, todos (97) | Brasil, comparação (531) |
|---|---:|---:|---:|
| React | 9 (28%) | 25 (26%) | 28% |
| Angular | 4 (13%) | 16 (16%) | 11% |
| Vue.js | 3 (9%) | 10 (10%) | 5% |
| Next.js | 1 (3%) | 3 (3%) | 5% |

### Banco
| Tecnologia | Sul, júnior + pleno (32) | Sul, todos (97) | Brasil, comparação (531) |
|---|---:|---:|---:|
| PostgreSQL | 15 (47%) | 27 (28%) | 26% |
| MySQL | 9 (28%) | 14 (14%) | 13% |
| SQL Server | 6 (19%) | 14 (14%) | 11% |
| Redis | 2 (6%) | 7 (7%) | 11% |
| Oracle | 2 (6%) | 4 (4%) | 9% |
| MongoDB | 1 (3%) | 5 (5%) | 14% |

### Nuvem
| Tecnologia | Sul, júnior + pleno (32) | Sul, todos (97) | Brasil, comparação (531) |
|---|---:|---:|---:|
| AWS | 10 (31%) | 29 (30%) | 34% |
| Azure | 4 (13%) | 11 (11%) | 19% |
| Google Cloud | 3 (9%) | 8 (8%) | 16% |

### Práticas e ferramentas
| Tecnologia | Sul, júnior + pleno (32) | Sul, todos (97) | Brasil, comparação (531) |
|---|---:|---:|---:|
| APIs REST | 22 (69%) | 61 (63%) | 43% |
| Git | 21 (66%) | 61 (63%) | 49% |
| Docker | 16 (50%) | 37 (38%) | 26% |
| Testes automatizados | 13 (41%) | 47 (48%) | 40% |
| CI/CD | 11 (34%) | 39 (40%) | 43% |
| Mensageria (RabbitMQ, Kafka, SQS) | 6 (19%) | 24 (25%) | 31% |
| Kubernetes | 6 (19%) | 16 (16%) | 16% |
| Microsserviços | 5 (16%) | 20 (21%) | 26% |

### Nível
| Nível | Vagas no Sul (97) |
|---|---:|
| Júnior | 6 (6%) |
| Pleno | 29 (30%) |
| Sênior (inclui especialista e liderança) | 45 (46%) |
| Estágio | 4 (4%) |
| Não informado | 26 (27%) |

Uma vaga pode contar em mais de um nível.

## O que a pesquisa diz para o Atlas

### Stack da primeira versão (para a T-05)
- **Confirma a prévia de 2026-12-02 ([ADR-0001](../docs/adr/0001-stack-selection.md)):** PHP com Laravel, Node.js, React, MySQL e PostgreSQL, e AWS.
- **Express:** as vagas pedem Node.js e quase nunca nomeiam o framework. O Express continua como o framework mínimo para aprender Node, que é também a base do NestJS. O NestJS aparece em 4% das vagas e fica para depois, como já estava decidido.
- **Para observar, sem mudar a primeira versão:**
  - Python é a linguagem mais citada no Sul quando se contam todos os níveis (37%), puxada por vagas sênior e de IA.
  - Java e .NET aparecem fortes nas vagas sênior.
  - Esses três entram como candidatos na nova pesquisa, ao chegar no pleno.
- **Bancos:** o MySQL junto do PHP faz sentido (28% no júnior + pleno). O SQL Server (19%) aparece mais do que se esperava, ligado a .NET e a ERPs. O Delphi (6%) é o legado de ERP da região.

### Prioridade das etapas do júnior (para a T-08)
- **APIs REST e Git:** são as práticas mais pedidas (69% e 66%). O HTTP logo no começo de cada trilha está certo. O Git merece entrar já na etapa 1, quando o J1 nasce num repositório, e não só no deploy.
- **Docker:** é pedido em 50% das vagas de entrada, mais que testes automatizados (41%). Ele pode vir antes: subir o banco num container já na etapa de banco de dados.
- **Testes e CI/CD:** testes (41%) e CI/CD (34%) confirmam as etapas de testes e de deploy com CI.
- **Pleno:** mensageria, Kubernetes e microsserviços aparecem pouco no júnior + pleno (de 16% a 19%) e ficam no pleno, como o mapa já prevê.
- **Front-end:** o React lidera (28%), e o Angular é a segunda opção (13%).

## Limites
- **Amostra pequena:** são 97 vagas, e só 32 no júnior + pleno. Nesse recorte, uma vaga a mais ou a menos muda cerca de 3 pontos percentuais.
- **Retrato de um dia:** a Gupy e a Sólides mostram só as vagas abertas na coleta, não o ano inteiro.
- **Só três fontes:** muitas empresas da região publicam só no próprio site ou em outras plataformas.
- **Contagem por palavra-chave:** tecnologia "desejável" conta igual a "obrigatória". Vagas genéricas sem nenhuma tecnologia ficaram de fora. Vagas remotas sem estado informado não puderam ser atribuídas ao Sul.
- **Nível incompleto:** 27% das vagas não informam o nível.
- **Próxima rodada:** repetir a pesquisa ao começar o pleno, com mais fontes e, se houver, uma pesquisa salarial da região.
