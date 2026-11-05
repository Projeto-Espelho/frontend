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


# Roteiro de teste no celular e capturas de tela (T44 e T45)

## 1. Abrir o app no celular

1. Computador e celular na **mesma rede Wi-Fi**.
2. Subir o Vite expondo a rede: `npm run dev -- --host`
3. O terminal mostra uma linha `Network: http://192.168.x.x:5173/`. Abra esse endereço no navegador do celular.
4. Se não abrir: liberar a porta 5173 no firewall do computador ou testar com a rede do celular compartilhada (hotspot) para o computador.

Antes de começar, no navegador do celular, abra uma aba anônima (ou limpe os dados do site) para partir do zero.

## 2. Checklist por tela

Marque ✅ ou anote o problema.

| Tela | O que conferir |
|---|---|
| Home (sem avaliação) | Texto legível sem zoom; botão "Iniciar avaliação" grande e fácil de tocar; BottomNav com itens bloqueados |
| Cadastro e Login | Teclado não cobre o botão; campo de e-mail abre teclado de e-mail; mensagens de erro visíveis; login `demo@softskills.com` / `12345678` funciona |
| Avaliação | Barra de progresso; as 5 opções cabem na tela sem rolar; "Próxima" fica desativada sem resposta; fade entre perguntas; "Voltar" na primeira pergunta volta ao início; fechar o navegador no meio e reabrir mantém a pergunta |
| Resultado | Barras e radar cabem na largura; nomes dos fatores não cortam; "Estabilidade emocional" aparece (não "Neuroticismo"); foco principal coerente com a menor barra |
| Recomendações | Atividade do foco vem primeiro; marca "✓ Concluída" aparece depois de concluir |
| Desafio | Checklist marcável; temporizador; reflexão exige 10 a 280 caracteres; teclado não esconde o botão de concluir |
| Progresso | Radar, meta semanal, sequência e linha do tempo sem estourar a largura |
| Perfil | Dados do usuário e "Sair" |
| Home (com avaliação) | Painel pessoal com foco e atalhos; lembrete de inatividade (só após 3 dias sem atividade) |
| Rota inexistente (ex.: `/xyz`) | Página 404 com saída para o início |
| Depois de concluir | "Avaliar" some da BottomNav; abrir `/avaliacao` redireciona para o início |

Casos extras:
- Girar o celular para horizontal: nada quebra.
- Tocar e segurar / rolar rápido não marca opções sem querer.
- Testar em dois navegadores (ex.: Chrome e Safari), se possível.

## 3. Teste rápido de pontuação

1. Responda **Concordo totalmente** em todas. Esperado: resultados medianos nos fatores, porque os itens reversos puxam para baixo.
2. Abra `/resultado?demo=happy`. Esperado: as três barras em 100% (Avançado).
3. Faça de novo respondendo "Concordo totalmente" só nas perguntas de estresse ("Estresso-me facilmente", "Irrito-me facilmente"...). Esperado: Estabilidade emocional baixa e como foco principal.

## 4. Capturas de tela para o relatório e a MPU

Padrão: celular em vertical, sem barra de notificações pessoal, tema claro, conta demo.

| # | Tela | Estado |
|---|---|---|
| 1 | Home | Antes da avaliação |
| 2 | Cadastro ou Login | Preenchido, sem mostrar senha |
| 3 | Avaliação | Pergunta 1 de 24 |
| 4 | Avaliação | Uma pergunta com opção selecionada (ex.: pergunta 12) |
| 5 | Resultado | Barras e foco principal |
| 6 | Resultado | Radar (rolar até ele) |
| 7 | Recomendações | Com a "Sua próxima atividade" destacada |
| 8 | Desafio | Checklist parcialmente marcada |
| 9 | Desafio | Feedback de dificuldade e reforço, após concluir |
| 10 | Progresso | Com pelo menos uma atividade concluída |
| 11 | Home | Painel pessoal, depois da avaliação |

Dica: para a captura 5 a 11 ficarem com dados, faça o fluxo completo e conclua 2 atividades antes de fotografar. Para um resultado variado nos gráficos, não use o caminho feliz (daria 100% em tudo).

Salve as imagens como `01-home.png`, `02-login.png` etc. numa pasta do projeto fora do `src` (ex.: `docs/capturas/`).