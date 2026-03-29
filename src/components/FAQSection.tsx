import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Preciso ter experiência prévia com edição de vídeo?',
    answer: 'Não! O workshop foi desenhado tanto para iniciantes absolutos quanto para quem já tem alguma noção mas quer profissionalizar seus vídeos.'
  },
  {
    question: 'Como acesso o evento ao vivo?',
    answer: 'Você receberá o link de acesso exclusivo por e-mail e no grupo de WhatsApp dos alunos.'
  },
  {
    question: 'E se eu não conseguir acompanhar o evento ao vivo?',
    answer: 'Sem problemas! Você terá acesso às gravações completas por 6 meses após o evento para assistir quando quiser e quantas vezes desejar.'
  },
  {
    question: 'Isso funciona para o meu nicho específico?',
    answer: 'Sim! As técnicas ensinadas são universais e podem ser aplicadas em qualquer nicho, desde moda e beleza até serviços profissionais e produtos físicos.'
  },
  {
    question: 'Caso me arrependa, posso solicitar reembolso?',
    answer: 'Sim, você tem 7 dias de garantia incondicional. Se achar que o conteúdo não é para você, devolvemos 100% do seu dinheiro.'
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(2);

  return (
    <section className="py-24 px-4">
      <div className="max-w-3xl mx-auto space-y-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Perguntas Frequentes
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-purple-900/20 shadow-[0_0_20px_rgba(168,85,247,0.1)]' : 'bg-black/40 hover:bg-black/60'}`}
            >
              <button 
                className={`w-full text-left px-6 py-4 flex justify-between items-center font-semibold transition-colors ${openIndex === index ? 'text-white' : 'text-gray-300'}`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                {faq.question}
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-purple-400' : 'text-gray-500'}`} />
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-40 pb-4 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-gray-400 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
