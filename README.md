# SoftSkills Lab — Frontend

React + Vite + React Router + Tailwind + Recharts, integrado à API FastAPI oficial. Fluxo: cadastro/login → avaliação dinâmica de 27 questões → resultado com nove competências → recomendações → atividade por etapas → histórico.

O backend calcula scores, níveis, prioridades, progresso e conclusão. Não há fallback para mocks.

## Executar

Com as dependências instaladas:

```bash
npm run dev
```

Use `npm install` apenas quando necessário. Acesse `http://localhost:5173`. `VITE_API_URL`, exemplificado em `.env.example`, configura a única instância Axios; o padrão é `http://localhost:8000`. Para outra API, configure `.env.local` e reinicie o Vite. A origem do frontend precisa estar autorizada no backend.

A API deve usar uma base já preparada para a avaliação oficial: Assessment Version 1, 27 questões e nove competências. Consulte a [documentação do backend](../backend/docs/implementation/SoftSkills_Lab_Implementacao.md) para preparar seu ambiente. A integração do frontend não migra nem altera bancos, seeds ou catálogo. A base antiga do protótipo não é compatível com a avaliação oficial.

Neste ambiente local, o banco oficial preparado é `softskills_official_dev`. O `.env` do backend ainda aponta para `softskills`, a base antiga. Em outro terminal, na pasta `backend`, inicie explicitamente:

```bash
POSTGRES_DB=softskills_official_dev .venv/bin/python -m uvicorn app.main:app --reload --port 8000
```

Se já houver uma API na porta 8000, encerre-a antes com `Ctrl+C`. Um 409 com detalhe `Official assessment requires exactly the 27 official questions` indica um questionário incompatível no banco consultado; tentar novamente ou limpar o rascunho não corrige o catálogo. Após trocar de banco, entre novamente e cadastre a conta se ela existir apenas na base antiga. A troca não migra nem apaga contas ou histórico.

## Rotas

| Rota | Conteúdo | Acesso |
|---|---|---|
| `/` | Apresentação das nove competências | Público |
| `/entrar` | Cadastro e login | Público |
| `/como-funciona` | Apresentação do fluxo | Público |
| `/avaliacao` | Questionário e envio de IDs | Autenticado |
| `/resultado` | Scores e foco retornados pela API | Autenticado |
| `/recomendacoes` | RecommendationRun real, inclusive estado vazio | Autenticado |
| `/desafio/:attemptId` | Execução da tentativa, respostas e progresso | Autenticado |
| `/progresso` | Histórico real de tentativas | Autenticado |
| `/perfil` | Identidade real e acesso à avaliação | Autenticado |
| `*` | Página não encontrada | Público |

## Verificação

```bash
npm run lint
npm run build
```

Não foram criados nem executados testes automatizados nesta integração. A validação funcional foi feita na interface com Chrome local e API real. O fluxo ativo dos 5 Porquês usa cinco etapas, e o progresso vem integralmente do backend.

## Persistência e limitações

O JWT permanece em `sessionStorage` ou em `localStorage` com “Lembrar de mim”. A avaliação em andamento usa cache por usuário e por aba. Apenas os identificadores da última avaliação concluída ficam em `softskills:last_result:{user_id}`; os scores são consultados novamente na API. Respostas e progresso de atividades são persistidos exclusivamente no backend.

Ainda não há endpoint de último resultado/histórico de avaliações. Outro dispositivo ou a limpeza do armazenamento local impedem recuperar automaticamente o resultado, mas não apagam o histórico de atividades. Apenas os 5 Porquês possuem conteúdo ativo; os outros cinco renderizadores seguem o contrato e aguardam atividades publicadas.

Arquitetura, contratos, alterações, validações e pendências: [relatório completo da integração](docs/FRONTEND_INTEGRACAO_BACKEND.md).
