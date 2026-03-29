import { Scissors, Music, Type, Layers, Wand2, MonitorPlay } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative pt-20 pb-32 px-4 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 z-10">
          <div className="inline-block bg-white text-black font-black italic px-4 py-1 text-sm tracking-wider uppercase transform -skew-x-12">
            DOMINE O CAPCUT
          </div>
          <div className="inline-block bg-purple-600 text-white font-black italic px-4 py-1 text-sm tracking-wider uppercase transform -skew-x-12 ml-2">
            EM APENAS UM DIA
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Transforme a forma<br />
            como as pessoas<br />
            percebem seu Valor<br />
            Profissional
          </h1>
          
          <p className="text-xl text-gray-300 max-w-lg">
            criando vídeos com o mesmo nível de impacto visual das maiores influenciadoras do Instagram.
          </p>
          
          <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            QUERO DOMINAR O CAPCUT
          </button>
        </div>
        
        <div className="relative z-10">
          <div className="relative w-full aspect-square max-w-md mx-auto">
            {/* Main image placeholder */}
            <img 
              src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" 
              alt="Professional editing" 
              className="rounded-2xl object-cover w-full h-full shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating UI Elements */}
            <div className="absolute -left-12 top-1/4 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center gap-2 shadow-xl">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm font-mono">1,200 views</span>
            </div>
            
            <div className="absolute -right-8 bottom-1/3 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 shadow-xl">
              <span className="text-xs font-mono text-purple-400">00:00:00 / 00:00:00</span>
            </div>
            
            {/* Toolbar */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-xl p-4 rounded-2xl border border-white/10 flex gap-6 shadow-2xl">
              <div className="flex flex-col items-center gap-1 text-gray-400 hover:text-white cursor-pointer transition-colors">
                <Scissors size={20} />
                <span className="text-[10px] uppercase">Edit</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-gray-400 hover:text-white cursor-pointer transition-colors">
                <Music size={20} />
                <span className="text-[10px] uppercase">Audio</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-gray-400 hover:text-white cursor-pointer transition-colors">
                <Type size={20} />
                <span className="text-[10px] uppercase">Text</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-gray-400 hover:text-white cursor-pointer transition-colors">
                <Layers size={20} />
                <span className="text-[10px] uppercase">Overlay</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-gray-400 hover:text-white cursor-pointer transition-colors">
                <Wand2 size={20} />
                <span className="text-[10px] uppercase">Effects</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-gray-400 hover:text-white cursor-pointer transition-colors">
                <MonitorPlay size={20} />
                <span className="text-[10px] uppercase">Ratio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
