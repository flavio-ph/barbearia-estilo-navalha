
import { Service, Barber } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Corte Social',
    price: 55,
    duration: '45 min',
    description: 'Corte clássico ou moderno com acabamento premium.'
  },
  {
    id: '2',
    name: 'Barba de Respeito',
    price: 45,
    duration: '30 min',
    description: 'Toalha quente, navalha e hidratação com óleos essenciais.'
  },
  {
    id: '3',
    name: 'Combo (Corte + Barba)',
    price: 90,
    duration: '1h 15 min',
    description: 'A experiência completa para renovar seu visual.'
  },
  {
    id: '4',
    name: 'Pigmentação',
    price: 30,
    duration: '20 min',
    description: 'Correção de falhas e realce do contorno da barba ou cabelo.'
  }
];

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'Ricardo "Mão de Tesoura"',
    role: 'Barbeiro Master',
    image: 'https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?w=400&h=400&fit=crop',
    specialty: 'Cortes Clássicos & Degradê',
    available: true
  },
  {
    id: 'b2',
    name: 'André Black',
    role: 'Especialista em Barbas',
    image: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=400&h=400&fit=crop',
    specialty: 'Visagismo & Barboterapia',
    available: true
  },
  {
    id: 'b3',
    name: 'Lucas Nunes',
    role: 'Barbeiro Senior',
    image: 'https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?w=400&h=400&fit=crop',
    specialty: 'Cortes Modernos & Freestyle',
    available: true
  }
];

export const TESTIMONIALS = [
  {
    name: "Carlos Eduardo",
    text: "O melhor atendimento da região. O Ricardo é um artista com a tesoura!",
    rating: 5
  },
  {
    name: "Julio Cesar",
    text: "Ambiente sensacional, cerveja gelada e a barba ficou perfeita.",
    rating: 5
  },
  {
    name: "Marcos Vinícius",
    text: "Agendamento rápido e sem filas. Profissionais de altíssimo nível.",
    rating: 4
  }
];
