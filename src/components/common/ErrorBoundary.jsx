import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Erro não tratado:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div role="alert" className="min-h-screen bg-white px-8 py-16 text-center">
        <h1 className="text-xl font-bold text-gray-900">Algo deu errado</h1>
        <p className="mt-2 text-sm text-gray-500">
          Ocorreu um erro inesperado. Recarregue para recuperar os dados enviados. Respostas ainda não enviadas podem precisar ser preenchidas novamente.
        </p>
        <button
          onClick={() => window.location.assign('/')}
          className="mt-8 rounded-xl bg-purple-800 px-6 py-3 font-medium text-white hover:bg-purple-900"
        >
          Recarregar o app
        </button>
      </div>
    );
  }
}