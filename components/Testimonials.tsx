
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-900/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Feedback</span>
          <h2 className="text-4xl md:text-5xl font-bold">O que dizem nossos <span className="text-gold italic font-serif">clientes</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 relative group hover:border-gold/30 transition-all">
              <Quote className="absolute top-6 right-8 text-zinc-800 group-hover:text-gold/20 transition-colors" size={40} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < t.rating ? 'text-gold fill-gold' : 'text-zinc-800'} />
                ))}
              </div>

              <p className="text-zinc-400 italic mb-8 leading-relaxed">"{t.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center font-bold text-gold uppercase">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{t.name}</h4>
                  <span className="text-[10px] text-zinc-600 uppercase font-bold tracking-widest">Cliente Verificado</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-6 px-8 py-4 bg-zinc-950 rounded-full border border-zinc-800">
            <div className="text-left">
              <div className="text-2xl font-bold leading-none">4.9/5</div>
              <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Nota no Google Maps</div>
            </div>
            <div className="h-10 w-px bg-zinc-800"></div>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-zinc-950 bg-zinc-800 flex items-center justify-center overflow-hidden">
                   <img src={`https://picsum.photos/100/100?random=${i}`} alt="user" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
