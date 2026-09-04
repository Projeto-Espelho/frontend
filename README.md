# SoftSkills Lab — Frontend

Plataforma de avaliação e desenvolvimento de soft skills. O usuário responde uma avaliação, recebe um diagnóstico das suas competências (Criatividade e Iniciativa, Resolução de Problemas Complexos, Pensamento Crítico e Inovação) e recebe recomendações de atividades práticas para evoluir.

Este frontend é a interface web do projeto, construída como parte do sistema de recomendação persuasiva desenvolvido no âmbito do EMBRAPII Programa Capacitação 4.0 (FURG).

## Stack

- **React** + **Vite**
- **React Router** — navegação entre telas
- **Tailwind CSS v4** — estilização
- **Recharts** *(planejado)* — gráfico radar de progresso nas competências

## Estrutura de pastas

```
src/
├── components/
│   ├── layout/
│   │   └── Header.jsx
│   ├── home/
│   │   └── CompetencyCard.jsx
│   └── results/
│       └── CompetencyBar.jsx
├── pages/
│   ├── Home.jsx          # Página inicial / apresentação
│   ├── Assessment.jsx    # Avaliação (mock)
│   └── Results.jsx       # Resultado da avaliação
├── App.jsx               # Definição das rotas
└── main.jsx               # Entry point + BrowserRouter
```

## Rotas implementadas

| Rota           | Página     | Descrição                                  |
|----------------|-----------|---------------------------------------------|
| `/`            | Home       | Apresentação da plataforma e CTA inicial     |
| `/avaliacao`   | Assessment | Fluxo de perguntas da avaliação (mock)       |
| `/resultado`   | Results    | Diagnóstico das três competências avaliadas  |

Próximas telas planejadas: Recomendações, Atividade/Desafio, Meu Progresso, Perfil do Usuário, Sobre/Como funciona.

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
