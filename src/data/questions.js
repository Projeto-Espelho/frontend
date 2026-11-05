// Forma curta do IPIP de 50 itens (PDF "Especificação dos Requisitos do Protótipo", Tabelas 1, 3 e 4).
// 8 itens por fator, copiados do PDF: Conscienciosidade (Tabela 3), Extroversão (Tabela 1) e Neuroticismo (Tabela 4).
// sourceItem é o número do item DENTRO do fator no PDF (1 a 10), então fator + sourceItem localiza o item na Tabela.
// reverse = true indica chaveamento negativo (a pontuação é invertida: 1<->5, 2<->4).
// Para trocar pelos 50 itens, substitua este catálogo sem alterar o cálculo ou a tela.
//
// Itens do PDF que ficaram de fora desta forma curta:
//   Conscienciosidade: 6 (Sou minucioso(a) no meu trabalho) e 9 (Esqueço de guardar coisas no lugar), por repetirem os itens 2 e 7.
//   Extroversão: 1 (Sou a alma da festa) e 10 (Sou quieto(a) perto de estranhos), os mais presos a festas e a estranhos.
//   Neuroticismo: 4 (repete o item 7 em português) e 6 (repete o item 5).
// Itens do PDF com duas versões no texto ("/"): foi usada uma só, sem a barra (C4, C5, C8, N3).

export const LIKERT_OPTIONS = [
  { id: '1', text: 'Discordo totalmente', score: 1 },
  { id: '2', text: 'Discordo', score: 2 },
  { id: '3', text: 'Nem discordo nem concordo', score: 3 },
  { id: '4', text: 'Concordo', score: 4 },
  { id: '5', text: 'Concordo totalmente', score: 5 },
];

// [fator, sourceItem (nº no PDF dentro do fator), reverse, texto]
// Ordem fixa, alternando os três fatores para não agrupar as perguntas por tema.
const ITEMS = [
  ['conscienciosidade', 1, false, 'Estou sempre preparado(a).'],
  ['extroversao', 2, false, 'Sinto-me à vontade perto de pessoas.'],
  ['neuroticismo', 1, false, 'Estresso-me facilmente.'],

  ['conscienciosidade', 7, true, 'Deixo minhas coisas espalhadas.'],
  ['extroversao', 6, true, 'Não falo muito.'],
  ['neuroticismo', 9, true, 'Sou calmo(a) na maior parte do tempo.'],

  ['conscienciosidade', 2, false, 'Presto atenção aos detalhes.'],
  ['extroversao', 3, false, 'Inicio conversas.'],
  ['neuroticismo', 2, false, 'Preocupo-me com as coisas.'],

  ['conscienciosidade', 3, false, 'Faço as tarefas imediatamente.'],
  ['extroversao', 7, true, 'Mantenho-me em segundo plano.'],
  ['neuroticismo', 3, false, 'Perturbo-me facilmente.'],

  ['conscienciosidade', 8, true, 'Desorganizo as coisas e faço bagunça.'],
  ['extroversao', 4, false, 'Converso com muitas pessoas em festas.'],
  ['neuroticismo', 5, false, 'Mudo muito de humor.'],

  ['conscienciosidade', 4, false, 'Gosto de ordem e organização.'],
  ['extroversao', 8, true, 'Tenho pouco a dizer.'],
  ['neuroticismo', 10, true, 'Raramente me sinto triste ou desanimado(a).'],

  ['conscienciosidade', 10, true, 'Esquivo-me dos meus deveres.'],
  ['extroversao', 5, false, 'Não me importo de ser o centro das atenções.'],
  ['neuroticismo', 7, false, 'Irrito-me facilmente.'],

  ['conscienciosidade', 5, false, 'Sigo uma rotina ou cronograma.'],
  ['extroversao', 9, true, 'Não gosto de chamar a atenção para mim.'],
  ['neuroticismo', 8, false, 'Frequentemente me sinto triste.'],
];

export const QUESTIONS = ITEMS.map(([factor, sourceItem, reverse, text], index) => ({
  id: index + 1,
  sourceItem,
  factor,
  reverse,
  text,
  options: LIKERT_OPTIONS,
}));