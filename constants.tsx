
import { RoomType, Service, RoomData } from './types';

export const COLORS = {
  primary: '#4A90E2',
  secondary: '#E0F7FA',
  accent: '#7ED321',
  white: '#FFFFFF',
  dark: '#1E293B',
};

export const ROOMS: RoomData[] = [
  {
    id: RoomType.RECEPTION,
    name: 'Reception',
    description: 'Our warm and inviting welcome area where your journey begins.',
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000'
  },
  {
    id: RoomType.WAITING,
    name: 'Waiting Lounge',
    description: 'Relax in comfort with premium amenities and a peaceful atmosphere.',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000'
  },
  {
    id: RoomType.OPERATORY,
    name: 'Dental Operatory',
    description: 'Cutting-edge technology meets patient-centric comfort.',
    imageUrl: 'https://images.unsplash.com/photo-1445527196472-d09737951172?auto=format&fit=crop&q=80&w=2000'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'checkup',
    title: 'Checkup & Cleaning',
    description: 'Comprehensive dental exams and professional scaling for a healthy smile.',
    icon: '🦷',
    room: RoomType.RECEPTION,
    x: 30,
    y: 45
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    description: 'Advanced whitening systems to brighten your smile up to 8 shades.',
    icon: '✨',
    room: RoomType.OPERATORY,
    x: 65,
    y: 40
  },
  {
    id: 'braces',
    title: 'Invisalign & Braces',
    description: 'Discrete and effective alignment solutions for patients of all ages.',
    icon: '📏',
    room: RoomType.OPERATORY,
    x: 25,
    y: 60
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    description: 'Permanent, natural-looking tooth replacement that lasts a lifetime.',
    icon: '🏗️',
    room: RoomType.OPERATORY,
    x: 80,
    y: 55
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    description: 'Friendly, gentle dental care specifically designed for children.',
    icon: '🎈',
    room: RoomType.WAITING,
    x: 50,
    y: 70
  }
];
