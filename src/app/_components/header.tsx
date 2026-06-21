export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-neutral-200">
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="/" className="text-xl font-bold text-brand-600">
          PataFeliz 🐾
        </a>

        <ul className="hidden sm:flex items-center gap-6 text-sm font-medium text-neutral-700">
          <li>
            <a href="#servicos" className="hover:text-brand-600 transition-colors">
              Serviços
            </a>
          </li>
          <li>
            <a href="#sobre" className="hover:text-brand-600 transition-colors">
              Sobre
            </a>
          </li>
          <li>
            <a href="#contato" className="hover:text-brand-600 transition-colors">
              Contato
            </a>
          </li>
        </ul>

        <a
          href="#contato"
          className="bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-full px-5 py-2 transition-colors"
        >
          Agendar Agora
        </a>
      </nav>
    </header>
  );
}
