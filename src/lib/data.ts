import type { Room, Booking } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const rooms: Room[] = [
  {
    id: '1',
    name: 'Deluxe Queen Room',
    description: 'A spacious and elegant room with a comfortable queen-sized bed, perfect for couples or solo travelers. Enjoy modern amenities and a stunning city view.',
    price: 150,
    image: findImage('room-1'),
    amenities: ['wifi', 'tv', 'ac'],
  },
  {
    id: '2',
    name: 'Single Cozy Room',
    description: 'Our cozy single room is ideal for the solo adventurer. It features a comfortable single bed, a work desk, and all the essential amenities for a pleasant stay.',
    price: 90,
    image: findImage('room-2'),
    amenities: ['wifi', 'tv'],
  },
  {
    id: '3',
    name: 'Presidential Suite',
    description: 'Experience ultimate luxury in our Presidential Suite. This expansive suite includes a separate living area, a king-sized bed, a kitchenette, and breathtaking panoramic views.',
    price: 450,
    image: findImage('room-3'),
    amenities: ['wifi', 'tv', 'kitchen', 'ac', 'gym'],
  },
  {
    id: '4',
    name: 'Family Garden Room',
    description: 'Perfect for families, this room offers two double beds and a private patio overlooking our beautiful gardens. It is spacious and equipped with family-friendly amenities.',
    price: 220,
    image: findImage('room-4'),
    amenities: ['wifi', 'tv', 'ac', 'pool'],
  },
];

export const bookings: Booking[] = [
    {
        id: 'booking-1',
        roomId: '1',
        userId: '123',
        userName: 'Alice Johnson',
        startDate: '2024-08-15',
        endDate: '2024-08-20',
        totalPrice: 750,
    },
    {
        id: 'booking-2',
        roomId: '3',
        userId: '456',
        userName: 'Bob Williams',
        startDate: '2024-09-01',
        endDate: '2024-09-05',
        totalPrice: 1800,
    },
    {
        id: 'booking-3',
        roomId: '4',
        userId: '789',
        userName: 'Charlie Brown',
        startDate: '2024-08-22',
        endDate: '2024-08-25',
        totalPrice: 660,
    },
];

export const getRoomById = (id: string): Room | undefined => {
  return rooms.find(room => room.id === id);
}
