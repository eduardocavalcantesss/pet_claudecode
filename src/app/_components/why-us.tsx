type Destaque = {
  emoji: string;
  titulo: string;
  descricao: string;
};

const destaques: Destaque[] = [
  {
    emoji: "⭐",
    titulo: "+10 anos de experiência",
    descricao: "Uma década cuidando de pets com responsabilidade, amor e muita dedicação.",
  },
  {
    emoji: "❤️",
    titulo: "Cuidado personalizado",
    descricao: "Tratamos cada animal como único, com atenção individual e carinhosa.",
  },
  {
    emoji: "📍",
    titulo: "Localização conveniente",
    descricao: "No coração do bairro, de fácil acesso e com estacionamento gratuito.",
  },
];

export default function WhyUs() {
  return (
    <section id="sobre" className="py-20 px-6 bg-brand-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-neutral-900 mb-4">
          Por que nos escolher?
        </h2>
        <p className="text-center text-neutral-600 mb-12 max-w-lg mx-auto">
          Confiança e qualidade em cada atendimento. Seu pet está em boas mãos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destaques.map((d) => (
            <div key={d.titulo} className="text-center">
              <div className="text-5xl mb-4">{d.emoji}</div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">{d.titulo}</h3>
              <p className="text-neutral-600 leading-relaxed">{d.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
