export default function Footer() {
  return (
    <footer id="contato" className="bg-neutral-900 text-neutral-100 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <p className="text-xl font-bold text-white mb-1">PataFeliz 🐾</p>
            <p className="text-neutral-400 text-sm">Cuidando do seu melhor amigo com amor.</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider mb-3">
              Links
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-neutral-400">
              <li>
                <a href="#servicos" className="hover:text-white transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider mb-3">
              Contato
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-neutral-400">
              <li>📞 (11) 9999-9999</li>
              <li>📧 contato@patafeliz.com.br</li>
              <li>📍 Rua dos Pets, 42 — São Paulo, SP</li>
            </ul>
          </div>
        </div>

        <hr className="border-neutral-700 my-8" />

        <p className="text-center text-neutral-500 text-sm">
          © 2024 PataFeliz. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
