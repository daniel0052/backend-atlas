---
forja: 4
project: Backend Atlas
client: uso próprio (estudo)
type: api
size: medium
track: low
risk_factors: []
spec_format: forja
agents: auto
human_reviewed: not required
created_at: 2026-11-30
---

# Backend Atlas

## Resumo
Roadmap de back-end do júnior ao sênior, com foco inicial no mercado da região Sul do Brasil (SC, PR, RS) e depois no internacional. **É um roadmap, não um curso:** o repositório mostra o caminho (o que estudar, em que ordem, em quais fontes) e o meu progresso; não produz aulas, apostilas nem material didático. O roadmap.sh/backend é referência, não verdade absoluta: a ordem e a stack seguem o que as vagas da região pedem.

Eu aprendo praticando em **labs**: exercícios pequenos, um por tema (ex.: fazer uma API de tarefas para aprender HTTP), que eu escrevo à mão no meu computador. **Os labs não vão para o repositório**: são rascunho de aprendizagem. O que vai para o GitHub é o roadmap com o progresso e, ao fim de cada nível, um projeto real em repositório próprio. A IA é **tutora**: explica, faz perguntas, revisa e aponta a fonte oficial, mas não escreve o código dos labs nem dos projetos reais.

**Problema:** Estudar com IA sem saber se ela ensina certo, e perder meses em projetos grandes sem terminar.

**Objetivo:** Avançar no roadmap sem calendário fixo (estudo quando dá), sempre com um tema por vez, fontes oficiais conferidas e um projeto real publicado e funcionando ao fim de cada nível.

**Tipo:** API / back-end · **Tamanho:** Médio

## Risco
**Trilha:** BAIXA. Projeto de estudo, sem dados reais nem produção.

## Funcionalidades
- Pesquisa de mercado feita pela IA: levantamento de vagas de back-end e full stack da região Sul em fontes públicas, com contagem por linguagem, framework de back-end e de front-end, banco, nuvem e nível. Resultado num relatório curto no repositório, com as fontes e a data. Serve para confirmar as ferramentas da primeira versão e ordenar os temas
- Tutor por ferramenta ou conteúdo: um comando ativa a LLM como tutora daquele assunto (ex.: `/tutor php`, `/tutor laravel`), com a documentação oficial da versão em uso. Se a ferramenta tem tutor próprio, usamos; se não, criamos um que force a LLM a ser precisa e a ensinar o conteúdo corretamente
- Pasta de estudo por ferramenta: `labs/<ferramenta>/`, que não vai para o git, com subpastas por tipo (exercícios, projetos e provas). Projeto ali é sempre projeto real
- Página principal: um app web local (React + Vite + TypeScript + Tailwind) com a estrada do roadmap (onde estou), o mapa, o progresso, o caderno de anotações e a estante de livros. Salva no localStorage e exporta quando preciso. Design inovador e tecnológico, com animações e modo claro e escuro
- Mapa do roadmap na página principal: níveis júnior, pleno e sênior, em duas trilhas (PHP e Node); cada etapa com o que entra no projeto real, o assunto do tutor e as fontes que a validam
- Fontes por tema: só documentação oficial (incluindo RFCs) e livros (título, autor e capítulo). Vídeos, cursos e artigos ficam por minha conta, fora do repositório. Na página, livros e referências (documentação oficial e RFCs) ficam separados
- Progresso: na página, o status de cada etapa (a fazer, estudando, feito), a prova da etapa (incremento no projeto, prova com o tutor e vídeo opcional) e uma linha de nota (o que aprendi ou onde a IA divergiu da fonte). O README mostra um resumo do progresso exportado
- Projetos reais de portfólio: um por nível, que nasce na primeira etapa e ganha um incremento a cada etapa até juntar os temas do nível. Resolve um problema plausível (de preferência do tipo de empresa forte no Sul: indústria, ERP, agro, logística, varejo) e tem que impressionar quem recruta: fica publicado no GitHub com deploy, README com demo, documentação da API e testes no CI. Cada projeto real é um repositório próprio, criado pelo modelo da Forja, e o Backend Atlas aponta para ele
- Front-end de apoio: uma etapa de cada trilha é uma interface simples que consome a API do projeto, para entender o outro lado (requisições, CORS, autenticação no navegador, estados de carregamento e erro). O foco continua no back-end
- Prova por etapa: ligo a IA com o tutor e ela começa a fazer perguntas, como numa entrevista técnica. Também posso gravar um vídeo explicando a etapa

## Regras de negócio
- **A IA não escreve o código nem os testes dos labs e dos projetos reais.** Ela pode: explicar conceitos, propor o exercício do lab e o que ele precisa cumprir, fazer perguntas que me levem à solução, dar dicas em níveis (primeiro uma pista, depois a direção, só por último um trecho mínimo de exemplo fora do meu código), revisar meu código e apontar erros
- Toda explicação da IA cita a fonte primária (documentação oficial, RFC, livro com capítulo). Se a IA não tiver fonte, diz isso
- Indicação de livro ou documentação pela IA só com link ou referência que ela confirmou que existe; se não confirmou, diz isso. Nada de título inventado
- Quando o que a IA disse diverge da fonte, vale a fonte, e a divergência vira a nota do tema no progresso
- Labs ficam só no meu computador, numa pasta fora do repositório (ou ignorada pelo git). Nada de lab no GitHub, nada de CI de lab
- Uma etapa é marcada como feita quando o incremento dela funciona no projeto, com testes passando na minha máquina, a prova com o tutor está feita e eu escrevi a nota. Conferência minha, sem checagem automática. O vídeo explicando a etapa é opcional
- Cada etapa tem um limite de 1 a 3 semanas de estudo. Estourou: paro, anoto o que faltou e sigo para a próxima etapa
- O repositório é mínimo: README com regras e resumo do progresso; a página principal (`app/`) e os dados dela (`data/`); relatório da pesquisa; regras de tutoria no AGENTS.md; os tutores (`tutors/`, o atalho `/tutor` de cada agente e o `.mcp.json`). Nada além disso
- A página principal é ferramenta de estudo, não lab: a IA escreve a primeira versão, e eu posso reescrever depois como exercício de React
- Dados da página: o conteúdo-base (mapa, temas, fontes, estante) fica num JSON versionado, mantido pela IA; o meu estado (status, caderno, leitura) fica no localStorage. Exportar gera o progresso, que vai para o repositório (o tutor e o README leem dele), e o caderno, que fica só comigo
- A IA pode escrever livremente o que não é lab nem projeto real: README, mapa, progresso, o relatório da pesquisa e os tutores
- A pesquisa de mercado é feita pela IA em fontes públicas (sites de vagas que permitem consulta, relatórios e pesquisas salariais publicadas), sem raspar sites que proíbem coleta automatizada, como o LinkedIn. Prazo de 1 semana
- A primeira versão foca nas ferramentas que mais têm vaga na região. A pesquisa de mercado decide as ferramentas e a prioridade dos temas, não o gosto da IA. A ordem respeita as dependências: a linguagem vem antes do framework, e o framework entra refazendo o que fiz na linguagem pura
- Cada ferramenta ou conteúdo tem um tutor, ativado por comando (ex.: `/tutor php`, `/tutor laravel`). Se a ferramenta tem tutor próprio, usamos; senão, criamos um para forçar a IA a ser precisa e ensinar o conteúdo corretamente
- Cada ferramenta tem uma pasta de estudo em `labs/<ferramenta>/`, fora do git, separada por tipo: exercícios, projetos e provas. Em projetos só entram projetos reais
- Cada etapa tem prova com o tutor: ligo a IA (`/tutor <assunto> prova`) e ela começa a fazer perguntas, uma por vez, como numa entrevista técnica, sobre a etapa e o meu código; eu respondo e ela corrige citando a fonte. Posso gravar um vídeo explicando a etapa; ele fica em `labs/<ferramenta>/exams/`
- O canal de documentação (MCP ou llms.txt, oficial ou de terceiro) só busca o texto: a citação é sempre a página oficial, com a versão
- O projeto real do nível nasce na primeira etapa e cresce a cada uma: cada etapa entrega um incremento nele, e esse incremento é a prova prática da etapa. Escopo de MVP definido na spec dele. Ele só é publicado como pronto com todas as etapas do nível feitas
- O projeto é um só e continua de nível em nível: o J1 vira o P1, que vira o S1, no mesmo repositório (no começo do pleno, escolho qual J1 continua). Aprendo e mantenho o projeto ao mesmo tempo
- Há tutor para todos os assuntos do roadmap e um tutor mentor, que conhece tudo, acompanha o projeto e valida o projeto final do sênior
- Na pasta de estudo, além de exercícios, projetos e provas, há `theory/` para os meus resumos
- Duas trilhas, uma por vez: primeiro PHP (PHP puro, depois Laravel), depois Node (Node puro, depois Express). As duas constroem o mesmo projeto real, e o front-end de apoio entra como etapa de cada trilha
- Custo zero: tudo o que uso tem plano gratuito. A IA recomenda a hospedagem gratuita e confere as condições na hora do deploy, porque os planos mudam; na AWS (pleno), só o nível gratuito, com alerta de cobrança
- Projeto real nunca usa dados pessoais reais nem marca de empresa real; dados de exemplo são fictícios
- Front-end sempre em TypeScript (nunca JavaScript puro) e Tailwind CSS. A regra de tutoria vale igual: eu escrevo as telas
- Front-end entra só quando ensina algo de back-end: consumir a API, login e sessão, upload, paginação, tempo real. Nada de tema só de visual

## Perguntas e respostas
- **Recorte da pesquisa?**
  Região Sul do Brasil inteira (SC, PR, RS), contando vagas presenciais, híbridas e remotas de empresas da região.
- **Quem coleta as vagas?**
  A IA, em fontes públicas, conforme a regra acima. Eu não coleto à mão.
- **Qual a stack principal?**
  PHP e Node, com as ferramentas que mais têm vaga na região (prévia de vagas de 2026-12-02): Laravel no PHP e Express no Node. NestJS, que já uso, fica para depois.
- **Qual framework de front-end?**
  React com Vite, com TypeScript e Tailwind. Next.js não apareceu nas vagas da região; Angular aparece bem menos.
- **Banco?**
  MySQL nos labs de PHP e PostgreSQL nos de Node: são os pares que as vagas mostram.
- **Nuvem?**
  AWS a partir do pleno (no júnior, plano gratuito para o projeto real).
- **Como organizar os labs (Q-16)?**
  Uma pasta com o nome da ferramenta, que não sobe para o git, onde eu estudo, crio projetos, exercícios etc. Dentro dela, subpastas por tipo: exercícios, projetos, provas. Projeto tem que ser projeto real.
- **Onde ficam os tutores (Q-18)?**
  O tutor é a LLM, ativada por comandos para cada ferramenta ou conteúdo, por exemplo um comando que ativa o tutor de PHP com Laravel, ou só de PHP.
- **Formato do tutor (Q-19)?**
  Se a ferramenta tem tutor próprio, usamos; se não, criamos um para fazer a LLM ser precisa e ensinar o conteúdo corretamente.
- **Um tema do júnior é feito nas duas stacks, e em qual stack fica o J1 (Q-21)?**
  Mudou em 2026-12-03 (R-44): duas trilhas, uma por vez. Primeiro a trilha PHP inteira (PHP puro, depois Laravel), construindo o J1; depois a trilha Node (Node puro, depois Express), refazendo o mesmo J1. O limite de 1 a 3 semanas vale por etapa, e o J1 fica publicado nas duas stacks.
- **Página principal (Q-22)?**
  Um HTML, talvez React, que salva no localStorage e permite exportar quando for preciso. Nela ficam o caderno de anotações, onde estou na estrada do roadmap e os livros de referência. Detalhes (Q-24 a Q-30, sugestões aceitas): React + Vite + TypeScript + Tailwind; a IA escreve a primeira versão; roda na minha máquina (`npm run dev`), sem GitHub Pages na primeira versão; o roadmap como uma linha em serpentina com cor por status, marcador no tema atual, zonas de nível e contador (ver "Visual da página"); estante com status de leitura. Depois (2026-12-03): a etapa abre num modal; a estante separa livros e referências; o que é de lab ou do projeto tem visual blueprint (R-47, R-48).
- **Visual da página (Q-31)?**
  Design inovador e criativo, com animações e modo claro e escuro. A Blueprint com o nó Via ficou ruim e saiu. O que eu quero: uma estrada que começa à esquerda, vai para a direita e desce alternando (linha do tempo em serpentina). Cada ponto é uma etapa, e tem que indicar se já estou no pleno ou no sênior. A estrada é só o conceito: na tela é uma linha, sem desenho (as versões ilustradas ficaram infantis). Ajustes do esboço em aberto (Q-33).
- **Calendário?**
  Não tenho horário fixo. Sem metas por data; só o limite de 1 a 3 semanas por lab.
- **Quais projetos reais? (Q-06)**
  Júnior: J1, estoque e pedidos de uma distribuidora. Pleno e sênior ficam para quando eu chegar nesses níveis, com a pesquisa atualizada. O projeto cresce desde a primeira etapa e tem que impressionar quem recruta.
- **Tema cujo lab estoura o limite (Q-05)?**
  Volta para "a fazer", com o que faltou na nota. Precisa virar "feito" antes de o projeto real do nível ser publicado como pronto.
- **Onde ficam os labs (Q-14)?**
  Na pasta `labs/` dentro do Atlas, listada no `.gitignore`: o agente lê as regras de tutoria do `AGENTS.md` da raiz e nada vai para o GitHub.
- **O que a IA escreve num projeto real (Q-08)?**
  README, CI e configuração de deploy, além dos documentos da Forja. O contrato OpenAPI é meu (desenhar a API faz parte do aprendizado) e a IA revisa. Código e testes continuam meus.
- **Pleno e sênior no mapa (Q-11)?**
  Só temas e fontes; o que praticar em cada tema é definido ao começar o nível.
- **Inglês?**
  Sim, faz parte: nomes e código em inglês sempre; README e commits dos projetos reais em inglês a partir do nível pleno.
- **Ordem das etapas, projeto e prova (2026-12-03)?**
  Cada trilha começa pela linguagem, e só depois vem o framework, que refaz o que fiz na linguagem pura (ex.: banco de dados com PDO em PHP puro, depois o mesmo código em Laravel). O projeto real cresce a cada etapa e é a prova prática; a prova com o tutor é a IA me fazendo perguntas; posso gravar vídeo explicando. Tudo de graça (R-42 a R-46).

## Técnico
| Item | Escolha |
|---|---|
| Linguagem / framework | PHP + Laravel; Node.js + Express (NestJS depois) |
| Front-end | React + Vite, com TypeScript e Tailwind CSS |
| Página principal | React + Vite + TypeScript + Tailwind, local (`npm run dev`); estado no localStorage; exportação em JSON; design próprio com animações e modo claro e escuro; etapa em modal; estante com livros e referências separados; visual blueprint no que é de lab e do projeto |
| Banco de dados | MySQL nos labs de PHP; PostgreSQL nos de Node |
| Hospedagem | Labs locais com Docker; projetos reais publicados, com custo zero (nuvem com plano gratuito no júnior, conferido na hora do deploy; AWS a partir do pleno, só no nível gratuito) |
| Arquitetura | _Não definido: o agente propõe em ADR._ |
| Padrões | _Não definido: o agente propõe em ADR._ |
| Testes | Unitário + integração com banco real (containers), nos labs e nos projetos reais |
| Segurança | OWASP ASVS nível 1 como conteúdo de estudo |
| Modelos por papel | _Automático, conforme orchestration.md._ |
