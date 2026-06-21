export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-brand-50 to-accent-50 py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-accent-600 font-semibold text-sm uppercase tracking-widest mb-4">
          Bem-vindo à PataFeliz
        </p>

        <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 leading-tight mb-6">
          Seu pet merece o melhor cuidado
        </h1>

        <p className="text-lg text-neutral-600 mb-10 max-w-xl mx-auto leading-relaxed">
          Oferecemos serviços completos de banho, tosa, consultas veterinárias e muito
          mais — tudo com amor e dedicação.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contato"
            className="bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-full px-8 py-3 transition-colors"
          >
            Agendar Consulta
          </a>
          <a
            href="#servicos"
            className="border-2 border-brand-500 text-brand-600 hover:bg-brand-50 font-semibold rounded-full px-8 py-3 transition-colors"
          >
            Ver Serviços
          </a>
        </div>
      </div>
    </section>
  );
}
