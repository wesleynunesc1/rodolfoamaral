import React from 'react';
import { Logo } from './Logo';
import { MessageCircle, Instagram, Mail, MapPin, Award, Heart } from 'lucide-react';
import { WHATSAPP_URL } from './Header';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contato" className="bg-[#12302B] text-[#F7F6F2] pt-20 pb-12 border-t-2 border-[#7FB89F]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-5 space-y-4">
            <Logo variant="dark" size="md" />
            <p className="text-xs sm:text-sm text-[#F7F6F2] font-medium leading-relaxed max-w-sm pt-2">
              Fisioterapia Neuropediátrica, Osteopatia e Fisioterapia Respiratória Infantil. Cuidado especializado, acolhedor e com 16 anos de dedicação ao desenvolvimento saudável do seu filho.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#7FB89F]/30 text-[#D9E4A8] text-xs font-bold">
              <Award className="w-4 h-4 shrink-0" />
              <span>16 Anos de Prática Clínica Especializada</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-[#F7F6F2]">
              <li><a href="#hero" className="hover:text-[#D9E4A8] transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-[#D9E4A8] transition-colors">Sobre o Dr. Rodolfo</a></li>
              <li><a href="#diferenciais" className="hover:text-[#D9E4A8] transition-colors">Diferenciais</a></li>
              <li><a href="#para-quem-e" className="hover:text-[#D9E4A8] transition-colors">Para quem é o atendimento</a></li>
              <li><a href="#especialidades" className="hover:text-[#D9E4A8] transition-colors">Especialidades</a></li>
              <li><a href="#depoimentos" className="hover:text-[#D9E4A8] transition-colors">Depoimentos de Mães</a></li>
              <li><a href="#faq" className="hover:text-[#D9E4A8] transition-colors">Perguntas Frequentes (FAQ)</a></li>
            </ul>
          </div>

          {/* Col 3: Contact & Social */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider">
              Canais de Contato
            </h4>

            <ul className="space-y-3.5 text-xs sm:text-sm font-medium text-[#F7F6F2]">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#D9E4A8] transition-colors"
                >
                  <div className="p-2 rounded-lg bg-[#7FB89F]/30 text-[#D9E4A8] shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <span><strong className="text-white">WhatsApp:</strong> (37) 99826-4390</span>
                </a>
              </li>

              <li>
                <a
                  href="https://instagram.com/infanciacommovimento"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-[#D9E4A8] transition-colors"
                >
                  <div className="p-2 rounded-lg bg-[#7FB89F]/30 text-[#D9E4A8] shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <span><strong className="text-white">Instagram:</strong> @infanciacommovimento</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:rodolfoadmft@gmail.com"
                  className="flex items-center gap-3 hover:text-[#D9E4A8] transition-colors"
                >
                  <div className="p-2 rounded-lg bg-[#7FB89F]/30 text-[#D9E4A8] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span><strong className="text-white">E-mail:</strong> rodolfoadmft@gmail.com</span>
                </a>
              </li>

              <li className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#7FB89F]/30 text-[#D9E4A8] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span><strong className="text-white">Região de Atendimento:</strong> Consultório Fisioterapêutico Pediátrico Especializado</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F6F2] font-medium">
          <p>© {currentYear} Dr. Rodolfo Amaral — Fisioterapia Pediátrica. Todos os direitos reservados.</p>
          <p className="italic text-center sm:text-right max-w-md text-[#F7F6F2]">
            Aviso legal: Este site possui caráter estritamente informativo e não substitui a avaliação presencial e individualizada do seu fisioterapeuta ou médico.
          </p>
        </div>

      </div>
    </footer>
  );
};

