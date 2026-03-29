import { Play } from 'lucide-react';

export default function MarqueeSection() {
  const items = Array(10).fill('DOMINE O CAPCUT EM APENAS UM DIA');

  return (
    <div className="w-full overflow-hidden bg-white py-4 relative flex flex-col gap-2 transform -rotate-2 scale-110 my-12">
      <div className="flex whitespace-nowrap animate-marquee">
        {items.map((text, i) => (
          <div key={i} className="flex items-center gap-4 mx-4">
            <span className="text-black font-black italic text-xl tracking-wider uppercase">
              {text}
            </span>
            <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center">
              <Play className="w-4 h-4 text-black" fill="currentColor" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex whitespace-nowrap animate-marquee" style={{ animationDirection: 'reverse' }}>
        {items.map((text, i) => (
          <div key={i} className="flex items-center gap-4 mx-4">
            <span className="text-black font-black italic text-xl tracking-wider uppercase">
              {text}
            </span>
            <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center">
              <Play className="w-4 h-4 text-black" fill="currentColor" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
