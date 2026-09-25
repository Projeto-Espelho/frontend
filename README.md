# SoftSkills Lab — Frontend

Plataforma de avaliação e desenvolvimento de soft skills. O usuário responde uma avaliação, recebe um diagnóstico das suas competências (Criatividade e Iniciativa, Resolução de Problemas Complexos, Pensamento Crítico e Inovação) e recebe recomendações de atividades práticas para evoluir.

Este frontend é a interface web do projeto, construída como parte do sistema de recomendação persuasiva desenvolvido no âmbito do EMBRAPII Programa Capacitação 4.0 (FURG).

## Stack

- **React** + **Vite**
- **React Router** — navegação entre telas
- **Tailwind CSS v4** — estilização
- **Recharts** — gráfico radar de desempenho nas competências

## Estrutura de pastas

```
src/
├── components/
│   ├── layout/
│   │   └── Header.jsx
│   ├── home/
│   │   └── CompetencyCard.jsx
│   └── results/
│       ├── CompetencyBar.jsx
│       └── CompetencyRadar.jsx
├── pages/
│   ├── Home.jsx          # Página inicial / apresentação
│   ├── Assessment.jsx    # Fluxo da avaliação
│   ├── Results.jsx       # Resultado com barras e radar
│   ├── Recommendations.jsx
│   ├── Challenge.jsx
│   ├── Progress.jsx
│   ├── Profile.jsx
│   ├── HowItWorks.jsx
│   └── Login.jsx
├── App.jsx               # Definição das rotas
└── main.jsx               # Entry point + BrowserRouter
```

## Rotas implementadas

| Rota           | Página     | Descrição                                  |
|----------------|-----------|---------------------------------------------|
| `/`            | Home       | Apresentação da plataforma e CTA inicial     |
| `/avaliacao`   | Assessment | Fluxo de perguntas da avaliação              |
| `/resultado`   | Results    | Diagnóstico das três competências avaliadas  |
| `/recomendacoes` | Recommendations | Atividades recomendadas                  |
| `/desafio`     | Challenge  | Desafio prático de desenvolvimento           |
| `/progresso`   | Progress   | Acompanhamento da evolução                   |
| `/perfil`      | Profile    | Perfil do usuário                            |
| `/como-funciona` | HowItWorks | Etapas da plataforma                       |
| `/entrar`      | Login      | Tela de entrada                              |

As telas usam dados locais enquanto a integração com o backend não está disponível.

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

## Status

🚧 Em desenvolvimento — protótipo de frontend baseado no mockup de 8 telas do SoftSkills Lab.
