export default function FooterSection() {
  return (
    <footer className="py-12 px-4 border-t border-white/10 bg-black/80">
      <div className="max-w-6xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <p className="text-xl font-medium uppercase tracking-wider">
            VOCÊ ESTÁ A APENAS UM CLIQUE DE TER UM PERFIL COM O<br />
            MESMO BRILHO DAS MAIORES CONTAS DO INSTAGRAM.
          </p>
          
          <button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            GARANTIR MINHA VAGA AGORA
          </button>
        </div>
        
        <div className="pt-12 border-t border-white/10">
          <p className="text-sm text-gray-500 uppercase tracking-widest">
            CAROL CANTELLI | © Copyright 2025
          </p>
        </div>
      </div>
    </footer>
  );
}
