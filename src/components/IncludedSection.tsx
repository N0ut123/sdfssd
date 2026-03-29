import { Video } from 'lucide-react';

export default function IncludedSection() {
  return (
    <section className="py-24 px-4 bg-black/50">
      <div className="max-w-6xl mx-auto space-y-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center">
          O que está incluído:
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-purple-900/20 border border-purple-500/30 p-8 rounded-2xl backdrop-blur-sm hover:bg-purple-900/30 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center border border-purple-500/50">
                  <Video className="text-purple-400" />
                </div>
                <h3 className="font-bold">Transmissão do Workshop<br />ao Vivo</h3>
              </div>
              <p className="text-sm text-gray-300">
                Participe do treinamento em tempo real, faça amizades e tire suas dúvidas com a Carol ao vivo!
              </p>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[4, 5].map((item) => (
            <div key={item} className="bg-purple-900/20 border border-purple-500/30 p-8 rounded-2xl backdrop-blur-sm hover:bg-purple-900/30 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center border border-purple-500/50">
                  <Video className="text-purple-400" />
                </div>
                <h3 className="font-bold">Transmissão do Workshop<br />ao Vivo</h3>
              </div>
              <p className="text-sm text-gray-300">
                Participe do treinamento em tempo real, faça amizades e tire suas dúvidas com a Carol ao vivo!
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
