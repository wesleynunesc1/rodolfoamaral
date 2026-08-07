import React from 'react';
import { Star, MessageCircle, Heart, Quote, CheckCircle2 } from 'lucide-react';
import { Testimonial } from '../types';
import { WHATSAPP_URL } from './Header';

export const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      motherName: 'Mariana M.',
      childName: 'Theo',
      childAge: '4 meses',
      condition: 'Assimetria Craniana & Torcicolo',
      content:
        'Eu estava desesperada ao perceber a cabecinha do Theo achatada de um lado. O Dr. Rodolfo foi de uma delicadeza inacreditável nas sessões de osteopatia. Em poucas semanas a evolução foi nítida! Hoje a cabecinha dele está perfeita e ele mexe o pescoço para os dois lados sem nenhum desconforto. Sou eternamente grata!',
      rating: 5,
    },
    {
      id: '2',
      motherName: 'Juliana S.',
      childName: 'Sophia',
      childAge: '2 anos',
      condition: 'Bronquiolite & Fisioterapia Respiratória',
      content:
        'Minha filha estava com o peitinho cheio de secreção e chiando muito por causa da bronquiolite. Não conseguia dormir nem comer. O Dr. Rodolfo fez a fisioterapia respiratória de forma tão tranquila e carinhosa que a Sophia nem chorou. Ela saiu do consultório respirando aliviada e dormiu a noite toda. É um anjo!',
      rating: 5,
    },
    {
      id: '3',
      motherName: 'Carla R.',
      childName: 'Lucas',
      childAge: '1 ano e 2 meses',
      condition: 'Atraso Motor - Neuropediatria',
      content:
        'O Lucas estava com dificuldade para engatinhar e firmeza nas perninhas. Estávamos muito preocupados com o desenvolvimento dele. O Dr. Rodolfo fez um trabalho incrível de estimulação motora lúdica. Em menos de 2 meses ele já estava engatinhando pela casa toda e se apoiando nos móveis!',
      rating: 5,
    },
    {
      id: '4',
      motherName: 'Beatriz G.',
      childName: 'Gabriel',
      childAge: '6 meses',
      condition: 'Osteopatia Pediátrica & Refluxo',
      content:
        'O Gabriel chorava muito nas mamadas e parecia estar sempre tenso. Na primeira avaliação o Dr. Rodolfo identificou tensões no pescoço e diafragma. Depois da fisioterapia e das manipulações suaves, o Gabriel virou outro bebê: calmo, mamando super bem e sem as dores do refluxo. Recomendaria de olhos fechados!',
      rating: 5,
    },
  ];

  return (
    <section id="depoimentos" className="py-24 sm:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E4640] text-[#D9E4A8] text-xs font-bold uppercase tracking-wider shadow-xs">
            <Heart className="w-4 h-4 text-[#D9E4A8]" />
            <span>Depoimentos Reais de Mães</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-[#12302B] tracking-tight">
            O Carinho e a Confiança de Quem Viveu a Transformação
          </h2>

          <p className="text-base sm:text-lg text-[#1E4640] font-semibold leading-relaxed">
            Nada nos dá mais orgulho do que ver a tranquilidade estampada no rosto das mães e a saúde restabelecida nos nossos pequenos.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#1E4640]/15 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#1E4640]/15 pointer-events-none" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-500">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-sm sm:text-base text-[#12302B] leading-relaxed italic mb-6 font-medium">
                  "{item.content}"
                </p>
              </div>

              {/* Author & Child Info Box */}
              <div className="pt-4 border-t border-[#1E4640]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#12302B] text-[#D9E4A8] font-bold text-base flex items-center justify-center shrink-0">
                    {item.motherName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base text-[#12302B]">
                      {item.motherName}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#1E4640] font-semibold">
                      Mãe do {item.childName} ({item.childAge})
                    </p>
                  </div>
                </div>
 
                <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#1E4640] text-[#D9E4A8] self-start sm:self-center">
                  {item.condition}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp Feedbacks WhatsApp Card */}
        <div className="mt-14 sm:mt-16 p-6 sm:p-10 rounded-3xl bg-[#12302B] text-[#F7F6F2] shadow-2xl border-2 border-[#7FB89F]/40 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7FB89F]/30 text-[#D9E4A8] text-xs font-bold">
              <MessageCircle className="w-4 h-4" />
              <span>Prints e Mensagens de Carinho</span>
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
              Quer ver mais relatos e tirar suas dúvidas diretamente conosco?
            </h3>
            <p className="text-sm sm:text-base text-[#F7F6F2] font-medium leading-relaxed">
              Recebemos mensagens de alívio e gratidão diariamente em nosso WhatsApp. Fale conosco e entenda como podemos ajudar o seu filho.
            </p>
          </div>
 
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#D9E4A8] hover:bg-[#cbe089] text-[#12302B] font-bold text-base shadow-xl shrink-0 transition-all duration-200 flex items-center justify-center gap-2 text-center"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>Falar no WhatsApp Agora</span>
          </a>
        </div>

      </div>
    </section>
  );
};

