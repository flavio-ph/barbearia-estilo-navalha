
import React from 'react';
import { Award, ShieldCheck, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Lado da Imagem com Decorações - Ajustado para evitar quebras */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative p-4 md:p-6">
              {/* Elemento Decorativo: Moldura de Linha (Abaixo da Imagem) */}
              <div className="absolute bottom-0 left-0 w-40 h-40 border-2 border-gold/30 rounded-3xl -z-0 translate-x-[-10px] translate-y-[10px] hidden md:block"></div>
              
              {/* Container da Imagem Principal */}
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden border-[12px] border-zinc-900 shadow-2xl transform transition-transform duration-500 hover:scale-[1.02]">
                <img 
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1000&auto=format&fit=crop" 
                  alt="Barbeiro profissional em serviço" 
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>

              {/* Brilho de Fundo (Aura Dourada) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold/5 blur-[100px] -z-0"></div>
              
              {/* Caixa de Citação Flutuante - Posicionamento Refinado */}
              <div className="absolute -bottom-8 -right-4 md:-right-12 bg-zinc-900/95 backdrop-blur-2xl p-6 md:p-8 rounded-3xl border border-zinc-800 z-20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-[280px] md:max-w-xs animate-in slide-in-from-right-8 duration-700">
                <div className="flex flex-col gap-3">
                  <div className="text-gold opacity-50">
                    <svg width="32" height="24" viewBox="0 0 32 24" fill="currentColor">
                      <path d="M0 24V12.72L5.28 0H11.52L7.2 12.72H11.52V24H0ZM19.2 24V12.72L24.48 0H30.72L26.4 12.72H30.72V24H19.2Z" />
                    </svg>
                  </div>
                  <p className="font-serif italic text-lg md:text-xl text-zinc-100 leading-tight">
                    A barba é a moldura do rosto, e nós somos os artistas.
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="h-px w-6 bg-gold"></div>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-black text-gold">Ricardo, Master Barber</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lado do Conteúdo - Textos e Diferenciais */}
          <div className="w-full lg:w-1/2">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-gold"></span>
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Nossa Essência</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-[1.1]">
              Tradição que você <span className="text-gold font-serif italic">sente</span> na pele.
            </h2>
            
            <p className="text-zinc-400 text-lg mb-12 leading-relaxed font-light">
              Desde 2015, a <strong className="text-zinc-100">Estilo & Navalha</strong> resgata o prazer do autocuidado masculino. Não entregamos apenas cortes; entregamos confiança em um ambiente projetado para o seu descanso.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="flex-shrink-0 w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-zinc-950 transition-all duration-500 shadow-xl">
                  <Award size={30} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-100 text-xl mb-1">Cortes com Visagismo</h4>
                  <p className="text-zinc-500 leading-relaxed">Análise técnica do seu formato de rosto para o melhor caimento possível.</p>
                </div>
              </div>
              
              <div className="flex gap-6 group">
                <div className="flex-shrink-0 w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-zinc-950 transition-all duration-500 shadow-xl">
                  <ShieldCheck size={30} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-100 text-xl mb-1">Toalha Quente Premium</h4>
                  <p className="text-zinc-500 leading-relaxed">O ritual clássico com óleos essenciais para uma barba impecável e relaxante.</p>
                </div>
              </div>
              
              <div className="flex gap-6 group">
                <div className="flex-shrink-0 w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-zinc-950 transition-all duration-500 shadow-xl">
                  <Zap size={30} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-100 text-xl mb-1">Reserva Digital</h4>
                  <p className="text-zinc-500 leading-relaxed">Escolha seu barbeiro e horário favorito sem precisar fazer uma ligação.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
