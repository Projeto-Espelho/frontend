# SoftSkills Lab — Frontend

Plataforma de avaliação e desenvolvimento de soft skills. O usuário responde uma avaliação, recebe um diagnóstico das suas competências (Criatividade, Originalidade e Iniciativa; Resolução de Problemas Complexos; Pensamento Crítico e Inovação) e recebe recomendações de atividades práticas para evoluir.

Este frontend é a interface web do projeto, construída como parte do sistema de recomendação persuasiva desenvolvido no âmbito do EMBRAPII Programa Capacitação 4.0 (FURG).

## Stack

- **React** + **Vite**
- **React Router** — navegação entre telas
- **Tailwind CSS v4** — estilização
- **Recharts** — gráfico radar de desempenho nas competências

## Estrutura de pastas

```
src/
├── assets/                 # Imagens e assets estáticos
├── components/
│   ├── common/             # Button, Card, EmptyState e FormField
│   ├── layout/
│   │   ├── BottomNav.jsx
│   │   ├── Header.jsx
│   │   └── PageWrapper.jsx
│   ├── home/
│   │   └── CompetencyCard.jsx
│   └── results/
│       ├── CompetencyBar.jsx
│       └── CompetencyRadar.jsx
├── context/                # Estado global (avaliação e sessão do usuário)
├── data/                   # Competências e perguntas
├── hooks/                  # Hooks de acesso à avaliação
├── pages/
│   ├── Home.jsx            # Página inicial / apresentação
│   ├── Assessment.jsx      # Fluxo da avaliação
│   ├── Results.jsx         # Resultado com barras e radar
│   ├── Recommendations.jsx # Atividades recomendadas
│   ├── Challenge.jsx       # Desafio prático
│   ├── Progress.jsx        # Evolução do usuário
│   ├── Profile.jsx         # Perfil
│   ├── HowItWorks.jsx      # Etapas da plataforma
│   ├── Login.jsx           # Entrada
│   └── Register.jsx        # Cadastro
├── services/               # Serviços mockados (autenticação, atividades)
├── utils/                  # Cálculo dos resultados
├── App.jsx                 # Definição das rotas
└── main.jsx                # Entry point + BrowserRouter
```

## Rotas implementadas

| Rota | Página | Descrição |
|---|---|---|
| `/` | Home | Apresentação da plataforma e CTA inicial |
| `/avaliacao` | Assessment | Fluxo de perguntas da avaliação |
| `/resultado` | Results | Diagnóstico com barras e radar |
| `/recomendacoes` | Recommendations | Atividades recomendadas |
| `/desafio` | Challenge | Desafio prático de desenvolvimento |
| `/progresso` | Progress | Acompanhamento da evolução |
| `/perfil` | Profile | Perfil do usuário |
| `/como-funciona` | HowItWorks | Etapas da plataforma |
| `/login` e `/entrar` | Login | Entrada com e-mail e senha |
| `/cadastro` | Register | Criação de conta |

Por padrão, autenticação e demais serviços usam dados locais enquanto a integração com o backend não está disponível.

### Autenticação

O login funciona localmente por padrão, sem backend. Para acessar rapidamente, use:

- **E-mail:** `demo@softskills.com`
- **Senha:** `12345678`

Contas criadas pela tela de cadastro também ficam salvas apenas no `localStorage` do navegador.

Para usar a API de autenticação, configure `VITE_API_URL` e defina `VITE_MOCK_AUTH=false`.
Quando `VITE_MOCK_AUTH` não for `false`, as credenciais e contas criadas ficam apenas no
`localStorage` do navegador.

## Como rodar

```bash
npm install
npm run dev
```

O projeto sobe em `http://localhost:5173`.

## Fluxo de branches

- `main` — versão estável
- `dev` — integração das features
- `feature/*` — desenvolvimento de cada tela/funcionalidade

## Acompanhamento de tarefas

O andamento do front-end, com status e data de cada tarefa, está em [`SOFTSKILLS-LAB-FRONTEND.md`](./SOFTSKILLS-LAB-FRONTEND.md).

## Status

🚧 Em desenvolvimento — protótipo frontend com 10 telas e 11 rotas implementadas, dados locais e sem integração com backend.