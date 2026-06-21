type Depoimento = {
  nome: string;
  pet: string;
  texto: string;
  avaliacao: number;
};

const depoimentos: Depoimento[] = [
  {
    nome: "Ana Paula",
    pet: "Golden Retriever",
    texto:
      "Meu cachorro fica super feliz toda vez que vai à PataFeliz! A equipe é incrível e ele volta sempre limpinho e animado.",
    avaliacao: 5,
  },
  {
    nome: "Carlos Mendes",
    pet: "Gato Persa",
    texto:
      "Deixei minha gatinha no hotel durante as férias e fui atualizado com fotos todos os dias. Voltou super bem cuidada!",
    avaliacao: 5,
  },
  {
    nome: "Fernanda Lima",
    pet: "Shih Tzu",
    texto:
      "Melhor petshop da região! Atendimento veterinário de qualidade e preço justo. Recomendo demais para todos os tutores.",
    avaliacao: 5,
  },
];

function Estrelas({ quantidade }: { quantidade: number }) {
  return (
    <div className="flex gap-1 mb-3">
      {Array.from({ length: quantidade }).map((_, i) => (
        <span key={i} className="text-yellow-400 text-lg">
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 px-6 bg-brand-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-neutral-900 mb-4">
          O que nossos clientes dizem
        </h2>
        <p className="text-center text-neutral-600 mb-12 max-w-lg mx-auto">
          Mais de 500 tutores confiam na PataFeliz para cuidar dos seus pets.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {depoimentos.map((d) => (
            <div
              key={d.nome}
              className="bg-white rounded-2xl p-8 border border-neutral-100 shadow-sm"
            >
              <Estrelas quantidade={d.avaliacao} />
              <p className="text-neutral-700 leading-relaxed mb-6 italic">
                &ldquo;{d.texto}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-sm">
                  {d.nome[0]}
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 text-sm">{d.nome}</p>
                  <p className="text-neutral-500 text-xs">Tutor(a) de {d.pet}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
