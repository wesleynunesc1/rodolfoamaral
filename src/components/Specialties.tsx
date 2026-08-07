import React, { useState } from 'react';
import { Activity, Stethoscope, Heart, Check, ArrowRight, Sparkles, ChevronRight, Info } from 'lucide-react';
import { WHATSAPP_URL } from './Header';

export const Specialties: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'neuro' | 'osteo' | 'resp'>('neuro');

  const specialtiesData = {
    neuro: {
      id: 'neuro',
      title: 'Neuropediatria e Estimulação Motora',
      subtitle: 'Desenvolvimento motor, equilíbrio e autonomia nos marcos da infância',
      icon: Activity,
      description:
        'A Fisioterapia Neuropediátrica atua no estímulo do sistema nervoso central e periférico do bebê e da criança. Através de técnicas neuroevolutivas científicas (como o Conceito Neuroevolutivo Bobath), estimulamos os circuitos cerebrais para que a criança ganhe controle do tronco, equilíbrio, força e coordenação.',
      benefits: [
        'Estimulação do ganho de marcos motores (rolar, sentar, engatinhar e andar)',
        'Melhora da postura, tônus muscular e coordenação motora fina e ampla',
        'Prevenção de deformidades e contraturas articulares',
        'Tratamento especializado para Paralisia Cerebral, Síndrome de Down e Mielomeningocele',
      ],
      forWhom: 'Crianças com atraso no desenvolvimento motor, alterações de tônus (hipotonia/hipertonia) ou diagnósticos neurológicos.',
      duration: '45 a 60 minutos por sessão',
      tagColor: 'bg-[#1E4640] text-[#D9E4A8]',
    },
    osteo: {
      id: 'osteo',
      title: 'Osteopatia Pediátrica',
      subtitle: 'Alívio de tensões, torcicolo e harmonização das assimetrias cranianas',
      icon: Heart,
      description:
        'A Osteopatia Pediátrica utiliza toques extremamente suaves e precisos para liberar restrições de mobilidade nas suturas do crânio, coluna e vísceras do bebê. É um tratamento indolor e relaxante, focado na causa raiz de desconfortos comuns nos primeiros meses de vida.',
      benefits: [
        'Correção de assimetrias cranianas (Plagiocefalia, Braquicefalia)',
        'Tratamento eficaz para Torcicolo Congênito e preferência postural',
        'Alívio de tensões que causam irritabilidade, cólicas e dificuldades no sono',
        'Melhora da pega na amamentação travada por tensões na mandíbula ou pescoço',
      ],
      forWhom: 'Recém-nascidos e bebês com cabecinha achatada, torcicolo, choro sem causa aparente ou refluxo.',
      duration: '45 a 60 minutos por sessão',
      tagColor: 'bg-[#1E4640] text-[#D9E4A8]',
    },
    resp: {
      id: 'resp',
      title: 'Fisioterapia Respiratória Pediátrica',
      subtitle: 'Desobstrução brônquica, higiene pulmonar e alívio do desconforto',
      icon: Stethoscope,
      description:
        'Focada na remoção segura de secreções acumuladas nas vias aéreas superiores e inferiores do bebê. Utilizamos técnicas manuais de reexpansão e desobstrução (sem aspiração dolorosa quando possível), devolvendo o padrão respiratório confortável para que a criança possa mamar, brincar e dormir com tranquilidade.',
      benefits: [
        'Desobstrução brônquica e liberação de catarro das vias aéreas',
        'Redução imediata do cansaço respiratório e do chiado no peito',
        'Prevenção de complicações pulmonares e internações hospitalares',
        'Orientações práticas aos pais sobre lavagem nasal e inalação correta',
      ],
      forWhom: 'Bebês e crianças com bronquiolite, pneumonia, asma, gripes fortes ou congestão persistente.',
      duration: '40 a 50 minutos por sessão',
      tagColor: 'bg-[#1E4640] text-[#D9E4A8]',
    },
  };

  const current = specialtiesData[activeTab];

  return (
    <section id="especialidades" className="py-24 sm:py-32 bg-[#F7F6F2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E4640] text-[#D9E4A8] text-xs font-bold uppercase tracking-wider shadow-xs">
            <Sparkles className="w-4 h-4 text-[#D9E4A8]" />
            <span>Nossos Serviços Especializados</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-[#12302B] tracking-tight">
            Especialidades Médicas de Excelência Pediátrica
          </h2>

          <p className="text-base sm:text-lg text-[#1E4640] font-semibold leading-relaxed">
            Conheça as três grandes áreas de atuação do Dr. Rodolfo Amaral e entenda como cada uma pode ajudar o seu filho.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab('neuro')}
            className={`flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer ${
              activeTab === 'neuro'
                ? 'bg-[#12302B] text-[#F7F6F2] shadow-xl border-2 border-[#12302B] scale-102'
                : 'bg-white text-[#12302B] hover:bg-[#F7F6F2] border-2 border-[#1E4640]/20'
            }`}
          >
            <Activity className="w-5 h-5 text-[#8FAE6E] shrink-0" />
            <span>1. Neuropediatria</span>
          </button>

          <button
            onClick={() => setActiveTab('osteo')}
            className={`flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer ${
              activeTab === 'osteo'
                ? 'bg-[#12302B] text-[#F7F6F2] shadow-xl border-2 border-[#12302B] scale-102'
                : 'bg-white text-[#12302B] hover:bg-[#F7F6F2] border-2 border-[#1E4640]/20'
            }`}
          >
            <Heart className="w-5 h-5 text-[#8FAE6E] shrink-0" />
            <span>2. Osteopatia Pediátrica</span>
          </button>

          <button
            onClick={() => setActiveTab('resp')}
            className={`flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer ${
              activeTab === 'resp'
                ? 'bg-[#12302B] text-[#F7F6F2] shadow-xl border-2 border-[#12302B] scale-102'
                : 'bg-white text-[#12302B] hover:bg-[#F7F6F2] border-2 border-[#1E4640]/20'
            }`}
          >
            <Stethoscope className="w-5 h-5 text-[#8FAE6E] shrink-0" />
            <span>3. Fisioterapia Respiratória</span>
          </button>
        </div>

        {/* Tab Content Block */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#1E4640]/15 shadow-xl transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Title & Overview */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-block">
                <span className={`text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full ${current.tagColor}`}>
                  Atendimento Fisioterapêutico
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#12302B]">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base font-bold text-[#1E4640] leading-snug">
                {current.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#1E4640] leading-relaxed font-medium">
                {current.description}
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F6F2] border-2 border-[#1E4640]/15 flex items-start gap-3.5 text-xs sm:text-sm text-[#12302B]">
                <Info className="w-5 h-5 text-[#1E4640] shrink-0 mt-0.5" />
                <div>
                  <strong className="font-bold block text-[#12302B] mb-1">Para quem é indicado:</strong>
                  <span className="font-semibold">{current.forWhom}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Key Benefits */}
            <div className="lg:col-span-6 space-y-6 bg-[#F7F6F2] p-6 sm:p-8 rounded-2xl border-2 border-[#1E4640]/15">
              <h4 className="font-bold text-lg text-[#12302B] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#1E4640]" />
                <span>Principais Benefícios do Tratamento:</span>
              </h4>

              <ul className="space-y-3.5">
                {current.benefits.map((benefit, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3 text-xs sm:text-sm font-semibold text-[#12302B]">
                    <div className="p-1 rounded-full bg-[#1E4640] text-[#D9E4A8] shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-5 border-t border-[#1E4640]/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="text-xs sm:text-sm font-semibold text-[#12302B]">
                  Duração média: <span className="text-[#1E4640] font-bold">{current.duration}</span>
                </div>

                <a
                  href={`${WHATSAPP_URL}&text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20${encodeURIComponent(
                    current.title
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#12302B] hover:bg-[#0d231f] text-[#F7F6F2] font-bold text-xs sm:text-sm shadow-md transition-all duration-200 text-center"
                >
                  <span>Agendar esta Especialidade</span>
                  <ChevronRight className="w-4 h-4 text-[#D9E4A8] shrink-0" />
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

