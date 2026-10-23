// Formato curto configurável baseado no IPIP de 50 itens descrito no PDF.
// sourceItem identifica o item de origem no banco completo; reverse indica chaveamento negativo.
// Para trocar pelos 50 itens, substitua este catálogo sem alterar o cálculo ou a tela.

export const LIKERT_OPTIONS = [
  { id: '1', text: 'Discordo totalmente', score: 1 },
  { id: '2', text: 'Discordo', score: 2 },
  { id: '3', text: 'Nem discordo nem concordo', score: 3 },
  { id: '4', text: 'Concordo', score: 4 },
  { id: '5', text: 'Concordo totalmente', score: 5 },
];

const ITEMS = [
  ['conscienciosidade', 1, false, 'Costumo manter minhas coisas organizadas.'],
  ['extroversao', 2, false, 'Sinto-me à vontade quando estou perto de outras pessoas.'],
  ['neuroticismo', 3, false, 'Preocupo-me com facilidade.'],
  ['conscienciosidade', 4, true, 'Deixo minhas tarefas para a última hora.'],
  ['extroversao', 5, false, 'Inicio conversas com pessoas que não conheço.'],
  ['neuroticismo', 6, true, 'Raramente me sinto ansioso.'],
  ['conscienciosidade', 7, false, 'Presto atenção aos detalhes.'],
  ['extroversao', 8, true, 'Prefiro ficar em segundo plano.'],
  ['neuroticismo', 9, false, 'Meu humor muda facilmente.'],
  ['conscienciosidade', 10, false, 'Sigo um plano para alcançar meus objetivos.'],
  ['extroversao', 11, false, 'Gosto de conversar em situações sociais.'],
  ['neuroticismo', 12, true, 'Consigo permanecer calmo em situações difíceis.'],
  ['conscienciosidade', 13, true, 'Tenho dificuldade para começar tarefas.'],
  ['extroversao', 14, false, 'Gosto de estar no centro das atenções.'],
  ['neuroticismo', 15, false, 'Fico tenso quando preciso lidar com imprevistos.'],
  ['conscienciosidade', 16, false, 'Termino o que começo.'],
  ['extroversao', 17, true, 'Falo pouco quando estou em grupo.'],
  ['neuroticismo', 18, true, 'Sinto-me emocionalmente estável na maior parte do tempo.'],
  ['conscienciosidade', 19, false, 'Cumpro os compromissos que assumo.'],
  ['extroversao', 20, false, 'Tenho facilidade para conhecer pessoas novas.'],
  ['neuroticismo', 21, false, 'Fico perturbado quando algo sai diferente do planejado.'],
  ['conscienciosidade', 22, true, 'Às vezes ignoro tarefas importantes.'],
  ['extroversao', 23, true, 'Não gosto de chamar atenção para mim.'],
  ['neuroticismo', 24, true, 'Raramente me sinto triste ou desanimado.'],
];

export const QUESTIONS = ITEMS.map(([factor, sourceItem, reverse, text], index) => ({
  id: index + 1,
  sourceItem,
  factor,
  reverse,
  text,
  options: LIKERT_OPTIONS,
}));
