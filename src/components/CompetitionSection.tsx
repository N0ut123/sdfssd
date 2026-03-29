export default function CompetitionSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute right-10 top-1/2 -translate-y-1/2 text-[400px] font-black text-blue-500/5 select-none -z-10 transform -rotate-12">
        &
      </div>
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 z-10">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            O Instagram é uma<br />
            competição visual
          </h2>
          
          <p className="text-xl text-gray-300">
            Se você está criando conteúdo sem dominar a edição de vídeos, é como entrar em uma competição de moda vestindo pijama.
          </p>
          
          <div className="space-y-4">
            <p className="font-bold text-lg">Pense nisso:</p>
            <p className="text-gray-300">Seu perfil é como uma vitrine da sua marca pessoal</p>
            <p className="text-gray-300">Seus vídeos são os produtos expostos nessa vitrine</p>
            <p className="text-gray-300">A edição é a "iluminação" que faz tudo brilhar e atrair atenção</p>
          </div>
          
          <p className="text-xl font-bold">
            Você pode ser a melhor profissional do mundo, mas se sua "vitrine digital" não comunicar isso visualmente, você estará perdendo oportunidades todos os dias.
          </p>
          
          <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.4)] w-full md:w-auto">
            QUERO TRANSFORMAR MINHA VITRINE DIGITAL
          </button>
        </div>
        
        <div className="relative z-10">
          <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" alt="Professional" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>
  );
}
