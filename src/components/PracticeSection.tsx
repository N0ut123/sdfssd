import { Play } from 'lucide-react';

export default function PracticeSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto space-y-16">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Video placeholders */}
          <div className="aspect-[9/16] bg-gray-800 rounded-3xl relative overflow-hidden group cursor-pointer border border-white/10">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center pl-1 shadow-[0_0_30px_rgba(168,85,247,0.5)] group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-white" fill="currentColor" />
              </div>
            </div>
            <img src="https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=1000&auto=format&fit=crop" alt="Before" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
          </div>
          
          <div className="aspect-[9/16] bg-gray-800 rounded-3xl relative overflow-hidden group cursor-pointer border border-white/10">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center pl-1 shadow-[0_0_30px_rgba(168,85,247,0.5)] group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-white" fill="currentColor" />
              </div>
            </div>
            <img src="https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=1000&auto=format&fit=crop" alt="After" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
          </div>
        </div>
        
        <p className="text-center text-xl text-gray-300 max-w-3xl mx-auto">
          O evento definitivo para você aprender as técnicas de edição que vão elevar a sua presença no Instagram e diferenciar o seu Instagram dos perfis amadores!
        </p>
        
        <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl font-bold uppercase tracking-wider">PRATIQUE EM TEMPO REAL</h3>
            <p className="text-lg">Veja a edição ao vivo de diferentes formatos de conteúdo</p>
            <p className="text-gray-300">
              Acompanhe, passo a passo, como um vídeo simples pode ser transformado com as ferramentas do CapCut e minhas técnicas secretas
            </p>
            <p className="text-gray-300">
              Veja como estruturar uma edição com base em ritmo, enquadramento e destaque visual — e leve esse olhar para o seu conteúdo
            </p>
            <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.4)] w-full md:w-auto mt-4">
              QUERO PARTICIPAR DO WORKSHOP
            </button>
          </div>
          <div className="w-full md:w-1/3 aspect-[3/4] rounded-2xl overflow-hidden border border-white/10">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" alt="Instructor" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>
  );
}
