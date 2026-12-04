---
status: draft
id: US-08
title: Página principal (app local)
implementer: IA escreve a primeira versão (BR-31); o estudante pode reescrever depois como exercício de React
depends_on: []
blocked_by: []
covers: [FR-04, FR-08, FR-15, FR-16, FR-17, BR-19, BR-21, BR-30, BR-31, BR-32, BR-33, BR-34, NFR-07, NFR-09, NFR-10, NFR-11, NFR-12, NFR-SEC-07, NFR-SEC-12]
---

# US-08 · Página principal (app local)

**Como** estudante, **quero** uma página na minha máquina com a estrada do roadmap, o mapa, o progresso, o caderno de anotações e a estante, salvando tudo no navegador e com exportação, **para** ver de relance onde estou, anotar o que aprendo e saber o que ler, sem depender de servidor.

## Critérios de aceite
- **US-08.AC-1** Dado o repositório, quando o estudante roda `npm install` e `npm run dev` em `app/`, então a página abre no navegador; `npm run build` e `npm test` passam sem erro (BR-31).
- **US-08.AC-2** Dado o `data/roadmap.json`, quando a página abre, então mostra o roadmap como uma linha única em serpentina (começa à esquerda, vai para a direita e desce alternando), sem desenho de estrada. A linha tem cada etapa como um ponto numerado e em ordem, a cor de cada status (feita, estudando, a fazer), o marcador "você está aqui", os projetos reais como marcos e as zonas de nível (júnior, pleno, sênior) pela cor da linha, com um rótulo na entrada de cada nível e de cada trilha (PHP → Laravel, Node → Express). No topo ficam o *stepper* de nível e o contador "N de M etapas feitas no nível" (BR-33).
- **US-08.AC-3** Dada uma etapa, quando o estudante clica no ponto dela, então ela abre num modal, com o que entra no projeto, a trilha, as referências e os livros (com link) e o progresso: status, a prova da etapa (incremento, prova com o tutor e vídeo opcional), data de início e a nota de uma linha (FR-04, FR-08).
- **US-08.AC-4** Dado um tema, quando o estudante escreve no caderno daquele tema, então a anotação é salva no localStorage na hora, com data, e continua lá ao recarregar a página (FR-15).
- **US-08.AC-5** Dada a estante, quando aberta, então mostra separados os livros (autor, capítulos, temas e status de leitura: a ler, lendo, lido) e as referências (documentação oficial e RFCs, com link e temas) (FR-16, BR-33).
- **US-08.AC-6** Dado o botão "Exportar caderno", quando usado, então gera `notebook.json`, com versão do formato, para o estudante guardar em `labs/`, fora do git; o export de progresso nunca inclui o caderno (BR-32, NFR-SEC-12).
- **US-08.AC-7** Dado um JSON importado (progresso ou caderno), quando é inválido ou de outra versão sem migração, então a página recusa, mostra o motivo e não altera o estado salvo (NFR-10, NFR-SEC-12).
- **US-08.AC-8** (negativo) Dada a página aberta, quando o estudante a usa, então ela não faz nenhuma requisição de rede para dados; tudo vem de `data/roadmap.json` e do localStorage (NFR-09).
- **US-08.AC-9** (negativo) Dada uma anotação com HTML ou script, quando exibida, então aparece como texto; a página não usa `dangerouslySetInnerHTML` (NFR-SEC-07).
- **US-08.AC-10** Dado o último export de progresso com mais de 7 dias, quando a página abre, então mostra um aviso discreto para exportar, porque o localStorage pode ser apagado pelo navegador ([ADR-0005](../adr/0005-main-page.md)).
- **US-08.AC-11** (negativo) Dada a página, quando revisada, então não tem aulas nem explicações de conteúdo: só estrada, mapa, progresso, caderno e estante (BR-21, BR-33).
- **US-08.AC-12** Dado o código em `app/`, quando revisado, então é TypeScript (nenhum código-fonte em JavaScript puro) com Tailwind CSS (NFR-07).
- **US-08.AC-13** Dado o sistema em modo claro ou escuro, quando a página abre, então segue o modo do sistema; o botão de tema troca o modo, e a escolha fica salva (NFR-11).
- **US-08.AC-14** Dado qualquer texto da página, quando medido, então tem contraste de pelo menos 4,5:1 com o fundo, no modo claro e no escuro (NFR-11).
- **US-08.AC-15** Dada a estrada, quando a página abre ou um tema muda de status, então há animação discreta (a linha de rota se preenche até a etapa atual, e o marcador "você está aqui" pulsa); com `prefers-reduced-motion`, as animações ficam desligadas, e nada depende delas para funcionar (NFR-12).
- **US-08.AC-16** Dado o visual, quando revisado, então segue a linha em serpentina do esboço de 2026-12-03, com os ajustes da [Q-33](../questions.md) e sem ilustrações, e usa só os tokens de `design/tokens.json`, como a prévia em `design/preview.html` (BR-34).
- **US-08.AC-17** Dado o que é de lab ou do projeto (o incremento da etapa, a prova e a planta do projeto real), quando mostrado, então usa o visual blueprint, com tokens próprios em `design/tokens.json` e o mesmo contraste AA (BR-34, R-48).

## Notas
- A página não é lab: a IA escreve a primeira versão, e o passo "testes primeiro" da Forja vale. Os testes cobrem as regras do progresso (uma etapa estudando por vez, "feita" só com o incremento no projeto, a prova com o tutor e a nota) e o ciclo exportar → importar.
- Visual: design inovador e criativo, com animações discretas e modo claro e escuro (BR-34): o roadmap como uma linha em serpentina, sem desenho de estrada, com zonas de nível pela cor da linha, na versão do esboço de 2026-12-03 e com os ajustes da Q-33. Os tokens ficam em `design/tokens.json`, e a prévia em `design/preview.html`. A Q-33 bloqueia só o visual: a T-16 (esquemas e armazenamento) pode começar antes.
