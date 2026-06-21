type Servico = {
  emoji: string;
  titulo: string;
  descricao: string;
};

const servicos: Servico[] = [
  {
    emoji: "🛁",
    titulo: "Banho & Tosa",
    descricao: "Cuidados estéticos completos para deixar seu pet limpo, cheiroso e feliz.",
  },
  {
    emoji: "🩺",
    titulo: "Veterinário",
    descricao: "Consultas, vacinas e exames com profissionais experientes e dedicados.",
  },
  {
    emoji: "🏨",
    titulo: "Hotel para Pets",
    descricao: "Hospedagem confortável e segura enquanto você viaja, com monitoramento 24h.",
  },
  {
    emoji: "🛍️",
    titulo: "Pet Shop",
    descricao: "Ração, brinquedos, acessórios e tudo que seu pet precisa em um só lugar.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-neutral-900 mb-4">
          Nossos Serviços
        </h2>
        <p className="text-center text-neutral-600 mb-12 max-w-lg mx-auto">
          Tudo que seu pet precisa em um único lugar, com qualidade e carinho.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicos.map((s) => (
            <div
              key={s.titulo}
              className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200 hover:border-brand-300 hover:shadow-md transition-all"
            >
              <div className="text-4xl mb-4">{s.emoji}</div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">{s.titulo}</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">{s.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
