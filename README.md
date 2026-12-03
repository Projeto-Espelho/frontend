# SoftSkills Lab — Frontend

React + Vite + React Router + Tailwind + Recharts, integrado à API FastAPI oficial:

**Cadastro/login → questionário IPIP → traços Big Five e soft skills → recomendações → atividades por etapas → histórico.**

O contrato atual é Assessment Version 1, 50 perguntas com cinco alternativas, cinco `trait_scores`, seis `scores`, quatro níveis e até três recomendações. Scoring e algoritmo usam `v1`. Perguntas, alternativas, resultados, competências, recomendações e etapas são renderizados a partir da API, sem limitar suas listas no frontend.

O backend calcula scores, níveis, foco, seleção de atividades, progresso oficial e conclusão. O frontend apresenta os dados e coleta respostas; não normaliza scores nem substitui respostas da API por mocks.

## Executar localmente

Com as dependências já instaladas:

```bash
npm run dev
```

O Vite usa `http://localhost:5173`. `VITE_API_URL` configura a instância Axios; o padrão é `http://localhost:8000`. Para outro endereço, configure `.env.local` e reinicie o Vite. A origem do frontend precisa estar autorizada em `CORS_ORIGINS` no backend.

O banco local preparado para este contrato é `softskills_ipip_complete_dev`. Na pasta `backend`, inicie explicitamente a API com essa base:

```bash
POSTGRES_DB=softskills_ipip_complete_dev .venv/bin/python -m uvicorn app.main:app --reload --port 8000
```

A variável vale apenas para esse processo; `.env` não foi alterado. Para preparar outro ambiente, consulte a [documentação do backend](../backend/docs/implementation/SoftSkills_Lab_Implementacao.md). A integração não migra bancos nem modifica catálogo. Se a API apontar para uma definição incompatível, recomeçar o questionário não corrige a configuração do servidor. Contas e referências de outro banco não são transferidas automaticamente.

## Rotas e contratos

| Rota | Conteúdo | Acesso |
|---|---|---|
| `/` | Competências ativas de `GET /competencies` | Público |
| `/entrar` | Cadastro/login | Público |
| `/como-funciona` | Explicação do fluxo | Público |
| `/avaliacao` | Perguntas/opções da API e envio de IDs | Autenticado |
| `/resultado` | Seção Big Five separada das soft skills; foco da API | Autenticado |
| `/recomendacoes` | Itens na ordem recebida e início/retomada | Autenticado |
| `/desafio/:attemptId` | Conteúdo, respostas, feedback, reflexão e progresso | Autenticado |
| `/progresso` | Histórico, resumo e atividades distintas por competência | Autenticado |
| `/perfil` | Identidade e referência da avaliação neste navegador | Autenticado |

As seis competências oficiais são Comprometimento, Gestão de Tempo, Gestão de Estresse, Comunicação, Motivação e Assertividade. `competencies.js` contém somente metadados visuais opcionais; não define o foco, os níveis nem a lista recebida da API. Traços de personalidade nunca entram no radar ou nas barras das soft skills.

Os seis renderizadores existentes foram preservados: `guided_exercise`, `multiple_choice`, `branching_scenario`, `classification`, `ordering` e `planning`. As submissões usam `{answer, reflection?}`; progresso/status são substituídos pelo retorno do servidor. `requires` serve apenas para visibilidade/habilitação; validação e conclusão continuam no backend. Ao reabrir uma etapa salva, são exibidos os textos de feedback já publicados no conteúdo da API, sem gerar avaliação local.

## Sessão, retomada e limitações

JWT em sessionStorage, ou localStorage com “Lembrar de mim”. O rascunho da avaliação é separado por conta/aba. Expiração involuntária do login preserva esse rascunho para retomar após autenticar; logout explícito o remove. Referências de resultados guardam apenas `{resultId, sessionId}`; os dados são consultados novamente na API. Respostas e progresso das atividades ficam no backend.

Ainda faltam endpoints de última avaliação em andamento, último resultado e histórico de avaliações por usuário. Outro dispositivo ou a perda das referências locais impede recuperação automática da avaliação; o histórico de atividades continua disponível. Recuperação de senha também não está disponível.

Não há trilhas sequenciais completas nem regras de desbloqueio. A interface apresenta o catálogo e as recomendações disponibilizados pela API. A intenção de entregar duas trilhas — Gestão do Tempo e outra ainda não definida — não foi transformada em filtro, quantidade fixa ou nova atividade. A definição pedagógica permanece com a equipe.

## Validação em 02/12/2026

```bash
npm run lint
npm run build
git -c core.whitespace=cr-at-eol diff --check
```

Lint e build passaram. O build mantém aviso de chunk acima de 500 kB, sem impedir a geração. Não foram criados/modificados testes automatizados nem adicionadas dependências.

A interface foi exercitada no Chrome local com API e PostgreSQL reais: cadastro/login, 50 respostas, retomada/401, cinco traços, seis competências, três recomendações, seis tipos de atividades, feedback após recarregar, reflexões, conclusão e abandono. Na passagem contínua final, o histórico temporário tinha oito conclusões e um abandono; seis atividades distintas foram exercitadas, incluindo os três caminhos de um cenário ramificado. Foram verificados erros reais 400/401/404/409 e falha de rede com nova tentativa, além de conta vazia e isolamento entre usuários. Resultados foram inspecionados em 390 e 1280 px.

Não foi executado um resultado com `items=[]`, um ou dois itens: o catálogo local íntegro produziu três recomendações nos perfis utilizados. Esses estados estão implementados e foram auditados. O modo de conclusão explícita também não estava presente no catálogo real e não foi exercitado. Nenhum retorno foi fabricado para preencher essas lacunas.

Todas as operações de validação ficaram em transação local com rollback. A comparação final de todas as tabelas confirmou o banco idêntico ao estado anterior. Nenhum arquivo do backend foi alterado. Sem commit, push ou merge.

Diagnóstico, contratos, inventário, evidências e tabela de situação: [relatório técnico da integração](docs/FRONTEND_INTEGRACAO_BACKEND.md).
