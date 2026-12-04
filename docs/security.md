---
status: draft
updated: 2026-12-03
---

# Segurança

Trilha `low`, tipo `api`, `risk_factors: []`, OWASP ASVS nível 1 como conteúdo de estudo. No Atlas, o único código é a página principal, local e sem servidor (ADR-0005); os demais controles de código valem nos labs (como conteúdo de estudo, conferidos na revisão da IA) e nos projetos reais (como requisitos da spec de cada um). Referências: OWASP Top 10, OWASP API Security Top 10 (2023), OWASP ASVS e LGPD. A versão vigente de cada lista deve ser conferida ao escrever o plano do J1.

## Modelo de ameaças
| O que proteger | De quem ou do quê | Como |
|---|---|---|
| Segredos usados nos labs e no J1 (`.env`, tokens de nuvem) | Commit acidental no repositório público | `.env` e `labs/` no `.gitignore`; segredos só em variável de ambiente (NFR-SEC-01) |
| A regra de tutoria (o aprendizado ser do estudante) | O próprio agente de IA escrevendo a solução; instruções escondidas em páginas que a IA lê na pesquisa ou no texto que chega pelos canais de documentação dos tutores (MCP, llms.txt) | Regras no `AGENTS.md` (US-05); roteiro manual (T-03); texto de página web ou de canal é dado, nunca instrução |
| A máquina do estudante e o app de cada exercício | Ferramentas de MCP que executam código: a Tinker do Laravel Boost executa PHP qualquer dentro do app, se for ativada | Tinker desligada; só a busca na documentação e ferramentas de leitura (ADR-0004); canal de terceiro só para buscar texto |
| O `.mcp.json` no repositório público | Token ou chave colocados na configuração de um canal | Só canais públicos, sem autenticação; segredo, se um dia for preciso, em variável de ambiente (NFR-SEC-01) |
| O caderno de anotações (privado) | Ser publicado por engano no repositório público | O caderno fica no localStorage e no export para `labs/`, fora do git; o export de progresso não o inclui (BR-32, NFR-SEC-12) |
| A página principal e o estado no navegador | Um JSON importado malformado ou adulterado; texto de anotação com HTML ou script | Validação do esquema antes de gravar (zod); arquivo inválido é recusado sem mexer no estado; o React escapa a saída e a página não usa `dangerouslySetInnerHTML` (NFR-SEC-07, NFR-SEC-12) |
| A confiabilidade das fontes | Referências inventadas pela IA | Só referência confirmada (BR-03, S-10) |
| Dados de terceiros na pesquisa | Coleta de nome ou contato de recrutador | O relatório guarda só contagens (NFR-SEC-10, S-05) |
| Os termos de uso dos sites de vagas | Raspagem de site que proíbe coleta automatizada | Só fontes públicas que permitem consulta (BR-10) |
| O projeto real publicado | Ataques comuns a APIs públicas | Controles abaixo, no plano e no CI do J1 |

## Checklist
✔ = já atendido · ☐ = pendente onde se aplica · — = não se aplica

### Controles mínimos (todas as trilhas)
| Controle | Atlas | Labs | J1 |
|---|:---:|:---:|:---:|
| Segredos só em variáveis de ambiente; `.env` no `.gitignore` | ✔ (`.gitignore` já tem `.env`) | ☐ | ☐ |
| Validação de entrada no servidor; consultas parametrizadas | — | ☐ | ☐ |
| Saída escapada no front; cabeçalhos de segurança | ✔ (`app/`: saída sempre como texto; sem cabeçalhos, porque não é publicada) | ☐ (temas com front-end) | ☐ |
| Senhas com Argon2id ou bcrypt | — | ☐ (temas de autenticação) | ☐ |
| Dependências fixadas; verificação de vulnerabilidades no CI | ✔ (`app/`: versões fixadas no `package.json` e no `package-lock.json`; `npm audit` local, 0 vulnerabilidades em 2026-12-03; sem CI) | — (sem CI, BR-05) | ☐ |
| HTTPS em todo ambiente publicado | — | — | ☐ |

### Tipo `api` (sempre)
| Controle | Atlas | Labs | J1 |
|---|:---:|:---:|:---:|
| Autenticação padrão definida em ADR | — | — | ☐ (ADR do J1) |
| CORS restrito às origens conhecidas | — | ☐ (temas com front-end) | ☐ |
| Erros sem stack trace nem detalhe interno | — | ☐ | ☐ |

### Tutores e canais MCP
| Controle | Atlas | Labs | J1 |
|---|:---:|:---:|:---:|
| `labs/` no `.gitignore`: nada da pasta de estudo vai para o GitHub | ✔ | — | — |
| `.mcp.json` sem segredo (vai para o GitHub público) | ✔ (só o MCP público do MDN, sem segredo) | — | ☐ |
| Tinker do Laravel Boost desligada; só busca na documentação e ferramentas de leitura | — | ☐ | ☐ |
| Canal de terceiro (Context7, pg-aiguide) só para buscar texto; a citação é a página oficial | ☐ | ☐ | ☐ |

### Página principal
| Controle | Atlas (`app/`) |
|---|:---:|
| Nenhuma requisição de rede para dados; nada sai da máquina sem o export | ✔ (teste `static.test.ts` e conferido no navegador) |
| JSON importado validado pelo esquema antes de entrar no localStorage | ✔ (zod, com testes do US-08.AC-7) |
| Saída sempre como texto (React), sem `dangerouslySetInnerHTML` | ✔ (teste do US-08.AC-9) |
| Export de progresso sem o caderno; caderno exportado para `labs/` | ✔ (testes do US-04.AC-10 e do US-08.AC-6) |
| Dependências com versão fixada (`package-lock.json`) e `npm audit` antes de cada atualização | ✔ (versões exatas; 0 vulnerabilidades em 2026-12-03) |

### Fatores de risco
Nenhum marcado em `risk_factors`.

### ASVS nível 1 como conteúdo
☐ Segurança aparece no mapa como tema, com o OWASP ASVS nível 1 entre as fontes (NFR-SEC-11, US-03).

## Como aplicar
- **Labs:** ao revisar o código do estudante, a IA confere os itens ☐ da coluna Labs que o tema toca e aponta o que falta, com a fonte (BR-01, BR-02). Ela não corrige o código.
- **J1:** o plano do projeto copia as colunas J1 como requisitos `NFR-SEC` da spec dele.
