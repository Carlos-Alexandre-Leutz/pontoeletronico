// Histórico de novidades mostrado no botão "Novidades". Mais recente primeiro.
// A cada mudança que o usuário percebe, acrescente uma entrada no topo (data no formato AAAA-MM-DD).
// tipo: "novo", "melhoria" ou "correcao".
export const CHANGELOG = [
  {
    data: "2026-12-03",
    itens: [
      { tipo: "melhoria", texto: "A permissão para a IA ver o relatório é pedida uma única vez: depois de liberar, a caixa some e fica só um aviso com o botão Revogar." },
      { tipo: "novo", texto: "O chat agora pode ler o seu relatório do mês, se você marcar a opção \"Deixar a IA ver o relatório do mês\". Peça \"melhore o dia 2\" ou \"onde posso melhorar o meu relatório?\" e ele sugere textos novos. O texto só entra na tabela quando você clica em Aplicar, e o valor hora nunca é enviado." },
      { tipo: "novo", texto: "Olhinho ao lado do valor hora e do total: clique para mostrar ou esconder os dois. Eles começam escondidos." },
      { tipo: "melhoria", texto: "O chat agora tem um limite de perguntas por dia para cada pessoa, para que ninguém gaste sozinho o que é de todos. Ele mostra quantas perguntas ainda restam hoje. Quem entra com o Google tem mais perguntas do que quem não entrou." },
      { tipo: "correcao", texto: "O chat voltou a responder: o modelo de IA que ele usava foi descontinuado e foi trocado por outro." },
      { tipo: "melhoria", texto: "Os erros do site passaram a ser registrados com mais detalhes, para corrigirmos mais rápido." },
    ],
  },
  {
    data: "2026-11-25",
    itens: [
      { tipo: "novo", texto: "Conectar a sua IA (Claude, Copilot, ChatGPT...): ela pergunta sobre o seu dia anterior, escreve o texto e, depois da sua aprovação, ele chega aqui como pendente para você aceitar." },
      { tipo: "novo", texto: "Chat de dúvidas, que também escreve a descrição do dia a partir do que você contou." },
      { tipo: "novo", texto: "Botão Sugestão para você contar o que gostaria que o site fizesse." },
      { tipo: "novo", texto: "Página de apresentação antes do login, nome Horômetro, tema escuro, ícone novo e opção de contribuir com Pix." },
      { tipo: "melhoria", texto: "O campo da descrição cresce quando você clica nele, para mostrar o texto inteiro." },
      { tipo: "correcao", texto: "Gerar a conexão com a IA mostra o erro na página quando algo falha, e o painel agora fecha. O botão Copiar do chat só aparece quando há uma descrição pronta." },
    ],
  },
  {
    data: "2026-11-13",
    itens: [
      { tipo: "novo", texto: "Primeira versão do Horômetro: lista dos dias do mês, com descrição e horas de cada um, salva na sua conta Google, com seletor de mês e o botão que baixa o .xlsx da MTP já preenchido." },
      { tipo: "novo", texto: "O valor hora fica salvo só no seu navegador e nunca vai para o servidor, então ninguém sabe quanto o outro ganha." },
      { tipo: "correcao", texto: "O título do e-mail no arquivo usa o mês, o ano e o seu nome, e os totais saem certos em qualquer programa que abrir o .xlsx." },
    ],
  },
  {
    data: "2023-12-22",
    itens: [
      { tipo: "novo", texto: "Primeira versão do Ponto Eletrônico publicada (1.0.0)." },
    ],
  },
];
