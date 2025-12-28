
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import BookingFlow from './components/BookingFlow';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Header />
      <main>
        <Hero />
        <About />
        <BookingFlow />
        
        {/* Gallery Preview Section - Portfólio */}
        <section id="servicos" className="py-24 bg-zinc-950 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-8 mb-16">
             <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-8 h-[1px] bg-gold/50"></span>
                    <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Portfólio</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                    Domine a sua <span className="text-gold italic font-serif">Imponência.</span>
                  </h2>
                </div>
                <p className="text-zinc-500 text-lg max-w-sm leading-relaxed font-light">
                  A perfeição nos detalhes é o que define um homem de presença. Explore nossos cortes mais recentes.
                </p>
             </div>
          </div>
          
          {/* Container de Scroll Customizado */}
          <div className="relative group">
            <div className="flex gap-6 overflow-x-auto px-4 md:px-8 pb-12 snap-x snap-mandatory scroll-smooth">
              {[
                {
                  url: "https://images.unsplash.com/photo-1593702288056-7927b442d0fa?q=80&w=800&auto=format&fit=crop",
                  title: "Degradê Americano"
                },
                {
                  url: "https://images.unsplash.com/photo-1621605815841-28d645d0232e?q=80&w=800&auto=format&fit=crop",
                  title: "Barba Esculpida"
                },
                {
                  url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop",
                  title: "Ambiente Premium"
                },
                {
                  url: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=800&auto=format&fit=crop",
                  title: "Visagismo Real"
                },
                {
                  url: "https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?q=80&w=800&auto=format&fit=crop",
                  title: "Estilo Moderno"
                }
              ].map((item, i) => (
                <div 
                  key={i} 
                  className="flex-shrink-0 w-[300px] md:w-[400px] h-[550px] rounded-[2rem] overflow-hidden group/card relative snap-center border border-zinc-900 bg-zinc-900/20 shadow-2xl"
                >
                  {/* Overlay Gradiente Interno */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 z-10 group-hover/card:opacity-80 transition-opacity duration-500"></div>
                  
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover transform group-hover/card:scale-110 transition-transform duration-[1.5s] ease-out"
                    onError={(e) => {
                      e.currentTarget.src = `https://via.placeholder.com/800x1100/18181b/C5A059?text=${item.title}`;
                    }}
                  />
                  
                  {/* Legenda Flutuante */}
                  <div className="absolute bottom-8 left-8 z-20 transform translate-y-4 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-500">
                    <span className="text-gold text-[10px] font-black uppercase tracking-[0.3em] block mb-1">Destaque</span>
                    <h4 className="text-2xl font-bold text-white">{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Indicador Visual de Scroll (Design Secundário) */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
              <div className="w-12 h-1 bg-gold rounded-full opacity-30"></div>
            </div>
          </div>
        </section>

        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
