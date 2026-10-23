# SoftSkills Lab — Frontend: Tarefas e Histórico

Arquivo de acompanhamento do que foi feito e do que falta no frontend.
**Criado em:** 04/10/2026 · **Última revisão:** 15/10/2026

> **Como atualizar:** ao mudar o status de uma tarefa, troque o status e a data na coluna "Atualizada em" daquela linha (formato `DD/MM/AAAA`) e adicione uma linha no **Histórico** no final. Datas de 04/10/2026 nas tarefas já concluídas são o ponto de partida deste arquivo, não necessariamente o dia em que foram feitas.

**Legenda de status:** ✅ Feito · 🔄 Em andamento · ⬜ A fazer · ⏸️ Depende de outra pessoa

---

## 1. Já feito

| ID | Tarefa | Status | Atualizada em | Observação |
|---|---|---|---|---|
| T01 | Setup do projeto (React, Vite, React Router, Tailwind v4) | ✅ | 04/10/2026 | |
| T02 | Tela Home | ✅ | 04/10/2026 | |
| T03 | Questionário dinâmico com barra de progresso e bloqueio sem resposta | ✅ | 04/10/2026 | 24 itens situacionais em quatro seções neutras |
| T04 | Tela de Resultado (nível por competência + foco principal + estado vazio + refazer) | ✅ | 04/10/2026 | Cálculo local, temporário |
| T05 | `AssessmentContext` com autosave no localStorage | ✅ | 04/10/2026 | |
| T06 | Ajuste mobile-first (container, botões largos, BottomNav com itens bloqueados) | ✅ | 04/10/2026 | |
| T07 | Telas de Recomendações, Desafio, Progresso e "Como funciona" | ✅ | 04/10/2026 | Dados mockados |
| T08 | Login e Cadastro com validação (mock) | ✅ | 12/10/2026 | `Login.jsx`, `Register.jsx`, `AuthContext`, `authService` (mock) |
| T09 | Branches `main`, `dev`, `feature/frontend-softskills-lab` | ✅ | 04/10/2026 | |
| T11 | Gráfico radar (Recharts) no Resultado | ✅ | 12/10/2026 | Falta ligar no Progresso (ver T24) |
| T12 | Tela de Perfil (dados, histórico de avaliações, logout) | ✅ | 04/10/2026 | Histórico mostra só a avaliação atual; edição de perfil depende do backend |
| T26 | Reiniciar a avaliação ao iniciar de novo depois de concluída | ✅ | 04/10/2026 | Home faz o reset |
| T42 | Componentes comuns (`Button`, `Card`, `EmptyState`, `FormField`) | ✅ | 12/10/2026 | |
| T47 | Resolver rotas duplicadas `/login` e `/entrar` (mesma tela) | ✅ | 13/10/2026 | `/entrar` redireciona para `/login` |
---

## 2. A fazer — Prioridade alta

| ID | Tarefa | Status | Atualizada em | Observação |
|---|---|---|---|---|
| T10 | Completar o banco de perguntas | ✅ | 23/10/2026 | 24 itens em escala Likert 1–5, derivados de três fatores do IPIP e preparados para expansão ao banco de 50 itens |
| T13 | Proteger rotas (redirecionar para `/login`) e esconder BottomNav em login/cadastro | ✅ | 13/10/2026 | `ProtectedRoute` protege as rotas autenticadas; `BottomNav` oculto em login/cadastro |
| T14 | Atualizar cards no Trello (03, 07, 09, 11, 14, 15, 17) | 🔄 | 12/10/2026 | Cards `[Mobile]` criados; faltam marcar itens de interface nos cards numerados |


---

## 3. A fazer — Ciclo de prática (depois do questionário)

| ID | Tarefa | Status | Atualizada em | Observação |
|---|---|---|---|---|
| T20 | Destacar "Sua próxima atividade" em Recomendações, com o motivo (`reason`) | ✅ | 13/10/2026 | Recomendações usa `activityService`; rota `/desafio/:id` |
| T21 | Desafio: checklist de passos marcável e temporizador | ✅ | 13/10/2026 | Atividade carregada por ID; rascunho manual no `localStorage`; temporizador opcional |
| T22 | Desafio: campo de reflexão curta ao concluir | ✅ | 13/10/2026 | Reflexão obrigatória de 10 a 280 caracteres |
| T23 | Feedback de dificuldade (fácil/ok/difícil) + reforço + próxima atividade sugerida | ✅ | 13/10/2026 | Feedback, reforço contextual e próxima atividade sugerida após conclusão |
| T24 | Progresso: radar, meta semanal, sequência e linha do tempo de evolução | ✅ | 13/10/2026 | Dados reais via `softskills-completed` no localStorage |
| T25 | Home como painel pessoal para quem já tem resultado | ✅ | 16/10/2026 | Exibe foco, desempenho, atividades e atalhos para resultado, recomendações e progresso |
| T27 | Lembretes e estímulos (aviso dentro do app) | ⬜ | 12/10/2026 | Corresponde ao CARD 18 |

---

## 4. A fazer — Base para integração com a API

| ID | Tarefa | Status | Atualizada em | Observação |
|---|---|---|---|---|
| T30 | Documento de contrato JSON (login, perguntas, resultado, recomendações, erros) | 🔄 | 16/10/2026 | Rascunho em `contrato-api-softskills.md`; aguardando confirmação do Davi |
| T31 | Completar `services/` com assinaturas iguais às da API | 🔄 | 12/10/2026 | Já existem `authService` e `activityService` (mock); faltam avaliação, recomendação e progresso |
| T32 | Refatorar contextos para consumir `services/` | ⬜ | 04/10/2026 | |
| T33 | Estados de loading e erro padronizados em todas as telas | ✅ | 16/10/2026 | Componentes reutilizáveis aplicados à Avaliação e ao Resultado |
| T34 | Renomear "competência" para "dimensão" (alinhar com o backend) | ⬜ | 04/10/2026 | Decidir junto com a lista oficial de competências |
| T35 | Configurar `api.js` (Axios, `VITE_API_URL`, token no header) | ⏸️ | 04/10/2026 | Depende do JWT do backend |
| T36 | Integrar cadastro e login com a API | ⏸️ | 04/10/2026 | Card: [Mobile] Integrar cadastro e login com API |
| T37 | Integrar fluxo de avaliação com a API e remover `scoreCalculator.js` | ⏸️ | 04/10/2026 | Depende do instrumento definido |
| T38 | Confirmar com a equipe o que são as "Dicas" (não há endpoint no backend) | ⬜ | 04/10/2026 | |
| T48 | Decidir a lista oficial de competências (3 atuais x 6 do PDF de parâmetros) | ⏸️ | 12/10/2026 | Decisão do grupo; afeta perguntas, pontuação e telas |

---

## 5. A fazer — Acabamento

| ID | Tarefa | Status | Atualizada em | Observação |
|---|---|---|---|---|
| T40 | Página 404 e Error Boundary | ⬜ | 04/10/2026 | |
| T41 | Transição suave entre perguntas | ⬜ | 04/10/2026 | |
| T43 | Revisão de acessibilidade (contraste, teclado, `aria-label`, `role="radiogroup"`) | ⬜ | 04/10/2026 | |
| T44 | Testar no celular real | ⬜ | 04/10/2026 | |
| T45 | Capturas de tela em tamanho de celular (para relatório e MPU) | ⬜ | 04/10/2026 | |
| T46 | Atualizar o README principal (como rodar, variáveis de ambiente, estrutura) | ✅ | 15/10/2026 | Rotas, estrutura e variáveis de ambiente documentadas |

---

## 6. Fora do escopo por enquanto

Dark mode, compartilhamento em redes sociais, exportação em PDF, badges e confetti. Retomar só depois que o fluxo principal estiver integrado.

---

## 7. Histórico de alterações

| Data | Alteração |
|---|---|
| 04/10/2026 | Arquivo criado com o levantamento inicial das tarefas |
| 04/10/2026 | T26 concluída: Home reinicia a avaliação ao iniciar novamente após conclusão |
| 04/10/2026 | T11 parcial: radar aplicado na tela de Resultado |
| 04/10/2026 | T12 concluída: tela de Perfil com dados do usuário, estado da avaliação e logout |
| 04/10/2026 | Corrigida vulnerabilidade em brace-expansion (npm audit fix) |
| 12/10/2026 | Cards do front-end criados no Trello (`[Mobile]`) |
| 12/10/2026 | Revisão geral a partir do resumo do código: T08, T11 e T42 concluídas; T10, T31, T33 e T46 em andamento; criadas T27, T47 e T48 |
| 13/10/2026 | T47 concluída: `/entrar` redireciona para `/login`. Login integrado ao `AuthContext`; build e lint corrigidos; code-splitting por rota |
| 13/10/2026 | T13 concluída: ProtectedRoute, BottomNav oculto em login/cadastro |
| 13/10/2026 | T20 concluída: Recomendações usa activityService e destaca a próxima atividade; rota /desafio/:id |
| 13/10/2026 | T21 concluída: Desafio carrega atividade por id, checklist marcável com rascunho e temporizador opcional |
| 13/10/2026 | T22 e T23 concluídas: reflexão obrigatória, feedback de dificuldade, mensagem de reforço e próxima atividade sugerida (sem persistência até a T24) |
| 13/10/2026 | T24 concluída: Progresso com radar, meta semanal, sequência e linha do tempo; atividades concluídas persistidas no localStorage |
| 15/10/2026 | Fluxo de autenticação preparado para mock ou API; rotas protegidas; cadastro, login e documentação atualizados |
| 15/10/2026 | Perguntas ampliadas; desafio com checklist, temporizador, reflexão e dificuldade; recomendações e progresso com persistência local |
| 16/10/2026 | T25 concluída: Home transformada em painel para quem já tem resultado; T33 concluída: estados de loading e erro padronizados em Avaliação e Resultado |
