import { Play, Star } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent to-purple-900/20">
      <div className="max-w-6xl mx-auto space-y-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Resultados reais de quem já aplicou<br />estas técnicas
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Testimonial 1 */}
          <div className="bg-black/40 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm">
            <div className="aspect-video bg-gray-800 relative group cursor-pointer">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center pl-1 shadow-[0_0_30px_rgba(168,85,247,0.5)] group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white" fill="currentColor" />
                </div>
              </div>
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop" alt="Testimonial" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-700 rounded-full overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold">Simão Pereira Da Silva</p>
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-300 italic">
                "Lorem ipsum curabitur ullamcorper cursus pellentesque rhoncus viverra gravida posuere nec non aliquet morbi etiam faucibus molestie vitae a eu nunc porttitor malesuada et ut."
              </p>
            </div>
          </div>
          
          {/* Testimonial 2 */}
          <div className="bg-black/40 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm">
            <div className="aspect-video bg-gray-800 relative group cursor-pointer">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center pl-1 shadow-[0_0_30px_rgba(168,85,247,0.5)] group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white" fill="currentColor" />
                </div>
              </div>
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop" alt="Testimonial" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-700 rounded-full overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold">Emerson Alves</p>
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-300 italic">
                "bibendum nulla tempus accumsan cum aliquam metus tellus duis purus erat aliquet elementum pharetra sagittis libero blandit elementum diam viverra dolor sem"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
