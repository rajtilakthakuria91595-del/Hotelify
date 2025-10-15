export type Amenity = 'wifi' | 'tv' | 'kitchen' | 'ac' | 'pool' | 'gym';

export type Room = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  amenities: Amenity[];
};

export type Booking = {
  id: string;
  roomId: string;
  userId: string;
  userName: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
};
