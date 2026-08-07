import React from 'react';
import { MessageCircle, ShieldCheck, Award, Heart, CheckCircle2, ArrowDown } from 'lucide-react';
import { WHATSAPP_URL } from './Header';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#F7F6F2]">
      {/* Organic Leaf Background Accents */}
      <div className="absolute top-10 left-[-5%] w-72 h-72 bg-[#7FB89F]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-[-5%] w-96 h-96 bg-[#8FAE6E]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-6 sm:space-y-8">
          
          {/* Trust Seal Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E4640] text-[#D9E4A8] text-xs sm:text-sm font-extrabold tracking-wide shadow-sm animate-fade-in">
            <Award className="w-4 h-4 text-[#D9E4A8]" />
            <span>16 Anos de Experiência em Fisioterapia Pediátrica</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#12302B] leading-[1.15] tracking-tight max-w-4xl">
            16 anos cuidando do desenvolvimento motor e respiratório de crianças com a <span className="underline decoration-[#7FB89F] decoration-wavy decoration-2 underline-offset-4">atenção que elas merecem</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg md:text-xl text-[#1E4640] font-medium leading-relaxed max-w-3xl">
            Atendimento altamente especializado em <strong className="text-[#12302B] font-bold underline decoration-[#8FAE6E]/50">Neuropediatria, Osteopatia Pediátrica e Fisioterapia Respiratória</strong>. Cuidado individualizado e acolhedor para bebês e crianças com assimetrias cranianas, torcicolo congênito e afecções respiratórias.
          </p>

          {/* Quick Benefits Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl w-full pt-2">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#12302B] bg-white/80 p-3 rounded-xl border border-[#1E4640]/10 shadow-xs justify-start text-left">
              <CheckCircle2 className="w-4 h-4 text-[#1E4640] shrink-0" />
              <span>Atendimento 100% individual e sem pressa</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#12302B] bg-white/80 p-3 rounded-xl border border-[#1E4640]/10 shadow-xs justify-start text-left">
              <CheckCircle2 className="w-4 h-4 text-[#1E4640] shrink-0" />
              <span>Tratamento suave, seguro e lúdico</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#12302B] bg-white/80 p-3 rounded-xl border border-[#1E4640]/10 shadow-xs justify-start text-left">
              <CheckCircle2 className="w-4 h-4 text-[#1E4640] shrink-0" />
              <span>Orientação próxima para mamães e papais</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#12302B] bg-white/80 p-3 rounded-xl border border-[#1E4640]/10 shadow-xs justify-start text-left">
              <CheckCircle2 className="w-4 h-4 text-[#1E4640] shrink-0" />
              <span>Acompanhamento contínuo da evolução</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full pt-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#1E4640] hover:bg-[#12302B] text-[#F7F6F2] font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 group text-center"
            >
              <MessageCircle className="w-6 h-6 text-[#7FB89F] group-hover:scale-110 transition-transform shrink-0" />
              <span>Agendar Atendimento via WhatsApp</span>
            </a>

            <a
              href="#sobre"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-white/90 text-[#12302B] font-bold text-sm sm:text-base border-2 border-[#1E4640]/20 hover:border-[#1E4640]/40 transition-all duration-200 text-center shadow-xs"
            >
              <span>Conheça o Método</span>
              <ArrowDown className="w-4 h-4 text-[#1E4640] shrink-0" />
            </a>
          </div>

          {/* Trust Indicator / Social Proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 text-xs text-[#12302B]">
            <div className="flex -space-x-2 shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#1E4640] border-2 border-[#F7F6F2] flex items-center justify-center font-bold text-[10px] text-white">M</div>
              <div className="w-8 h-8 rounded-full bg-[#8FAE6E] border-2 border-[#F7F6F2] flex items-center justify-center font-bold text-[10px] text-[#12302B]">J</div>
              <div className="w-8 h-8 rounded-full bg-[#7FB89F] border-2 border-[#F7F6F2] flex items-center justify-center font-bold text-[10px] text-[#12302B]">C</div>
            </div>
            <p className="font-bold text-xs sm:text-sm text-[#12302B]">
              Mais de <strong className="text-[#1E4640] underline font-bold">1.000 famílias</strong> atendidas com carinho e excelência técnica.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

