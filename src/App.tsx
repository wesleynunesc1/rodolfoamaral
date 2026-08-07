import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Differentials } from './components/Differentials';
import { TargetAudience } from './components/TargetAudience';
import { Specialties } from './components/Specialties';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { ConversionCTA } from './components/ConversionCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#1E4640] font-sans selection:bg-[#7FB89F]/30 overflow-x-hidden">
      {/* 1. Header fixo (sticky) */}
      <Header />

      {/* Main Content Sections */}
      <main>
        {/* 2. Hero (Dobra Principal) */}
        <Hero />

        {/* 3. Sobre / Autoridade */}
        <About />

        {/* 4. Diferenciais (Qualidade & Exclusividade) */}
        <Differentials />

        {/* 5. Para quem é esse atendimento */}
        <TargetAudience />

        {/* 6. Especialidades / Serviços */}
        <Specialties />

        {/* 7. Depoimentos de Mães */}
        <Testimonials />

        {/* 8. Perguntas Frequentes (FAQ) */}
        <FAQ />

        {/* 9. CTA Final (Bloco de Conversão) */}
        <ConversionCTA />
      </main>

      {/* 10. Footer Completo */}
      <Footer />
    </div>
  );
}

