import React from 'react';
import { Award, GraduationCap, HeartHandshake, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background Organic Texture */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#7FB89F]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D9E4A8]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Organic Leaf Styling */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Backing decorative shape */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1E4640] to-[#7FB89F] rounded-3xl transform rotate-2 scale-105 opacity-20 blur-sm" />

              <div className="relative rounded-3xl overflow-hidden shadow-xl border-2 border-[#1E4640]/15 bg-[#F7F6F2]">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop"
                  alt="Dr. Rodolfo Amaral - Fisioterapeuta Pediátrico"
                  className="w-full h-[400px] sm:h-[460px] object-cover object-top"
                  referrerPolicy="no-referrer"
                />

                <div className="p-5 bg-[#12302B] text-[#F7F6F2]">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#7FB89F]/30 border border-[#7FB89F]/50 text-[#D9E4A8] shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-white">Dr. Rodolfo Amaral</h3>
                      <p className="text-xs text-[#D9E4A8] font-semibold">Especialista em Fisioterapia Neuropediátrica e Respiratória</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Float Experience Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-4 bg-[#1E4640] text-[#D9E4A8] p-4 rounded-2xl shadow-xl border-2 border-white flex items-center gap-3">
                <span className="font-bold text-3xl sm:text-4xl text-white">16</span>
                <div className="text-xs sm:text-sm font-bold leading-tight text-[#F7F6F2]">
                  <span>Anos de Dedicação</span><br />
                  <span className="text-[#D9E4A8]">à Fisioterapia Pediátrica</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Bio & Authority Copy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 order-1 lg:order-2">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E4640] text-[#D9E4A8] text-xs font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-4 h-4 text-[#D9E4A8]" />
              <span>Sobre o Especialista</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-[#12302B] leading-tight">
              Ciência, Técnica e Acolhimento Humano para Transformar a Vida do Seu Filho
            </h2>

            <p className="text-base sm:text-lg text-[#12302B] leading-relaxed font-semibold">
              Ao longo de <strong className="text-[#1E4640] font-bold underline decoration-[#8FAE6E]">16 anos de atuação clínica</strong>, o Dr. Rodolfo Amaral construiu uma trajetória pautada pela busca incansável do aperfeiçoamento em <strong className="text-[#1E4640] font-bold">Neuropediatria, Osteopatia Pediátrica e Fisioterapia Respiratória</strong>.
            </p>

            <p className="text-sm sm:text-base text-[#1E4640] leading-relaxed font-medium">
              Sabemos que para uma mãe, ver o filho com dificuldade respiratória, torcicolo ou atraso no desenvolvimento gera angústia. Por isso, a abordagem do Dr. Rodolfo vai além da técnica tradicional: envolve um olhar atento à família, um ambiente calmo e um plano terapêutico individualizado feito sob medida para cada etapa do crescimento do bebê.
            </p>

            {/* Key Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F6F2] border-2 border-[#1E4640]/15 flex items-start gap-3.5 shadow-xs">
                <div className="p-2.5 rounded-xl bg-[#1E4640] text-[#D9E4A8] shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-[#12302B]">Atendimento Exclusivo</h4>
                  <p className="text-xs sm:text-sm text-[#1E4640] font-medium mt-1">Sessões individuais sem correria. Cada bebê recebe atenção integral durante todo o horário.</p>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F6F2] border-2 border-[#1E4640]/15 flex items-start gap-3.5 shadow-xs">
                <div className="p-2.5 rounded-xl bg-[#1E4640] text-[#D9E4A8] shrink-0 mt-0.5">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-[#12302B]">Abordagem Lúdica & Suave</h4>
                  <p className="text-xs sm:text-sm text-[#1E4640] font-medium mt-1">Técnicas gentis que respeitam o tempo da criança, reduzindo o estresse e favorecendo a adesão.</p>
                </div>
              </div>
            </div>

            {/* Qualifications Bullet Points */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-[#12302B]">
                <CheckCircle2 className="w-5 h-5 text-[#1E4640] shrink-0" />
                <span>Especialização em Fisioterapia Neuropediátrica e Neuroevoluções</span>
              </div>
              <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-[#12302B]">
                <CheckCircle2 className="w-5 h-5 text-[#1E4640] shrink-0" />
                <span>Formação em Osteopatia Pediátrica e Manejo de Assimetrias Cranianas</span>
              </div>
              <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-[#12302B]">
                <CheckCircle2 className="w-5 h-5 text-[#1E4640] shrink-0" />
                <span>Expertise em Desobstrução Bronquial e Fisioterapia Respiratória Infantil</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

