import React from 'react';
import { Heart, Stethoscope, Activity, Baby, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from './Header';

export const TargetAudience: React.FC = () => {
  const conditions = [
    {
      title: 'Assimetrias Cranianas (Cabeça Achatada)',
      badge: 'Bebês nos primeiros meses',
      icon: Baby,
      description:
        'Achatamentos na parte posterior ou lateral da cabeça do bebê (Plagiocefalia, Braquicefalia ou Escafocefalia). Quanto mais cedo for feita a avaliação osteopática, melhores e mais rápidos são os resultados.',
      symptoms: [
        'Achatamento visível de um lado da cabeça',
        'Orelhas levemente desalinhadas',
        'Testa mais proeminente de um dos lados',
      ],
      cardBg: 'bg-[#12302B] text-white',
      descColor: 'text-[#F7F6F2]',
      tagBg: 'bg-[#7FB89F]/30 text-[#D9E4A8]',
      iconBg: 'bg-[#7FB89F]/30 text-[#D9E4A8]',
      checkColor: 'text-[#D9E4A8]',
      linkColor: 'text-[#D9E4A8] hover:text-white',
    },
    {
      title: 'Torcicolo Congênito e Preferência Postural',
      badge: 'Recém-nascidos e lactentes',
      icon: Activity,
      description:
        'Bebê que olha sempre para o mesmo lado, tem dificuldade para virar a cabeça ou chora ao ser colocado em determinadas posições de amamentação ou berço.',
      symptoms: [
        'Preferência para mamar em apenas um peito',
        'Dificuldade para girar o pescoço para o outro lado',
        'Tensões musculares palpáveis na região cervical',
      ],
      cardBg: 'bg-white text-[#12302B]',
      descColor: 'text-[#1E4640]',
      tagBg: 'bg-[#1E4640] text-[#D9E4A8]',
      iconBg: 'bg-[#1E4640] text-[#D9E4A8]',
      checkColor: 'text-[#1E4640]',
      linkColor: 'text-[#1E4640] hover:text-[#12302B]',
    },
    {
      title: 'Desconforto e Doenças Respiratórias Infantil',
      badge: 'Bebês e crianças',
      icon: Stethoscope,
      description:
        'Crianças com bronquiolite, asma, pneumonia, rinite, acúmulo de secreção ou "chiado no peito". A fisioterapia respiratória auxilia na desobstrução das vias aéreas e previne internações.',
      symptoms: [
        'Cansaço ao respirar ou respiração rápida',
        'Chiado ou barulho de secreção no peito',
        'Dificuldade para dormir e mamar por causa da congestão',
      ],
      cardBg: 'bg-white text-[#12302B]',
      descColor: 'text-[#1E4640]',
      tagBg: 'bg-[#1E4640] text-[#D9E4A8]',
      iconBg: 'bg-[#1E4640] text-[#D9E4A8]',
      checkColor: 'text-[#1E4640]',
      linkColor: 'text-[#1E4640] hover:text-[#12302B]',
    },
    {
      title: 'Atrasos Motores e Questões Neurológicas',
      badge: 'Desenvolvimento infantil',
      icon: Heart,
      description:
        'Crianças que demoram para sustentar o pescoço, sentar, engatinhar ou andar, além de condições neurológicas como Paralisia Cerebral, Síndrome de Down e Hipotonia.',
      symptoms: [
        'Atraso nos marcos do desenvolvimento motor',
        'Corpinho muito "mole" (hipotonia) ou muito "rígido" (hipertonia)',
        'Dificuldade de equilíbrio, coordenação ou marcha',
      ],
      cardBg: 'bg-[#F7F6F2] text-[#12302B]',
      descColor: 'text-[#1E4640]',
      tagBg: 'bg-[#1E4640] text-[#D9E4A8]',
      iconBg: 'bg-[#1E4640] text-[#D9E4A8]',
      checkColor: 'text-[#1E4640]',
      linkColor: 'text-[#1E4640] hover:text-[#12302B]',
    },
  ];

  return (
    <section id="para-quem-e" className="py-24 sm:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E4640] text-[#D9E4A8] text-xs font-bold uppercase tracking-wider shadow-xs">
            <Sparkles className="w-4 h-4 text-[#D9E4A8]" />
            <span>Indicado para o seu filho</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-[#12302B] tracking-tight">
            Para Quem É o Atendimento do Dr. Rodolfo Amaral?
          </h2>

          <p className="text-base sm:text-lg text-[#1E4640] font-semibold leading-relaxed">
            Se você identifica alguma dessas situações no dia a dia do seu bebê ou da sua criança, saiba que existe um tratamento seguro, comprovado e acolhedor para ajudar.
          </p>
        </div>

        {/* Audience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {conditions.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`p-6 sm:p-8 rounded-3xl border-2 border-[#1E4640]/15 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${item.cardBg}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className={`text-xs font-bold px-3.5 py-1.5 rounded-full ${item.tagBg}`}>
                      {item.badge}
                    </span>
                    <div className={`p-3 rounded-2xl ${item.iconBg}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className={`text-sm sm:text-base leading-relaxed font-medium mb-6 ${item.descColor}`}>
                    {item.description}
                  </p>

                  {/* Common signs */}
                  <div className="space-y-2.5 pt-4 border-t border-current/15">
                    <p className="text-xs font-bold uppercase tracking-wider mb-3">
                      Sinais frequentes para observar:
                    </p>
                    {item.symptoms.map((symptom, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold">
                        <CheckCircle className={`w-4 h-4 ${item.checkColor} shrink-0 mt-0.5`} />
                        <span>{symptom}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 text-sm sm:text-base font-bold transition-colors ${item.linkColor}`}
                  >
                    <span>Agendar avaliação para esta condição</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empathy Box */}
        <div className="mt-14 sm:mt-16 p-6 sm:p-10 rounded-3xl bg-[#12302B] text-white shadow-2xl flex flex-col sm:flex-row items-center gap-6 border-2 border-[#7FB89F]/40">
          <div className="w-14 h-14 rounded-2xl bg-[#7FB89F]/30 text-[#D9E4A8] flex items-center justify-center shrink-0 border border-[#7FB89F]/40">
            <Heart className="w-7 h-7" />
          </div>
          <div className="space-y-1.5 text-center sm:text-left">
            <h4 className="font-bold text-xl text-white">Mãe, sua intuição deve ser ouvida.</h4>
            <p className="text-sm sm:text-base text-[#F7F6F2] font-medium leading-relaxed">
              Não espere os sintomas se intensificarem. A intervenção precoce no desenvolvimento infantil é o caminho mais eficaz para uma recuperação rápida e sem trauma.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

