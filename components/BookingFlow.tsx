
import React, { useState } from 'react';
import { SERVICES, BARBERS } from '../data';
import { BookingStep, Service, Barber } from '../types';
import { 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Clock, 
  User, 
  Scissors,
  Calendar as CalendarIcon,
  Check
} from 'lucide-react';

const BookingFlow: React.FC = () => {
  const [step, setStep] = useState<BookingStep>('service');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep('barber');
  };

  const handleBarberSelect = (barber: Barber) => {
    setSelectedBarber(barber);
    setStep('datetime');
  };

  const handleDateTimeSelect = (date: string, time: string) => {
    setIsLoading(true);
    setSelectedDate(date);
    setSelectedTime(time);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep('confirmation');
    }, 1500);
  };

  const reset = () => {
    setStep('service');
    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  const dates = ['Amanhã, 15 Out', 'Quarta, 16 Out', 'Quinta, 17 Out', 'Sexta, 18 Out'];
  const times = ['09:00', '10:00', '11:00', '14:00', '15:30', '17:00', '18:30'];

  return (
    <section id="agendar" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Reserve seu <span className="text-gold italic font-serif">Horário</span></h2>
          <p className="text-zinc-400">Escolha o serviço e o profissional de sua preferência em poucos segundos.</p>
        </div>

        {/* Stepper Header */}
        <div className="flex justify-between items-center mb-10 px-4">
          {['service', 'barber', 'datetime', 'confirmation'].map((s, idx) => (
            <div key={s} className="flex flex-col items-center gap-2 flex-1 relative">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all z-10 ${
                step === s || (idx === 3 && step === 'confirmation') 
                ? 'bg-gold border-gold text-zinc-950 scale-110' 
                : 'border-zinc-800 text-zinc-500 bg-zinc-900'
              }`}>
                {idx + 1}
              </div>
              <span className={`text-[10px] uppercase tracking-tighter font-bold ${step === s ? 'text-gold' : 'text-zinc-600'}`}>
                {s === 'service' ? 'Serviço' : s === 'barber' ? 'Barbeiro' : s === 'datetime' ? 'Data' : 'Fim'}
              </span>
              {idx < 3 && (
                <div className="absolute top-5 left-[60%] w-[80%] h-[2px] bg-zinc-800 -z-0"></div>
              )}
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-zinc-900/50 rounded-3xl p-6 md:p-10 border border-zinc-800/50 backdrop-blur-xl relative min-h-[400px]">
          
          {isLoading && (
            <div className="absolute inset-0 bg-zinc-900/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-4 rounded-3xl">
              <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gold font-bold uppercase tracking-widest animate-pulse">Confirmando seu horário...</p>
            </div>
          )}

          {step === 'service' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Scissors className="text-gold" /> Escolha o Serviço
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SERVICES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleServiceSelect(s)}
                    className="flex flex-col p-6 rounded-2xl border border-zinc-800 bg-zinc-950/50 hover:border-gold/50 hover:bg-zinc-800 transition-all text-left group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-lg group-hover:text-gold transition-colors">{s.name}</span>
                      <span className="text-gold font-bold">R$ {s.price}</span>
                    </div>
                    <p className="text-sm text-zinc-500 mb-4">{s.description}</p>
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-zinc-400">
                      <Clock size={14} /> {s.duration}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'barber' && (
            <div className="animate-in fade-in slide-in-from-right-4">
              <button 
                onClick={() => setStep('service')}
                className="flex items-center gap-2 text-zinc-500 hover:text-white mb-6 transition-colors"
              >
                <ChevronLeft size={20} /> Voltar aos serviços
              </button>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <User className="text-gold" /> Selecione o Profissional
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {BARBERS.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleBarberSelect(b)}
                    className="flex flex-col p-2 rounded-2xl border border-zinc-800 bg-zinc-950/50 hover:border-gold/50 hover:bg-zinc-800 transition-all text-center group overflow-hidden"
                  >
                    <img src={b.image} alt={b.name} className="w-full aspect-square object-cover rounded-xl mb-4 grayscale group-hover:grayscale-0 transition-all" />
                    <div className="p-2">
                      <span className="block font-bold group-hover:text-gold transition-colors">{b.name}</span>
                      <span className="block text-xs text-zinc-500 uppercase tracking-widest mb-2">{b.role}</span>
                      <div className="px-2 py-1 bg-zinc-900 rounded-full text-[10px] text-zinc-400 font-semibold group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                        {b.specialty}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'datetime' && (
            <div className="animate-in fade-in slide-in-from-right-4">
              <button 
                onClick={() => setStep('barber')}
                className="flex items-center gap-2 text-zinc-500 hover:text-white mb-6 transition-colors"
              >
                <ChevronLeft size={20} /> Voltar aos barbeiros
              </button>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <CalendarIcon className="text-gold" /> Escolha o Horário
              </h3>
              
              <div className="mb-8">
                <p className="text-zinc-500 mb-4 uppercase text-[10px] font-bold tracking-[0.2em]">Datas disponíveis</p>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {dates.map(date => (
                    <button 
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`flex-shrink-0 px-6 py-3 rounded-xl border font-bold text-sm transition-all ${
                        selectedDate === date ? 'bg-gold border-gold text-zinc-950' : 'border-zinc-800 hover:border-zinc-600 text-zinc-400'
                      }`}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-zinc-500 mb-4 uppercase text-[10px] font-bold tracking-[0.2em]">Horários disponíveis</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {times.map(time => (
                    <button 
                      key={time}
                      onClick={() => handleDateTimeSelect(selectedDate || dates[0], time)}
                      className="px-4 py-3 rounded-xl border border-zinc-800 bg-zinc-950 text-sm font-bold hover:border-gold hover:text-gold transition-all"
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 'confirmation' && selectedService && selectedBarber && (
            <div className="animate-in zoom-in-95 duration-500 text-center py-10">
              <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={40} strokeWidth={3} />
              </div>
              <h3 className="text-3xl font-bold mb-2">Agendamento Realizado!</h3>
              <p className="text-zinc-400 mb-8">Enviamos os detalhes para o seu e-mail e celular.</p>
              
              <div className="max-w-xs mx-auto bg-zinc-950/50 p-6 rounded-2xl border border-zinc-800 text-left mb-10 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500">Serviço</span>
                  <span className="font-bold">{selectedService.name}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500">Barbeiro</span>
                  <span className="font-bold">{selectedBarber.name}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500">Data</span>
                  <span className="font-bold">{selectedDate}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500">Horário</span>
                  <span className="font-bold text-gold">{selectedTime}h</span>
                </div>
                <div className="pt-4 border-t border-zinc-800 flex justify-between items-center">
                  <span className="font-bold">Total</span>
                  <span className="text-xl font-bold text-gold">R$ {selectedService.price}</span>
                </div>
              </div>

              <button 
                onClick={reset}
                className="bg-gold text-zinc-950 px-10 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-zinc-100 transition-all"
              >
                Voltar para o Início
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookingFlow;
