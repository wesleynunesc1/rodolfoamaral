import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';
import { FAQItem } from '../types';
import { WHATSAPP_URL } from './Header';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqItems: FAQItem[] = [
    {
      question: 'Meu filho tem torcicolo ou cabecinha achatada. Isso tem solução sem cirurgia ou capacete?',
      answer:
        'Sim! A grande maioria dos casos de assimetria craniana (plagiocefalia e braquicefalia) e torcicolo congênito responde perfeitamente à fisioterapia e osteopatia pediátrica, sem necessidade de capacete ou procedimentos invasivos — especialmente quando o tratamento é iniciado nos primeiros meses de vida (até os 6 meses, as suturas do crânio são extremamente maleáveis).',
    },
    {
      question: 'Com qual idade o bebê pode começar a fisioterapia respiratória ou osteopatia?',
      answer:
        'A partir dos primeiros dias de vida! Não há idade mínima. A osteopatia pediátrica é adaptada para recém-nascidos com técnicas extremamente gentis (pressões do peso de um toque de dedo). A fisioterapia respiratória também pode ser feita desde o nascimento para aliviar crises de secreção e desconforto brônquico.',
    },
    {
      question: 'Quantas sessões são necessárias para ver evolução no meu filho?',
      answer:
        'Cada criança é única, mas em geral, os pais relatam melhoras perceptíveis já nas primeiras 2 a 3 sessões (como relaxamento do pescoço, melhora na amamentação ou alívio do chiado respiratório). Durante a primeira avaliação, o Dr. Rodolfo apresentará um plano terapêutico com a estimativa de sessões necessárias para o caso do seu filho.',
    },
    {
      question: 'Como funciona a primeira consulta e avaliação?',
      answer:
        'A primeira consulta dura cerca de 60 minutos e é dividida em três momentos: 1) Escuta detalhada da história da gestação, parto e rotina da criança com os pais; 2) Avaliação física minuciosa do tônus, mobilidade articular, formato craniano e padrão respiratório; 3) Aplicação das primeiras condutas terapêuticas e orientação para os pais realizarem em casa.',
    },
    {
      question: 'Onde fica localizado o atendimento do Dr. Rodolfo Amaral?',
      answer:
        'O atendimento presencial é realizado em consultório preparado com toda a estrutura e higienização necessária para acolher bebês e crianças com conforto. Entre em contato via WhatsApp pelo (37) 99826-4390 para conferir o endereço exato e agendar o melhor horário para a sua família.',
    },
    {
      question: 'Vocês atendem por plano de saúde / convênio?',
      answer:
        'O atendimento do Dr. Rodolfo é estritamente particular e exclusivo, o que garante tempo integral e sem pressa dedicado à sua criança. Fornecemos recibo médico e relatório detalhado completo para que você possa solicitar o reembolso integral ou parcial junto ao seu plano de saúde.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 bg-[#F7F6F2] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E4640] text-[#D9E4A8] text-xs font-bold uppercase tracking-wider shadow-xs">
            <HelpCircle className="w-4 h-4 text-[#D9E4A8]" />
            <span>Tire Suas Dúvidas</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-[#12302B] tracking-tight">
            Perguntas Frequentes de Mães e Pais
          </h2>

          <p className="text-base sm:text-lg text-[#1E4640] font-semibold leading-relaxed">
            Respostas claras e transparentes para dar a segurança de que você e seu filho precisam.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 sm:space-y-5">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border-2 transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#12302B] bg-white shadow-lg'
                    : 'border-[#1E4640]/15 bg-white hover:border-[#1E4640]/40'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#12302B] cursor-pointer focus:outline-none"
                >
                  <span className="leading-snug">{item.question}</span>
                  <div
                    className={`p-2.5 rounded-full transition-transform duration-200 shrink-0 ${
                      isOpen ? 'bg-[#12302B] text-[#D9E4A8] rotate-180' : 'bg-[#1E4640] text-[#D9E4A8]'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-[#1E4640] leading-relaxed font-medium border-t border-[#1E4640]/15 pt-4 animate-in fade-in duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unanswered Question CTA */}
        <div className="mt-14 sm:mt-16 text-center bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#1E4640]/15 space-y-4 shadow-sm">
          <p className="text-base sm:text-lg font-bold text-[#12302B]">
            Ainda tem alguma dúvida específica sobre o caso do seu filho?
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#12302B] hover:bg-[#0d231f] text-[#F7F6F2] font-bold text-sm sm:text-base shadow-lg transition-all duration-200 text-center"
          >
            <MessageCircle className="w-5 h-5 text-[#D9E4A8] shrink-0" />
            <span>Falar diretamente com o Dr. Rodolfo no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};

