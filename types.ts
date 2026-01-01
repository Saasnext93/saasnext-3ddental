
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  x: number; // percentage from left
  y: number; // percentage from top
  room: RoomType;
}

export enum RoomType {
  RECEPTION = 'RECEPTION',
  OPERATORY = 'OPERATORY',
  WAITING = 'WAITING'
}

export interface RoomData {
  id: RoomType;
  name: string;
  imageUrl: string;
  description: string;
}
