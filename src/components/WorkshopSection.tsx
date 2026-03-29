export default function WorkshopSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/50 to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-wider">
            WORKSHOP: DOMINE O CAPCUT EM 1 DIA
          </h2>
          <p className="text-xl text-red-400 font-bold flex items-center justify-center gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            27 DE ABRIL - AO VIVO
          </p>
          <p className="text-2xl font-semibold mt-8">
            O QUE VAI ACONTECER DURANTE O WORKSHOP:
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          <div className="relative">
            <div className="absolute -left-8 -top-8 text-8xl font-black text-white/5 select-none">01</div>
            <h3 className="text-xl font-bold mb-4 relative z-10">APRENDA O PODER DA PERCEPÇÃO VISUAL</h3>
            <p className="text-gray-300 mb-4">Sua edição é como sua roupa no digital — pode transmitir autoridade, pode te fazer passar despercebida ou até mesmo te fazer passar vergonha!</p>
            <p className="text-gray-300 mb-4">Por que o visual impacta diretamente na forma como as pessoas enxergam seu Valor Profissional</p>
            <p className="text-gray-300">As características que transformam um perfil comum em um perfil impactante</p>
          </div>
          
          <div className="relative">
            <div className="absolute -left-8 -top-8 text-8xl font-black text-white/5 select-none">02</div>
            <h3 className="text-xl font-bold mb-4 relative z-10">MESTRE AS FERRAMENTAS DO CAPCUT</h3>
            <p className="text-gray-300 mb-4">Configurações avançadas que 90% dos usuários desconhecem</p>
            <p className="text-gray-300 mb-4">Os efeitos de transição que capturam atenção instantaneamente</p>
            <p className="text-gray-300">Como editar vídeos profissionais em poucos minutos (mesmo partindo do zero)</p>
          </div>
          
          <div className="relative">
            <div className="absolute -left-8 -top-8 text-8xl font-black text-white/5 select-none">03</div>
            <h3 className="text-xl font-bold mb-4 relative z-10">DESCUBRA TÉCNICAS QUE CONVERTEM</h3>
            <p className="text-gray-300 mb-4">Como estruturar vídeos que criam conexão e fazem as pessoas sentirem que precisam do que você oferece</p>
            <p className="text-gray-300 mb-4">Como adaptar seu estilo visual ao que funciona no Instagram em 2025</p>
            <p className="text-gray-300">O método que transforma visualizações em clientes reais</p>
          </div>
          
          <div className="relative">
            <div className="absolute -left-8 -top-8 text-8xl font-black text-white/5 select-none">04</div>
            <h3 className="text-xl font-bold mb-4 relative z-10">PRATIQUE EM TEMPO REAL</h3>
            <p className="text-gray-300 mb-4">Veja a edição ao vivo de diferentes formatos de conteúdo</p>
            <p className="text-gray-300 mb-4">Acompanhe, passo a passo, como um vídeo simples pode ser transformado com as ferramentas do CapCut e minhas técnicas secretas</p>
            <p className="text-gray-300">Veja como estruturar uma edição com base em ritmo, enquadramento e destaque visual — e leve esse olhar para o seu conteúdo</p>
          </div>
        </div>
        
        <div className="text-center pt-8">
          <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 px-12 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            QUERO DOMINAR O CAPCUT
          </button>
        </div>
      </div>
    </section>
  );
}
