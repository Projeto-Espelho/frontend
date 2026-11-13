// VITE_MOCK_API=false liga a API real nos serviços de avaliação, atividades,
// recomendações e progresso. O login tem chave própria (VITE_MOCK_AUTH),
// para integrar uma frente de cada vez.
export const USE_MOCK_API = import.meta.env.VITE_MOCK_API !== 'false';