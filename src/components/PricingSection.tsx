import { CheckCircle2 } from 'lucide-react';

export default function PricingSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Não deixe que<br />
            um perfil amador<br />
            destrua a sua<br />
            imagem<br />
            profissional.
          </h2>
          
          <p className="text-xl text-gray-300">
            Aprenda a usar o CapCut para transformar seu conteúdo em uma ferramenta poderosa para atrair novos clientes, aumentar a sua percepção de valor e ter o reconhecimento que você merece!
          </p>
        </div>
        
        <div className="bg-black/60 border border-purple-500/30 rounded-3xl p-8 md:p-12 backdrop-blur-xl shadow-[0_0_50px_rgba(168,85,247,0.15)] relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-[80px] -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] -z-10" />
          
          <div className="text-center space-y-8">
            <div className="inline-flex items-center justify-center gap-2 bg-white text-black font-black italic px-4 py-1 text-sm tracking-wider uppercase transform -skew-x-12">
              <span>DOMINE O CAPCUT</span>
              <span className="bg-purple-600 text-white px-2 py-0.5">EM APENAS UM DIA</span>
            </div>
            
            <div className="space-y-2">
              <p className="font-bold text-xl">Garanta sua vaga com<br />condições especiais</p>
              <p className="text-gray-400">Valor do lote promocional:</p>
            </div>
            
            <div className="flex items-start justify-center gap-2 text-purple-400">
              <span className="text-2xl font-bold mt-2">R$</span>
              <span className="text-7xl font-black tracking-tighter">147</span>
              <span className="text-2xl font-bold mt-2">,00</span>
            </div>
            
            <p className="text-gray-400">ou 2X <span className="font-bold text-white">R$73,50</span> à vista</p>
            
            <p className="text-red-400 font-bold">
              O investimento aumentará para <span className="line-through">R$217,00</span>
            </p>
            
            <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.4)] w-full">
              QUERO DOMINAR O CAPCUT
            </button>
            
            <div className="flex justify-center gap-4 pt-4 opacity-50 grayscale">
              {/* Payment icons placeholders */}
              <div className="w-8 h-5 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">VISA</div>
              <div className="w-8 h-5 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">MC</div>
              <div className="w-8 h-5 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">PIX</div>
              <div className="w-8 h-5 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">BOLETO</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
