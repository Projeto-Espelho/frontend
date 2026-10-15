// Cada pergunta pertence a uma competência e cada opção vale de 0 a 3.
// Toda pergunta tem exatamente uma opção de pontuação 3 (scoreCalculator usa MAX_SCORE = 3).
// ATENÇÃO: perguntas provisórias, a substituir pelo instrumento oficial quando for definido.

export const QUESTIONS = [
  {
    id: 1,
    competency: 'resolucao',
    text: 'Você recebeu uma tarefa que nunca realizou e tem pouco tempo para concluí-la. O que você faz primeiro?',
    options: [
      { id: 'a', text: 'Pergunto para alguém da equipe como fazer.', score: 2 },
      { id: 'b', text: 'Analiso rapidamente o que precisa ser feito e faço um plano de ação.', score: 3 },
      { id: 'c', text: 'Adio a tarefa até ter mais informações.', score: 0 },
      { id: 'd', text: 'Começo a fazer sem planejar.', score: 1 },
    ],
  },
  {
    id: 2,
    competency: 'criatividade',
    text: 'Sua equipe está travada em um problema recorrente. Qual é sua reação mais comum?',
    options: [
      { id: 'a', text: 'Sigo o processo padrão, mesmo sabendo das limitações.', score: 0 },
      { id: 'b', text: 'Busco referências de como outros resolveram casos parecidos.', score: 2 },
      { id: 'c', text: 'Espero alguém sugerir algo para então opinar.', score: 1 },
      { id: 'd', text: 'Proponho testar uma abordagem diferente da habitual.', score: 3 },
    ],
  },
  {
    id: 3,
    competency: 'critico',
    text: 'Você recebe um dado que contradiz o que sua equipe acredita. Como age?',
    options: [
      { id: 'a', text: 'Verifico a origem do dado antes de tirar conclusões.', score: 3 },
      { id: 'b', text: 'Aceito o dado como correto e repasso à equipe.', score: 1 },
      { id: 'c', text: 'Ignoro, porque a equipe tem mais experiência.', score: 0 },
      { id: 'd', text: 'Comento informalmente para ver a reação dos outros.', score: 2 },
    ],
  },
  {
    id: 4,
    competency: 'resolucao',
    text: 'Um projeto atrasou por um motivo que ninguém identificou. O que você faz?',
    options: [
      { id: 'a', text: 'Aumento o esforço nas entregas para compensar.', score: 1 },
      { id: 'b', text: 'Espero a próxima reunião para discutir o assunto.', score: 0 },
      { id: 'c', text: 'Mapeio as etapas para encontrar onde o fluxo travou.', score: 3 },
      { id: 'd', text: 'Pergunto aos colegas o que cada um percebeu.', score: 2 },
    ],
  },
  {
    id: 5,
    competency: 'criatividade',
    text: 'Você identifica uma oportunidade de melhoria que ninguém pediu. Como procede?',
    options: [
      { id: 'a', text: 'Comento com um colega para ver se faz sentido.', score: 2 },
      { id: 'b', text: 'Estruturo a ideia e apresento para quem decide.', score: 3 },
      { id: 'c', text: 'Anoto a ideia e deixo para um momento mais oportuno.', score: 1 },
      { id: 'd', text: 'Deixo passar, não é minha responsabilidade.', score: 0 },
    ],
  },
  {
    id: 6,
    competency: 'critico',
    text: 'Ao avaliar duas soluções possíveis, o que mais pesa na sua decisão?',
    options: [
      { id: 'a', text: 'A opinião da pessoa mais experiente do time.', score: 1 },
      { id: 'b', text: 'A que parece mais rápida de executar.', score: 2 },
      { id: 'c', text: 'A que já estamos acostumados a usar.', score: 0 },
      { id: 'd', text: 'Os resultados que cada uma já produziu em situações similares.', score: 3 },
    ],
  },
  {
    id: 7,
    competency: 'resolucao',
    text: 'Um problema depende de várias áreas e ninguém é o responsável por ele. Como você começa?',
    options: [
      { id: 'a', text: 'Reúno as áreas envolvidas e divido o problema em partes, com um responsável para cada uma.', score: 3 },
      { id: 'b', text: 'Espero a gestão definir quem vai cuidar disso.', score: 0 },
      { id: 'c', text: 'Resolvo a parte que me cabe e deixo o resto como está.', score: 1 },
      { id: 'd', text: 'Peço a cada área que me envie sua visão do problema.', score: 2 },
    ],
  },
  {
    id: 8,
    competency: 'criatividade',
    text: 'Você tem uma hora livre e uma ideia para melhorar um processo do seu trabalho. O que faz?',
    options: [
      { id: 'a', text: 'Aguardo uma oportunidade melhor para falar sobre isso.', score: 1 },
      { id: 'b', text: 'Pesquiso se alguém já testou algo parecido.', score: 2 },
      { id: 'c', text: 'Monto um pequeno teste para ver se a ideia funciona.', score: 3 },
      { id: 'd', text: 'Desisto, provavelmente alguém já pensou nisso.', score: 0 },
    ],
  },
  {
    id: 9,
    competency: 'critico',
    text: 'Alguém apresenta uma conclusão convincente, mas sem mostrar de onde vieram os dados. Como você reage?',
    options: [
      { id: 'a', text: 'Aceito, porque a pessoa parece segura do que diz.', score: 0 },
      { id: 'b', text: 'Concordo agora e peço os dados depois.', score: 1 },
      { id: 'c', text: 'Pergunto a opinião de outras pessoas antes de me posicionar.', score: 2 },
      { id: 'd', text: 'Peço a fonte e o raciocínio antes de aceitar a conclusão.', score: 3 },
    ],
  },
  {
    id: 10,
    competency: 'resolucao',
    text: 'Uma solução que funcionou antes não resolve o problema atual. O que você faz?',
    options: [
      { id: 'a', text: 'Insisto na mesma solução com pequenos ajustes.', score: 1 },
      { id: 'b', text: 'Investigo o que mudou no cenário e testo alternativas.', score: 3 },
      { id: 'c', text: 'Passo o problema para outra pessoa.', score: 0 },
      { id: 'd', text: 'Procuro uma solução pronta em outro lugar.', score: 2 },
    ],
  },
  {
    id: 11,
    competency: 'criatividade',
    text: 'Em um brainstorming, a equipe só traz ideias parecidas entre si. O que você faz?',
    options: [
      { id: 'a', text: 'Proponho olhar o problema por outro ângulo, listando ideias fora do comum para depois refiná-las.', score: 3 },
      { id: 'b', text: 'Escolho a ideia que recebeu mais votos.', score: 1 },
      { id: 'c', text: 'Fico em silêncio para não atrapalhar a discussão.', score: 0 },
      { id: 'd', text: 'Sugiro buscar exemplos de outros setores.', score: 2 },
    ],
  },
  {
    id: 12,
    competency: 'critico',
    text: 'Você vê dois relatórios com números diferentes sobre o mesmo tema. O que faz primeiro?',
    options: [
      { id: 'a', text: 'Uso o mais recente.', score: 1 },
      { id: 'b', text: 'Uso o que favorece a minha proposta.', score: 0 },
      { id: 'c', text: 'Comparo como cada um foi calculado para entender a diferença.', score: 3 },
      { id: 'd', text: 'Pergunto qual deles a equipe costuma usar.', score: 2 },
    ],
  },
  {
    id: 13,
    competency: 'resolucao',
    text: 'Você enfrenta um problema grande demais para resolver de uma vez. Qual é sua primeira reação?',
    options: [
      { id: 'a', text: 'Começo pela parte mais fácil para ganhar ritmo.', score: 2 },
      { id: 'b', text: 'Evito o problema até ter mais clareza.', score: 0 },
      { id: 'c', text: 'Peço mais prazo.', score: 1 },
      { id: 'd', text: 'Divido em partes menores e defino a ordem de resolução.', score: 3 },
    ],
  },
  {
    id: 14,
    competency: 'criatividade',
    text: 'Você recebe uma tarefa com liberdade total para escolher como fazer. O que prefere?',
    options: [
      { id: 'a', text: 'Aproveito para testar uma abordagem nova e aviso a equipe sobre o que estou tentando.', score: 3 },
      { id: 'b', text: 'Pergunto como costumam fazer e sigo da mesma forma.', score: 1 },
      { id: 'c', text: 'Escolho o método que eu já domino.', score: 2 },
      { id: 'd', text: 'Peço instruções detalhadas antes de começar.', score: 0 },
    ],
  },
  {
    id: 15,
    competency: 'critico',
    text: 'Uma decisão importante será tomada com base na opinião de uma única pessoa. Qual é sua postura?',
    options: [
      { id: 'a', text: 'Concordo para evitar conflito.', score: 0 },
      { id: 'b', text: 'Sugiro ouvir outras perspectivas e olhar as evidências antes de decidir.', score: 3 },
      { id: 'c', text: 'Deixo claro que discordo, sem propor alternativa.', score: 1 },
      { id: 'd', text: 'Aceito, mas acompanho o resultado depois.', score: 2 },
    ],
  },
  {
    id: 16,
    competency: 'resolucao',
    text: 'Você percebe que um mesmo erro se repete toda semana. O que faz?',
    options: [
      { id: 'a', text: 'Corrijo o erro sempre que ele aparece.', score: 1 },
      { id: 'b', text: 'Aviso o responsável e aguardo.', score: 2 },
      { id: 'c', text: 'Investigo a causa e proponho mudar o processo que gera o erro.', score: 3 },
      { id: 'd', text: 'Considero normal e sigo em frente.', score: 0 },
    ],
  },
  {
    id: 17,
    competency: 'criatividade',
    text: 'Seu projeto precisa se destacar, mas o orçamento é pequeno. Qual é sua abordagem?',
    options: [
      { id: 'a', text: 'Reduzo o escopo para caber no orçamento.', score: 1 },
      { id: 'b', text: 'Peço mais verba antes de continuar.', score: 0 },
      { id: 'c', text: 'Copio o que outros projetos parecidos fizeram.', score: 2 },
      { id: 'd', text: 'Busco soluções alternativas de baixo custo que ofereçam algo diferente.', score: 3 },
    ],
  },
  {
    id: 18,
    competency: 'critico',
    text: 'Um colega justifica um processo dizendo que "sempre foi assim". Como você responde?',
    options: [
      { id: 'a', text: 'Aceito a justificativa.', score: 0 },
      { id: 'b', text: 'Pergunto que resultados o processo traz hoje e se ainda faz sentido.', score: 3 },
      { id: 'c', text: 'Sugiro trocar o processo, mesmo sem dados.', score: 1 },
      { id: 'd', text: 'Pergunto quem criou o processo e por quê.', score: 2 },
    ],
  },
  {
    id: 19,
    competency: 'resolucao',
    text: 'Duas soluções resolvem o problema, mas têm custos e riscos diferentes. O que você faz?',
    options: [
      { id: 'a', text: 'Comparo custo, risco e impacto de cada uma antes de escolher.', score: 3 },
      { id: 'b', text: 'Escolho a mais barata.', score: 1 },
      { id: 'c', text: 'Deixo outra pessoa decidir.', score: 0 },
      { id: 'd', text: 'Escolho a que eu já conheço melhor.', score: 2 },
    ],
  },
  {
    id: 20,
    competency: 'criatividade',
    text: 'Uma ideia sua foi recusada. Qual é sua reação?',
    options: [
      { id: 'a', text: 'Desisto da ideia.', score: 0 },
      { id: 'b', text: 'Insisto da mesma forma, sem mudar nada.', score: 1 },
      { id: 'c', text: 'Aceito a decisão e sigo para outra tarefa.', score: 2 },
      { id: 'd', text: 'Peço feedback, ajusto a ideia e tento de novo em outro formato.', score: 3 },
    ],
  },
  {
    id: 21,
    competency: 'critico',
    text: 'Você precisa aprender algo novo rapidamente. Como avalia se uma fonte é confiável?',
    options: [
      { id: 'a', text: 'Uso a primeira que aparece nas buscas.', score: 0 },
      { id: 'b', text: 'Escolho a que tem mais curtidas ou compartilhamentos.', score: 1 },
      { id: 'c', text: 'Verifico o autor, a data e se outras fontes confirmam a informação.', score: 3 },
      { id: 'd', text: 'Prefiro fontes de instituições conhecidas, sem checar mais nada.', score: 2 },
    ],
  },
  {
    id: 22,
    competency: 'resolucao',
    text: 'No meio de um projeto, o requisito principal muda. O que você faz?',
    options: [
      { id: 'a', text: 'Reavalio o plano, identifico o que muda e ajusto as prioridades com a equipe.', score: 3 },
      { id: 'b', text: 'Continuo com o plano original.', score: 0 },
      { id: 'c', text: 'Refaço tudo do zero.', score: 1 },
      { id: 'd', text: 'Peço instruções sobre como proceder.', score: 2 },
    ],
  },
  {
    id: 23,
    competency: 'criatividade',
    text: 'Você nota que uma tarefa repetitiva poderia ser simplificada. O que faz?',
    options: [
      { id: 'a', text: 'Continuo fazendo do mesmo jeito, porque funciona.', score: 0 },
      { id: 'b', text: 'Testo uma forma de simplificar e mostro o ganho de tempo à equipe.', score: 3 },
      { id: 'c', text: 'Sugiro a ideia a um gestor e aguardo.', score: 2 },
      { id: 'd', text: 'Comento com colegas, sem seguir adiante.', score: 1 },
    ],
  },
  {
    id: 24,
    competency: 'critico',
    text: 'Depois de tomar uma decisão, o resultado não saiu como esperado. Como você reage?',
    options: [
      { id: 'a', text: 'Culpo fatores externos.', score: 0 },
      { id: 'b', text: 'Mantenho a decisão e acompanho mais um tempo para ver se melhora.', score: 2 },
      { id: 'c', text: 'Reviso a decisão, identifico o que levou ao resultado e o que posso aprender.', score: 3 },
      { id: 'd', text: 'Mudo de estratégia imediatamente.', score: 1 },
    ],
  },
];