import React from 'react';
import { Award, UserCheck, Heart, Clock, Sparkles, CheckCircle2 } from 'lucide-react';

export const Differentials: React.FC = () => {
  const differentials = [
    {
      icon: UserCheck,
      title: 'Atendimento 100% Exclusivo e Individualizado',
      description:
        'Não realizamos atendimentos simultâneos. Toda a atenção do Dr. Rodolfo é direcionada exclusivamente ao seu filho durante o horário agendado.',
      tag: 'Cuidado Único',
      bgColor: 'bg-[#12302B]',
      textColor: 'text-white',
      descColor: 'text-[#F7F6F2]',
      tagBg: 'bg-[#7FB89F]/30 text-[#D9E4A8]',
      iconBg: 'bg-[#7FB89F]/30',
    },
    {
      icon: Award,
      title: '16 Anos de Experiência e Prática Clínica',
      description:
        'A tranquilidade de colocar a saúde do seu bebê nas mãos de um profissional com mais de uma década e meia dedicada exclusivamente ao público infantil.',
      tag: 'Autoridade',
      bgColor: 'bg-white',
      textColor: 'text-[#12302B]',
      descColor: 'text-[#1E4640]',
      tagBg: 'bg-[#1E4640] text-[#D9E4A8]',
      iconBg: 'bg-[#1E4640]',
    },
    {
      icon: Heart,
      title: 'Abordagem Humanizada e Lúdica',
      description:
        'Tratamento suave que respeita o ritmo emocional da criança. Usamos estímulos adequados à idade para que cada sessão seja um momento seguro.',
      tag: 'Acolhimento',
      bgColor: 'bg-white',
      textColor: 'text-[#12302B]',
      descColor: 'text-[#1E4640]',
      tagBg: 'bg-[#1E4640] text-[#D9E4A8]',
      iconBg: 'bg-[#1E4640]',
    },
    {
      icon: Clock,
      title: 'Acompanhamento Próximo e Orientação aos Pais',
      description:
        'Você não sai do consultório com dúvidas. O Dr. Rodolfo orienta sobre posturas em casa, cuidados diários e acompanha cada evolução de perto.',
      tag: 'Parceria Familiar',
      bgColor: 'bg-white',
      textColor: 'text-[#12302B]',
      descColor: 'text-[#1E4640]',
      tagBg: 'bg-[#1E4640] text-[#D9E4A8]',
      iconBg: 'bg-[#1E4640]',
    },
  ];

  return (
    <section id="diferenciais" className="py-24 sm:py-32 bg-[#F7F6F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E4640] text-[#D9E4A8] text-xs font-bold uppercase tracking-wider shadow-xs">
            <Sparkles className="w-4 h-4 text-[#D9E4A8]" />
            <span>Por que nos escolher</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-[#12302B] tracking-tight">
            O Valor do Cuidado Especializado para Quem Você Mais Ama
          </h2>

          <p className="text-base sm:text-lg text-[#1E4640] font-semibold leading-relaxed">
            Quando se trata da saúde do seu filho, o que importa é a <strong className="text-[#12302B] font-bold underline decoration-[#8FAE6E]">segurança da técnica</strong>, a <strong className="text-[#12302B] font-bold underline decoration-[#8FAE6E]">qualidade da escuta</strong> e o <strong className="text-[#12302B] font-bold underline decoration-[#8FAE6E]">resultado efetivo</strong>.
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {differentials.map((diff, index) => {
            const Icon = diff.icon;
            return (
              <div
                key={index}
                className={`p-6 sm:p-8 rounded-3xl border-2 border-[#1E4640]/15 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${diff.bgColor}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className={`p-3.5 rounded-2xl ${diff.iconBg} text-white`}>
                      <Icon className="w-6 h-6 text-[#D9E4A8]" />
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${diff.tagBg}`}>
                      {diff.tag}
                    </span>
                  </div>

                  <h3 className={`text-xl font-bold mb-3 leading-snug ${diff.textColor}`}>
                    {diff.title}
                  </h3>

                  <p className={`text-sm sm:text-base leading-relaxed font-medium ${diff.descColor}`}>
                    {diff.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-current/15 flex items-center gap-2 text-xs sm:text-sm font-bold">
                  <CheckCircle2 className={`w-4 h-4 ${diff.textColor === 'text-white' ? 'text-[#D9E4A8]' : 'text-[#1E4640]'}`} />
                  <span className={diff.textColor}>Excelência comprovada</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Commitment Banner */}
        <div className="mt-14 sm:mt-16 p-6 sm:p-10 rounded-3xl bg-[#12302B] text-[#F7F6F2] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-[#7FB89F]/40">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-extrabold text-xl sm:text-2xl text-white">Compromisso com o Desenvolvimento Infantil</h3>
            <p className="text-sm sm:text-base text-[#F7F6F2] font-medium max-w-2xl">
              Cada sessão é planejada com rigor científico e executada com o afeto que o seu filho merece.
            </p>
          </div>
          <a
            href="https://wa.me/5537998264390?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20atendimento%20do%20Dr.%20Rodolfo."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#D9E4A8] hover:bg-[#cbe089] text-[#12302B] font-bold text-base shrink-0 shadow-lg hover:shadow-xl transition-all duration-200 text-center"
          >
            Conversar no WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
};

