import { Crown, Fingerprint, Eye } from 'lucide-react';

export default function SecretSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent to-purple-900/20">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold">
          O segredo que ninguém te conta<br />sobre os perfis de sucesso
        </h2>
        
        <p className="text-xl text-gray-300">
          As contas que mais se destacam no Instagram não têm necessariamente o melhor conteúdo, elas têm o conteúdo visualmente mais impactante! O Instagram é uma plataforma essencialmente visual antes de ser informativa.
        </p>
        
        <p className="font-semibold text-lg">
          As grandes influenciadoras sabem disso e por isso investem tanto na aparência dos seus vídeos. Elas entendem que:
        </p>
        
        <div className="grid md:grid-cols-3 gap-6 pt-8">
          <div className="bg-black/40 border border-white/10 p-8 rounded-2xl backdrop-blur-sm flex flex-col items-center gap-4">
            <Crown className="w-8 h-8 text-purple-400" />
            <h3 className="font-bold">Vídeos profissionais</h3>
            <p className="text-sm text-gray-400">Autoridade instantânea</p>
          </div>
          
          <div className="bg-black/40 border border-white/10 p-8 rounded-2xl backdrop-blur-sm flex flex-col items-center gap-4">
            <Fingerprint className="w-8 h-8 text-blue-400" />
            <h3 className="font-bold">Estética consistente</h3>
            <p className="text-sm text-gray-400">Reconhecimento da marca</p>
          </div>
          
          <div className="bg-black/40 border border-white/10 p-8 rounded-2xl backdrop-blur-sm flex flex-col items-center gap-4">
            <Eye className="w-8 h-8 text-purple-400" />
            <h3 className="font-bold">Vídeos profissionais</h3>
            <p className="text-sm text-gray-400">Autoridade instantânea</p>
          </div>
        </div>
        
        <div className="pt-12 space-y-4">
          <p className="text-gray-300">
            Eu posso te ajudar a alcançar esses 3 elementos essenciais para o crescimento da sua marca, tudo que você precisa é do seu celular, alguns aplicativos e UM dia junto comigo!
          </p>
          <p className="font-bold text-xl">Absolutamente mais NADA!</p>
        </div>
      </div>
    </section>
  );
}
