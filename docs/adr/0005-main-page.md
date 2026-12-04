---
status: draft
id: ADR-0005
title: Página principal como app web local
decision: accepted
date: 2026-12-02
stories: [US-03, US-04, US-08]
---

# ADR-0005 · Página principal como app web local

## Contexto
O estudante quer uma página principal com um caderno de anotações, a estrada do roadmap mostrando onde ele está e os livros de referência. Ela deve ser um HTML ou React, salvar no localStorage e exportar quando for preciso (R-26). As sugestões de Q-24 a Q-30 foram aceitas: React, primeira versão escrita pela IA, conteúdo-base versionado, estado no navegador, export público do progresso e privado do caderno, execução local. O tutor roda no terminal e o GitHub só vê arquivos, então nenhum dos dois enxerga o localStorage (BR-31, BR-32, BR-33).

## Decisão
1. **Stack:** React + Vite + TypeScript + Tailwind CSS, em `app/`, com testes em Vitest (o executor de testes do Vite). Roda com `npm run dev` e é publicada no GitHub Pages a cada push na `main`, por um workflow que roda os testes antes (R-55, 2026-12-03). O estado continua só no navegador de quem abre.
2. **Conteúdo-base:** `data/roadmap.json`, mantido pela IA (US-03). O app importa o arquivo direto da pasta `data/`; no Vite, isso pede liberar a pasta pai em `server.fs.allow`.
3. **Estado do estudante:** fica no localStorage, em três chaves com a versão do formato no nome. Nada vai para servidor.
   - `atlas:v1:progress`: status, prova da etapa (incremento, prova com o tutor, vídeo), datas, notas e leitura dos livros;
   - `atlas:v1:notebook`: o caderno;
   - `atlas:v1:meta`: a data do último export.
4. **Exportar e importar:** dois botões e dois arquivos, cada um com `formatVersion`.
   - **Progresso** (`progress.json`): o estudante salva em `data/progress.json` e commita. O tutor e o README leem dele.
   - **Caderno** (`notebook.json`): o estudante salva em `labs/`, fora do git. Nunca vai para o repositório.
   - Importar valida o arquivo pelo esquema (com zod) antes de tocar no localStorage. Arquivo inválido é recusado, com o motivo.
5. **Regras na interface:** só uma etapa "estudando" por vez (BR-19); "feita" só com o incremento no projeto, a prova com o tutor e a nota (BR-06); o projeto real fica pronto quando todas as etapas do nível estão feitas (BR-12). As regras ficam em funções puras, testadas antes da interface.
6. **Aviso de backup:** se o último export de progresso tem mais de 7 dias, a página mostra um aviso discreto, porque o navegador pode apagar o localStorage.
7. **Visual:** design inovador e criativo, com animações e modo claro e escuro (BR-34). Direção (R-39): uma **estrada em serpentina**, também chamada de linha do tempo em serpentina ou *boustrophedon*. Ela começa à esquerda, vai para a direita, faz a curva e desce alternando. A estrada é só o conceito: na tela ela é **uma linha**, sem asfalto, faixa, borda ou qualquer desenho (R-40).
   - **Etapas:** cada ponto da estrada é uma etapa, numerada e em ordem (*learning path*). Feita é um ponto cheio com a cor do nível; a atual tem o marcador "você está aqui" pulsando; a fazer é um ponto escuro. Os projetos reais (J1, P1, S1) são marcos maiores.
   - **Níveis:** a cor da linha marca a zona (júnior, pleno, sênior), e um rótulo com um traço curto marca a entrada de cada nível. No topo, um *stepper* mostra os três níveis com o atual destacado, mais o contador "N de M etapas feitas no nível".
   - **Trecho percorrido:** fica com a cor cheia do nível, e o que falta fica com a cor clara. Ao abrir a página, o trecho percorrido se preenche até a etapa atual.
   - **Referência:** o esboço "linha em serpentina" de 2026-12-03 no chat.

   Descartadas pelo estudante: a Blueprint (trilha de circuito com o nó Via); três estradas ilustradas (mapa de cima, rodovia do motorista e rua de bairro), que ficaram infantis; e três interfaces de rodovia (rodovia vertical, navegação e sinalização), sem criatividade. Antes delas, Git graph e Metrô tinham sido propostos.
   - **Tokens e prévia:** mesmo com o tipo `api`, a página segue a etapa visual da Forja para web. O `design/tokens.json` traz as duas versões (claro e escuro), com contraste conferido pela WCAG AA. O `design/preview.html` mostra paleta, tipografia e componentes.
   - **Tema:** o Tailwind lê os tokens como variáveis CSS. O modo segue o sistema e pode ser trocado na página, com a escolha salva.
   - **Animações:** em CSS (e SVG, na estrada), curtas, desligadas com `prefers-reduced-motion`. Uma biblioteca de animação para React só entra se o CSS não der conta.
   - **Fontes:** empacotadas no app; nada é carregado de fora.
   - **Etapa em modal (2026-12-03):** clicar num ponto abre a etapa num modal (`<dialog>` nativo), com a etapa anterior e a próxima, em vez de descer a página.
   - **Trilhas na linha:** um rótulo na entrada de cada trilha (PHP → Laravel, Node → Express), como o rótulo de nível.
   - **Blueprint no que é de lab e do projeto (R-48):** o incremento da etapa, a prova e a planta do projeto real usam o visual de planta técnica (papel azul quadriculado, fonte mono), com tokens próprios em `design/tokens.json` e o mesmo contraste AA. O resto da página segue a linha em serpentina.
   - **Estante (R-47):** livros (com status de leitura) e referências (documentação oficial e RFCs) em partes separadas, cada uma com o próprio visual.
8. **Escrita:** a IA escreve a primeira versão (BR-31), com testes primeiro, porque a página não é lab. O estudante pode reescrevê-la depois como exercício de React.

## Alternativas consideradas
- **Um HTML único sem build, como a esteira da Forja.** Rejeitada: seria JavaScript puro, o que a BR-14 não aceita, e o estudante pediu React.
- **O visual padrão do Tailwind**, a primeira proposta. Rejeitada pelo estudante: ele quer um design próprio, tecnológico e animado.
- **Só o README, com a estrada em Mermaid.** Rejeitada: não dá para escrever o caderno nem marcar status direto na página.
- **IndexedDB no lugar do localStorage.** Rejeitada por ora: o volume é pequeno (texto), e o localStorage é mais simples. O limite do navegador, em geral perto de 5 MB, cabe muitos anos de anotações; se apertar, a troca fica isolada na camada de armazenamento.
- **Publicar no GitHub Pages.** Adiada na Q-30 e adotada em 2026-12-03 (R-55), para abrir a página sem rodar nada na máquina. O localStorage é por navegador e por endereço: o progresso salvo em `localhost` não aparece no Pages, e vice-versa; o export e o import levam de um para o outro.
- **Um servidor para guardar o estado.** Rejeitada: foge do repositório mínimo e não é preciso para uma pessoa só.

## Consequências
- O Atlas passa a ter código (`app/`) e um `package.json`. A BR-08 e o `AGENTS.md` já incluem a página.
- O estudante precisa de Node.js para abrir a página, o que já é necessário para o Express.
- O progresso público e o que o tutor sabe ficam tão atualizados quanto o último export commitado. O aviso de 7 dias ajuda.
- O caderno fica só na máquina: o histórico dele depende do export para `labs/`.
- O formato dos arquivos tem versão; mudar o esquema exige uma migração na importação.
