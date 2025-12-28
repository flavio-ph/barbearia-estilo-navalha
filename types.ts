
export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  image: string;
  specialty: string;
  available: boolean;
}

export interface Appointment {
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
}

export type BookingStep = 'service' | 'barber' | 'datetime' | 'confirmation';
