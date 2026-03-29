import { CheckCircle2, XCircle } from 'lucide-react';

export default function TruthSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          A verdade sobre o Instagram em 2025
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-purple-600/20 blur-[100px] rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=1000&auto=format&fit=crop" 
              alt="Phone showing Instagram" 
              className="relative z-10 rounded-3xl shadow-2xl transform -rotate-6 border border-white/10"
              referrerPolicy="no-referrer"
            />
            {/* CapCut Icon floating */}
            <div className="absolute -left-6 top-1/2 bg-white p-4 rounded-2xl shadow-2xl z-20 transform -rotate-12">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Capcut-logo.svg/1024px-Capcut-logo.svg.png" alt="CapCut" className="w-12 h-12 object-contain" referrerPolicy="no-referrer" />
            </div>
          </div>
          
          <div className="space-y-8">
            <p className="text-xl font-medium">
              No mundo digital atual, a aparência do seu conteúdo é o seu novo cartão de visitas.
            </p>
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
              <p className="font-semibold mb-4">Em poucos segundos, as pessoas decidem se você é uma:</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-blue-400 shrink-0 mt-1" />
                  <span className="text-gray-300">Profissional que merece atenção e respeito</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="text-red-400 shrink-0 mt-1" />
                  <span className="text-gray-300">Ou apenas mais uma conta a ser ignorada no feed</span>
                </li>
              </ul>
            </div>
            
            <div className="space-y-4 text-gray-300">
              <p>
                A boa notícia? Você não precisa de equipamentos caros, experiência em edição ou contratar uma agência caríssima para criar vídeos e conteúdos visualmente impactantes.
              </p>
              <p className="text-xl font-bold text-white">
                Você só precisa de UM DIA junto comigo!
              </p>
              <p>
                É exatamente isso que você acabou de ler: UM DIA é tudo que eu preciso para te ajudar a mudar completamente a percepção que os seus seguidores terão sobre VOCÊ!
              </p>
            </div>
            
            <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.4)] w-full md:w-auto">
              QUERO DOMINAR O MÉTODO
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
