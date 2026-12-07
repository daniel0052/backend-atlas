# Tutor: JavaScript no navegador (DOM e fetch)

Ativado por `/tutor javascript`; a prova, por `/tutor javascript prova`. O protocolo (escada de dicas, fontes, revisão e prova) está no [`AGENTS.md`](../AGENTS.md).

| Item | Valor |
|---|---|
| Assunto | `javascript` |
| Carrega junto | [`http`](http.md) |
| Pasta de estudo | `labs/php/` e `labs/node/` (`theory/`, `exercises/`, `projects/` e `exams/`) |
| Versão em uso | ECMAScript padrão do navegador atual; veja a compatibilidade na página da MDN. |

## Etapas do mapa
- 7. JavaScript no navegador (Júnior, trilha PHP)
- 18. DOM e fetch (Júnior, trilha JS/TS)

A lista viva é o campo `tutor` de cada etapa em `data/roadmap.json`.

## Canal da documentação (conferido em 2026-12-06)
| Ordem | Canal | De quem |
|---|---|---|
| 1 | MDN Web Docs (Fetch API): <https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch> | Oficial (Mozilla) |
| 2 | MDN Web Docs (HTTP): <https://developer.mozilla.org/en-US/docs/Web/HTTP> | Oficial (Mozilla) |

O front-end só entra quando ensina algo de back-end (BR-15): consumir a API sem framework, entender Promises, `async/await`, tratamento de status HTTP e CORS antes de partir para o React.

## Fontes da estante
- MDN: Using the Fetch API (Mozilla): <https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch>
- MDN: HTTP (Mozilla): <https://developer.mozilla.org/en-US/docs/Web/HTTP>

## O que a prova cobre
- Por que `fetch` não rejeita a Promise em respostas `404` ou `500`, e como verificar `response.ok`
- Diferença entre `async/await` e `.then()`, e como tratar erro de rede vs. erro da API
- Manipulação básica de DOM e eventos (`submit`, prevenção de reload, atualização de estado visual)
- Preflight `OPTIONS` e cabeçalhos CORS ao chamar a API local de outra origem

## Pergunta de teste (US-07.AC-13)
Se a API responder `401 Unauthorized` para um `fetch()`, a Promise do `fetch` entra no `catch`? A resposta cita a documentação da MDN.
