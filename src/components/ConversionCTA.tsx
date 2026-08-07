import React from 'react';
import { MessageCircle, Heart, ShieldCheck, Clock, CheckCircle2, Award } from 'lucide-react';
import { WHATSAPP_URL } from './Header';

export const ConversionCTA: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-[#12302B] text-[#F7F6F2] relative overflow-hidden">
      {/* Background Organic Leaf Patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7FB89F]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D9E4A8]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8 sm:space-y-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7FB89F]/30 border border-[#7FB89F]/40 text-[#D9E4A8] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-xs">
          <Heart className="w-4 h-4 text-[#D9E4A8]" />
          <span>O Futuro do Seu Filho Começa Hoje</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto">
          Quanto antes iniciar o acompanhamento, melhor e mais rápida será a evolução do seu filho.
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg lg:text-xl text-[#F7F6F2] font-semibold max-w-2xl mx-auto leading-relaxed">
          Proporcione o cuidado especializado de quem soma <strong className="text-[#D9E4A8] font-bold">16 anos de experiência em fisioterapia pediátrica</strong>. Agende uma avaliação individualizada sem compromisso.
        </p>

        {/* Action Button */}
        <div className="pt-4 flex flex-col items-center justify-center space-y-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-[#D9E4A8] hover:bg-[#cbe089] text-[#12302B] font-bold text-lg sm:text-xl shadow-2xl hover:scale-105 transition-all duration-300 group text-center"
          >
            <MessageCircle className="w-7 h-7 text-[#12302B] group-hover:scale-110 transition-transform shrink-0" />
            <span>Falar com o Dr. Rodolfo no WhatsApp</span>
          </a>

          <p className="text-xs sm:text-sm text-[#D9E4A8] font-bold flex items-center justify-center gap-2 text-center">
            <Clock className="w-4 h-4 shrink-0" />
            <span>Atendimento rápido e humanizado via WhatsApp • (37) 99826-4390</span>
          </p>
        </div>

        {/* Trust Guarantees */}
        <div className="pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm font-semibold text-white max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D9E4A8] shrink-0" />
            <span>Atendimento 100% Individualizado</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D9E4A8] shrink-0" />
            <span>Sem Filas ou Atendimento em Massa</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D9E4A8] shrink-0" />
            <span>Recibo para Reembolso do Plano</span>
          </div>
        </div>

      </div>
    </section>
  );
};

