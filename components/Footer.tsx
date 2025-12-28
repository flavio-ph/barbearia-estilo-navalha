
import React from 'react';
import { Scissors, Instagram, Facebook, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-zinc-950 pt-24 border-t border-zinc-900">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="bg-gold p-1.5 rounded-lg text-zinc-950">
                <Scissors size={24} />
              </div>
              <span className="text-xl font-extrabold tracking-tighter uppercase">Estilo & <span className="text-gold italic">Navalha</span></span>
            </a>
            <p className="text-zinc-500 text-sm leading-relaxed mb-8">
              Excelência em barbearia clássica e moderna. Criando conexões e elevando a autoestima masculina desde 2015.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center text-zinc-400 hover:text-gold hover:bg-zinc-800 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center text-zinc-400 hover:text-gold hover:bg-zinc-800 transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center text-zinc-400 hover:text-gold hover:bg-zinc-800 transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Links Rápidos</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#home" className="hover:text-gold transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-gold transition-colors">Sobre Nós</a></li>
              <li><a href="#servicos" className="hover:text-gold transition-colors">Nossos Serviços</a></li>
              <li><a href="#agendar" className="hover:text-gold transition-colors">Agendamento</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Onde Estamos</h4>
            <div className="space-y-4">
              <div className="flex gap-4 text-sm text-zinc-500">
                <MapPin className="text-gold flex-shrink-0" size={18} />
                <p>Av. Paulista, 1000 - Bela Vista, São Paulo - SP</p>
              </div>
              <div className="flex gap-4 text-sm text-zinc-500">
                <Phone className="text-gold flex-shrink-0" size={18} />
                <p>(11) 99999-9999</p>
              </div>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                className="inline-flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-widest hover:underline"
              >
                Abrir no Google Maps <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Horários</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between text-zinc-500">
                <span>Segunda - Sexta</span>
                <span className="text-zinc-300 font-bold">09:00 - 20:00</span>
              </li>
              <li className="flex justify-between text-zinc-500">
                <span>Sábado</span>
                <span className="text-zinc-300 font-bold">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between text-zinc-500">
                <span>Domingo</span>
                <span className="text-zinc-300 font-bold">Fechado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-900 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-xs">
          <p>© 2024 Barbearia Estilo & Navalha. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-zinc-400">Termos de Uso</a>
            <a href="#" className="hover:text-zinc-400">Privacidade</a>
          </div>
        </div>
      </div>
      
      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/5511999999999" 
        target="_blank"
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-40"
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793 0-.853.448-1.271.607-1.445.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289-.087.101-.183.226-.26.303-.087.087-.177.182-.076.354.101.174.448.736.961 1.192.66.588 1.216.769 1.39.853.174.085.275.071.376-.046.101-.117.434-.506.549-.679.116-.174.231-.145.39-.087.159.058 1.012.477 1.185.564.173.087.289.129.332.202.043.073.043.422-.101.827z"></path><path d="M12.094 2c-5.523 0-10 4.477-10 10 0 1.767.459 3.421 1.264 4.864l-1.358 4.964 5.076-1.332c1.407.747 3.012 1.17 4.718 1.17 5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 16.915c-1.592 0-3.093-.42-4.407-1.156l-.315-.177-2.991.785.801-2.922-.194-.308c-.804-1.276-1.269-2.793-1.269-4.415 0-4.423 3.598-8.021 8.021-8.021s8.021 3.598 8.021 8.021-3.598 8.021-8.021 8.021z"></path></svg>
      </a>
    </footer>
  );
};

export default Footer;
