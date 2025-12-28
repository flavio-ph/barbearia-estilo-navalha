
import React, { useState, useEffect } from 'react';
import { Scissors, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Equipe', href: '#equipe' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-zinc-950/95 backdrop-blur-sm py-3 shadow-lg' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <div className="bg-gold p-1.5 rounded-lg text-zinc-950">
            <Scissors size={24} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-extrabold tracking-tighter uppercase">Estilo & <span className="text-gold italic">Navalha</span></span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-semibold uppercase tracking-widest hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#agendar" 
            className="bg-gold text-zinc-950 px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-gold/90 transition-all shadow-lg hover:shadow-gold/20"
          >
            Agendar
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-zinc-100" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-zinc-900 border-t border-zinc-800 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-semibold py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#agendar" 
            className="bg-gold text-zinc-950 text-center py-3 rounded-lg font-bold uppercase"
            onClick={() => setIsMenuOpen(false)}
          >
            Agendar Horário
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
