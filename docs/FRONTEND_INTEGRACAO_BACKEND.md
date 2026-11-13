# Integração do frontend com o backend oficial

## Escopo e fontes consultadas

Implementação exclusiva do frontend, baseada no código real dos routers, schemas e services do backend, na documentação `backend/docs/implementation/SoftSkills_Lab_Implementacao.md` e na especificação funcional `backend/docs/specifications/SoftSkills_Lab_V2_Especificacao_Funcional.pdf`.

Apesar do nome do PDF, a versão oficial é **Assessment Version 1**, com 27 questões, nove competências, scoring `v1` e recomendador `v1`. Não há versões paralelas no frontend. Nenhum arquivo do backend, migration, seed, algoritmo, catálogo ou PDF foi alterado. Não foram adicionadas dependências, testes, fixtures ou mocks, nem executadas suítes automatizadas. Nenhum commit ou push foi realizado.

## Arquitetura: antes e depois

Antes, autenticação e avaliação já consumiam a API, mas recomendações, desafio e histórico dependiam de dados demonstrativos e armazenamento local. Havia services sem uso, credenciais mockadas, competências antigas, navegação por `activity.id` e uma rota de desafio sem parâmetro.

Agora:

```text
Telas e componentes
  ├─ AuthContext → authService
  ├─ AssessmentContext → assessmentService
  ├─ Recommendations → recommendationService
  ├─ Challenge → activityService
  └─ Progress → progressService
            ↓
       api.js (Axios único, VITE_API_URL, Bearer, erros)
            ↓
        Backend oficial
```

`useRemoteResource` concentra loading, erro, recarregamento e cancelamento de consultas de recomendações, tentativas e histórico. Não contém regras de negócio. `AssessmentProvider` é remontado ao trocar o usuário, impedindo que a nova conta herde o resultado em memória da anterior.

## Services e contratos reais

| Service | Método e endpoint | Uso |
|---|---|---|
| `authService` | `POST /auth/register` | Cadastro real |
| `authService` | `POST /auth/login` | Obtenção do JWT |
| `authService` | `GET /users/me` | Identidade e restauração da sessão |
| `assessmentService` | `GET /assessments/active` | Perguntas e opções oficiais |
| `assessmentService` | `POST /assessments/start` | Nova sessão |
| `assessmentService` | `GET /assessments/{session_id}` | Retomada da sessão e respostas |
| `assessmentService` | `POST /assessments/{session_id}/responses` | Somente pares `question_id`/`option_id` |
| `assessmentService` | `POST /assessments/{session_id}/complete` | Resultado calculado pelo backend |
| `assessmentService` | `GET /assessments/{session_id}/result` | Recuperação do resultado |
| `recommendationService` | `POST /assessment-results/{result_id}/recommendations` | Gerar ou reutilizar a run |
| `recommendationService` | `POST /recommendation-items/{item_id}/start` | Obter a tentativa a partir do item |
| `activityService` | `GET /activity-attempts/{attempt_id}` | Conteúdo e estado da execução |
| `activityService` | `POST /activity-attempts/{attempt_id}/steps/{step_id}` | Responder uma etapa |
| `activityService` | `POST /activity-attempts/{attempt_id}/complete` | Conclusão de conteúdo com modo explícito |
| `activityService` | `POST /activity-attempts/{attempt_id}/abandon` | Abandono confirmado |
| `progressService` | `GET /activity-attempts` | Histórico agrupado e resumo |

Também foram auditados `GET /assessment-results/{result_id}/recommendations`, `GET /activities` e `GET /activities/{activity_id}`. As telas atuais não precisam duplicar essas consultas: o POST devolve a run existente ou criada; a recomendação traz os metadados da atividade; a tentativa traz seu conteúdo completo. O histórico pode omitir `activity.content`, e o detalhe sempre é buscado ao abrir o desafio.

`PATCH /activity-attempts/{id}/progress` rejeita progresso arbitrário com 409. Não há chamada a esse endpoint no frontend. Também não se pressupõe um endpoint de resultado por `result_id`: o endpoint existente recebe **session_id**.

## Rotas, autenticação e navegação

Públicas: `/`, `/entrar`, `/como-funciona` e fallback `*` para `NotFound`.

Protegidas com `RequireAuth`: `/avaliacao`, `/resultado`, `/recomendacoes`, `/desafio/:attemptId`, `/progresso` e `/perfil`. Sem sessão, redirecionam para `/entrar`, preservando o destino para depois do login. `/login` não é uma rota da aplicação.

A navegação inferior contém Início, Resultado, Atividades, Progresso e Perfil. Resultado e recomendações sem referência disponível exibem estado vazio com ação para fazer a avaliação. O perfil mostra nome/e-mail de `/users/me`, o resultado recuperável neste navegador e acesso ao histórico real, sem inventar histórico de avaliações.

Logout remove JWT, usuário em memória e rascunho da avaliação da conta atual. Os dados reais não são apagados. O interceptor trata 401 de requisições autenticadas e ignora credenciais de uma sessão anterior ao decidir invalidar a sessão atual. Falhas de login são exibidas no formulário. Alteração do token persistido em outra aba também invalida a identidade exibida.

## Avaliação, resultado e nove competências

A quantidade de perguntas é `assessment.questions.length`. Não existe cópia local do questionário nem limite fixo de seis perguntas. O início cria uma sessão; as respostas enviam apenas IDs. Recarregar restaura a sessão pela API e combina seleções locais ainda não enviadas que correspondam às opções válidas. Uma troca de versão entre carregar e iniciar força o carregamento da versão da sessão.

Concluir recebe o `AssessmentResult`. `result.id` é diferente de `result.assessment_id`, que identifica a sessão. Uma nova avaliação preserva o último resultado concluído até existir outro; `assessmentCompleted` distingue a sessão atual da existência de um resultado anterior. Uma falha ao carregar o questionário não deve ocultar o histórico ou resultado já disponível.

As nove barras são geradas a partir de `result.scores`. Nome, percentual, nível e foco vêm da API. `competencies.js` contém somente descrições, nomes de apresentação, rótulos curtos e ícones para criatividade, resolução, pensamento crítico, tempo, estresse, liderança, comunicação, motivação e assertividade. Home usa os mesmos metadados.

O radar Recharts usa os nove scores, domínio de 0 a 100 e rótulos curtos. A altura do container Recharts é explicitamente 320 px, igual à área visual, evitando medição 0×0 quando oculto. É secundário e oculto abaixo de `sm`; as nove barras permanecem disponíveis em qualquer largura. Os nomes longos quebram linha. A interface não recalcula scores, níveis ou prioridade, e explicita que uma prática não altera o resultado daquela avaliação.

## Recomendações e início de atividade

`result_id → POST recommendations → run.items`. A tela preserva a ordem e a prioridade recebidas e exibe competência, motivo, descrição, nível, dificuldade e duração. Não escolhe foco ou atividade, não consulta conclusões locais e não calcula `recommendation_score`.

`items: []` é um resultado válido. A tela informa: “Ainda não há uma atividade disponível para o seu nível nas competências priorizadas.” Não gera atividade substituta.

“Começar atividade” envia **RecommendationItem.id**. A resposta contém **ActivityAttempt.id**, usado em `/desafio/{attempt.id}`. O backend decide se reutiliza uma tentativa aberta. “Continuar” no histórico navega diretamente para o mesmo attempt, sem chamar start novamente.

## Tentativas, renderizadores, etapas e feedback

`Challenge` lê `attemptId` da rota e busca o detalhe real. Status, progresso, atividade, conteúdo e `execution_state` são recebidos da API. Não há rascunho persistido de desafio ou progresso em localStorage.

`ActivityStepRenderer` despacha pelos seis tipos publicados no schema:

| Tipo | Interface | `answer` enviado |
|---|---|---|
| `guided_exercise` | Texto livre | `{ type, text }` |
| `multiple_choice` | Opção única | `{ type, option_id }` |
| `branching_scenario` | Opção única e dependências | `{ type, option_id }` |
| `classification` | Categoria por item | `{ type, assignments: { item_id: option_id } }` |
| `ordering` | Lista com botões subir/descer | `{ type, option_ids: [...] }` |
| `planning` | Espaço/período por item | `{ type, allocations: { item_id: option_id } }` |

Os tipos que compartilham formato usam componentes internos comuns (`ChoiceStep` e `MappingStep`). Opções, itens, categorias, períodos, textos e IDs vêm integralmente do conteúdo. Não há atividades inventadas para exercitar os renderizadores.

`activitySteps.js` interpreta `requires` e as respostas já salvas para visibilidade e habilitação. Dependências não resolvidas permanecem bloqueadas; caminhos excluídos não aparecem. Etapas obrigatórias anteriores pendentes impedem avançar. Essa lógica serve somente à interface; o backend valida todas as submissões e calcula o progresso.

Cada formulário envia `{ answer, reflection? }`. A resposta `{ attempt, step_id, feedback }` substitui o estado oficial, sem incremento otimista. Etapas em `completed_steps` exibem respostas de `execution_state.answers` e ficam bloqueadas. Tentativas concluídas ou abandonadas não permitem edição.

Feedback é exibido somente quando a resposta da API contém mensagens. `feedback: []` não produz caixa vazia. Não há feedback gerado localmente ou por IA. Mensagens da submissão ficam na memória da tela; o GET da tentativa não retorna um histórico de feedback. Recarregar recupera respostas, reflexões e progresso, mas não a mensagem transitória do POST.

`final_reflection`, quando fornecido, é oferecido como texto opcional junto à última etapa visível, após resolver os caminhos condicionais. Ele usa o campo `reflection` da submissão daquela etapa, que o backend suporta. Não existe um endpoint independente de reflexão final; não se oferece edição posterior de uma resposta imutável. Conteúdos futuros com reflexão final separada, caminhos opcionais ou conclusão explícita sem responder a última etapa exigem uma definição adicional de produto/contrato. Os 5 Porquês atuais não possuem esse campo.

## Progresso, conclusão, abandono e histórico

A barra usa diretamente `attempt.progress_percent`. O banner de conclusão depende exclusivamente de `attempt.status === 'completed'`. As cinco etapas dos 5 Porquês concluem automaticamente; não é enviado POST complete nesse fluxo.

O botão “Concluir atividade” existe somente para `completion_mode: 'explicit'`. Pelo schema atual, esse modo aceita exercícios guiados com etapas opcionais. A API continua validando a ação.

Abandono exige confirmação visual, envia POST abandon, atualiza o estado e leva ao histórico. Não apaga respostas nem reabre a tentativa. A consulta posterior permite ver o registro abandonado.

`Progress` consome os grupos `not_started`, `in_progress`, `completed`, `abandoned`, além de `summary.total_started`, `total_completed` e `completion_percentage`. Datas e percentuais vêm do backend. Não se apresenta evolução fictícia de score, meta semanal inventada ou conclusão baseada em checkbox/localStorage.

## Armazenamento restante e limitações

| Armazenamento | Chave | Finalidade |
|---|---|---|
| sessionStorage ou localStorage | `softskills-access-token` | JWT; local apenas com “Lembrar de mim” |
| sessionStorage | `softskills-assessment:{user_id}` | `sessionId`, índice e seleções da avaliação por conta/aba |
| localStorage | `softskills:last_result:{user_id}` | Par `{ resultId, sessionId }` para consultar novamente a API |
| localStorage | `softskills-theme` | Preferência visual preexistente |

O par do resultado permanece no logout para permitir consulta ao voltar com a mesma conta. Não guarda scores ou respostas de práticas e só é usado depois de identificar o usuário pela API. A nova conta não lê a chave da anterior. Uma referência indisponível recebe tratamento de erro; 404 remove a referência inválida. Falha do cache opcional não impede a submissão em andamento, mas limita a recuperação posterior.

Não há endpoint para último resultado nem lista de avaliações do usuário. Outra máquina, outro navegador ou limpeza do armazenamento local impedem recuperar automaticamente o resultado e suas recomendações. O histórico de práticas continua acessível pela API. A evolução futura exigiria, por exemplo, **um novo endpoint autenticado de último resultado** (proposta: `GET /assessment-results/latest`, retornando o resultado e `assessment_id`), e um endpoint paginado separado caso se deseje histórico de avaliações. Esses endpoints **não existem e não foram implementados** nesta tarefa.

Foram removidas as leituras/gravações de usuários/senhas mockados, atividades concluídas, rascunho/checklist do desafio, lembretes e progresso local. Chaves antigas eventualmente presentes em navegadores não são consultadas pelo fluxo oficial; não há migração ou limpeza indiscriminada do armazenamento do usuário.

## Estados de carregamento e erros

Consultas de avaliação, resultado, recomendações, tentativa e histórico possuem loading/erro e recarregamento. Submissões bloqueiam ações concorrentes; avaliação, start e ações da tentativa também usam trava por ref. Respostas tardias não devem repovoar um recurso desmontado. Ações de navegação após start/abandono conferem a sessão que iniciou a chamada.

| Condição | Comportamento |
|---|---|
| 401 autenticado | Remover credencial, invalidar sessão e redirecionar pela proteção |
| 401 login | Mensagem no formulário |
| 404 | Recurso ausente/indisponível para a conta, com recarregamento |
| 409 | Mensagem de domínio conhecida ou orientação para atualizar o estado |
| 400/422 | Conferir os campos/opções e reenviar |
| 5xx | Mensagem genérica, sem stack trace, e nova tentativa |
| Rede indisponível | Erro de conexão; nenhuma substituição por mock |

Erros de ação podem ser corrigidos e reenviados. Atualizar a tentativa restaura o estado do servidor; textos de etapa ainda não enviados podem ser perdidos, conforme aviso da tela. `ErrorBoundary` envolve a aplicação para falhas inesperadas de renderização.

## Validação realizada

Validação da interface com Chrome local controlado por DevTools, API real em `localhost:8017` e frontend em `localhost:5173`, usando a base oficial de desenvolvimento já existente `softskills_official_dev`. Nenhuma migration/seed/reset foi executada. Foram criadas duas contas locais de validação; a primeira gerou duas avaliações e duas tentativas (uma concluída e uma abandonada), e a segunda foi usada para conferir o isolamento. Os registros foram criados pela interface, sem modificar catálogo ou conteúdo. A base antiga do protótipo não foi usada.

- Cadastro, login e `/users/me` funcionaram pela aplicação.
- Primeira avaliação: 27 perguntas respondidas; refresh após a nona retomou na décima. A API retornou nove scores de 0%, nível 1.
- Resultado exibiu nove barras. Em viewport de 390 px, os nomes ficaram legíveis e sem transbordamento horizontal; em 1280 px, o radar exibiu nove eixos.
- A recomendação retornou Desafio: 5 Porquês, prioridade 1 e competência Resolução de Problemas Complexos.
- Start abriu uma rota com attempt ID. As cinco respostas produziram **20 → 40 → 60 → 80 → 100%**, com conclusão automática.
- Refresh após a primeira etapa manteve 20%, texto salvo e campo bloqueado. O conteúdo ativo não possui mensagens de feedback; nenhuma caixa vazia foi exibida.
- Histórico mostrou a tentativa concluída a 100%. Uma segunda prática apareceu em andamento; Continuar manteve exatamente o mesmo attempt ID. Abandono exigiu confirmação e o registro apareceu em Abandonadas.
- Segunda avaliação: 27 perguntas respondidas; nove scores de 66,67%, nível 3. Recomendações vazias foram tratadas como estado normal.
- Recarregar o resultado restaurou os dados via API, preservando `resultId` e `sessionId` distintos na chave da conta.
- Tentativa inexistente retornou 404 e exibiu mensagem amigável.
- API temporariamente parada exibiu erro de conexão. Após reiniciar a API, Tentar novamente recuperou o histórico real.
- Logout removeu o JWT e o rascunho da aba. Acesso direto a `/progresso` sem token redirecionou para `/entrar`.
- Uma credencial inválida em sessionStorage recebeu 401 real, foi removida e retornou à tela de login.
- Uma segunda conta no mesmo navegador exibiu estados vazios em resultado, recomendações e histórico, sem reutilizar dados da primeira.

Apenas **guided_exercise** foi exercitado com atividade real. Os outros cinco tipos estão implementados conforme o schema, mas continuam dependentes de conteúdo ativo para validação funcional. Modo explícito, caminhos condicionais e reflexão final não estão presentes na atividade ativa. 409/422/5xx possuem tratamento implementado e revisado; não foram induzidos por respostas fabricadas.

## Pendências conhecidas

- Endpoint de último resultado para recuperação entre dispositivos e após limpeza do cache.
- Publicação de conteúdo real para validar os cinco tipos ainda inativos; nenhuma atividade foi ativada nesta tarefa.
- Definir contrato de reflexão final independente, caso seja necessária após conclusão.
- Recuperação de senha permanece indisponível; a interface informa essa limitação.
- O build emite aviso de bundle maior que 500 kB. Não impede a compilação; divisão de bundle pode ser avaliada separadamente.

## Inventário de arquivos

### Criados

- `docs/FRONTEND_INTEGRACAO_BACKEND.md`
- `src/components/activities/ActivityStepRenderer.jsx`
- `src/hooks/useRemoteResource.js`
- `src/services/progressService.js`
- `src/services/recommendationService.js`
- `src/utils/activitySteps.js`
- `src/utils/assessmentStorage.js`

### Alterados

- `README.md`
- `src/App.jsx`
- `src/components/common/ErrorBoundary.jsx`
- `src/components/layout/BottomNav.jsx`
- `src/components/layout/Header.jsx`
- `src/components/results/CompetencyBar.jsx`
- `src/components/results/CompetencyRadar.jsx`
- `src/context/AssessmentContext.jsx`
- `src/context/AuthContext.jsx`
- `src/data/competencies.js`
- `src/main.jsx`
- `src/pages/Assessment.jsx`
- `src/pages/Challenge.jsx`
- `src/pages/Home.jsx`
- `src/pages/HowItWorks.jsx`
- `src/pages/Login.jsx`
- `src/pages/Profile.jsx`
- `src/pages/Progress.jsx`
- `src/pages/Recommendations.jsx`
- `src/pages/Results.jsx`
- `src/services/activityService.js`
- `src/services/api.js`
- `src/services/assessmentService.js`
- `src/services/authService.js`

### Removidos

- `src/components/common/ProtectedRoute.jsx`
- `src/context/contextStore.js`
- `src/pages/Register.jsx`
- `src/services/mockMode.js`
- `src/services/progressservice.js`
- `src/services/recommendationservice.js`
- `src/utils/activityReminder.js`
- `src/utils/completedActivities.js`
- `src/utils/validators.js`

Os services com nomes antigos em minúsculas foram substituídos pelas versões `recommendationService.js` e `progressService.js`, com contratos reais. `Register.jsx`, `ProtectedRoute.jsx`, `contextStore.js` e `validators.js` não tinham consumidores no fluxo oficial; suas referências foram conferidas antes da remoção. Os componentes genéricos e recursos visuais sem relação com a integração foram preservados.

## Bugs corrigidos e limpeza

- Rota `/desafio` sem parâmetro, navegação por activity ID e logout para `/login` inexistente.
- Recomendações/desafio/progresso desprotegidos.
- Default de mock e caminhos de services incompatíveis com a API.
- Registro mockado com persistência local de credenciais.
- Competências de personalidade antigas, Home com apenas três competências e textos de seis perguntas.
- Cálculo e conclusão locais de prática, checklist e rascunho persistidos no desafio.
- Histórico demonstrativo, ordenação local de recomendações e seleção local de próxima atividade.
- Confusão entre sessão e resultado e perda da referência do resultado ao iniciar outra avaliação.
- Reutilização potencial de estado entre contas e incompatibilidade entre nova avaliação e resultado anterior.
- Campos e botões de questionário próximos à navegação fixa; margem inferior ajustada.

## Verificações finais

- `npm run lint`: aprovado, sem erros.
- `npm run build`: aprovado; 691 módulos, bundle principal de aproximadamente 613 kB (190 kB gzip). Aviso de tamanho documentado acima.
- `git -c core.whitespace=cr-at-eol diff --check`: aprovado. Os arquivos que já usavam CRLF mantiveram essa convenção; a opção reconhece CRLF como final de linha.
- Comparação SHA-256 de 88 arquivos protegidos, incluindo backend, PDF, configuração e manifests: sem diferenças. `git status` do backend limpo.
- Nenhum teste automatizado foi criado, alterado ou executado. Nenhuma dependência adicionada.
- Nenhum commit/push. A integração está disponível para revisão no diretório do frontend.

A validação funcional cobre o fluxo ativo dos 5 Porquês. A existência de renderizadores para conteúdo ainda inativo não equivale a uma validação com atividades publicadas. Os endpoints atuais foram preservados; os limites de último resultado, feedback transitório e reflexão final estão explicitados neste documento.
