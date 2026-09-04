export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-4 border-b border-gray-100">
      <div className="flex items-center gap-2">
        <span className="text-purple-600 font-bold text-lg">◈</span>
        <span className="font-semibold text-gray-800">SoftSkills Lab</span>
      </div>

      <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
        <a href="#" className="text-purple-600 font-medium">Início</a>
        <a href="#" className="hover:text-gray-900">Sobre</a>
        <a href="#" className="hover:text-gray-900">Como funciona</a>
        <a href="#" className="hover:text-gray-900">Entrar</a>
      </nav>
    </header>
  );
}