# SoftSkills Lab — Frontend

Aplicação React + Vite + React Router + Tailwind, integrada à API FastAPI. O fluxo real é cadastro/login → questionário → respostas → resultado. O backend fornece os textos e calcula todas as pontuações, percentuais, níveis e foco.

## Executar

```bash
npm install
npm run dev
```

URL padrão: `http://localhost:5173`. A API usa `http://localhost:8000` por padrão. Para alterar, crie um `.env.local` com `VITE_API_URL` conforme `.env.example` e reinicie o Vite. A origem do frontend deve estar em `CORS_ORIGINS` no backend.

Antes de responder, execute as migrations e o seed no backend:

```bash
cd ../backend
source .venv/bin/activate
alembic upgrade head
python -m app.seed
uvicorn app.main:app --reload
```

Não versione arquivos `.env`. Nenhuma dependência adicional foi necessária no frontend.

## Rotas

| Rota | Uso |
|---|---|
| `/` | Apresentação e início |
| `/entrar` | Login/cadastro pela API |
| `/avaliacao` | Questionário real; exige login |
| `/resultado` | Resultado persistido da sessão; exige login |
| `/perfil` | Identidade real; demais informações demonstrativas; exige login |
| `/recomendacoes`, `/desafio`, `/progresso` | Telas do protótipo, sem algoritmo/persistência nesta fase |
| `/como-funciona` | Apresentação do fluxo |

`src/services/api.js` centraliza Axios, Bearer e erros. `AuthContext` restaura `/users/me`; `AssessmentContext` carrega questionário/sessão, envia IDs e recebe o resultado. Os componentes e a aparência original foram preservados.

O token usa `sessionStorage`, ou `localStorage` quando “Lembrar de mim” é marcado. O rascunho é por usuário e por aba, em `sessionStorage`. Ao recarregar, respostas salvas e resultado são consultados na API. O cache não contém resultados calculados nem pontuação das opções. Ao fechar a aba, o identificador local pode ser perdido; histórico de avaliações ainda não foi implementado.

`src/data/competencies.js` contém somente metadados de apresentação. Perguntas/valores migraram para o seed do backend; `scoreCalculator.js` e a classificação local foram removidos. O progresso visual das perguntas continua sendo calculado na interface.

## Verificação

```bash
npm run lint
npm run build
```

Para o teste manual: acesse `/avaliacao` sem login, cadastre-se, responda as seis perguntas, recarregue durante o fluxo e depois no resultado. Escolher a primeira alternativa em todas as perguntas deve exibir 100% / 83% / 100%, com foco em resolução. “Refazer” inicia uma nova sessão; “Sair” remove a autenticação.

Detalhes dos endpoints, testes de API, arquivos e decisões estão em `../backend/README.md` e `../backend/IMPLEMENTACAO.md`.
