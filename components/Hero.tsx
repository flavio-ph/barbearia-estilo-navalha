
import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
     
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/70 to-zinc-950"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 bg-gold/10 text-gold text-sm font-bold uppercase tracking-[0.3em] rounded-full border border-gold/20 animate-pulse">
          Tradição & Estilo
        </span>
        <h1 className="text-5xl md:text-8xl font-bold mb-6 max-w-4xl mx-auto leading-tight">
          Redefina sua <span className="text-gold font-serif italic">Presença.</span>
        </h1>
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Muito mais que um corte, uma experiência de autocuidado e estilo em um ambiente clássico pensado para o homem moderno.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#agendar" 
            className="group w-full sm:w-auto flex items-center justify-center gap-3 bg-gold text-zinc-950 px-10 py-5 rounded-xl font-bold text-lg uppercase tracking-wider hover:bg-zinc-100 transition-all transform hover:-translate-y-1 shadow-2xl shadow-gold/20"
          >
            <Calendar size={22} />
            Agendar Agora
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#servicos" 
            className="w-full sm:w-auto px-10 py-5 border border-zinc-700 hover:border-gold rounded-xl font-bold text-lg uppercase tracking-wider transition-all"
          >
            Ver Serviços
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-0.5 h-12 bg-gradient-to-b from-transparent via-gold to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
