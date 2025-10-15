import Image from 'next/image';
import { getRoomById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Wifi, Tv, UtensilsCrossed, Wind, Waves, Dumbbell } from 'lucide-react';
import type { Amenity } from '@/lib/types';
import BookingForm from './booking-form';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const amenityDetails: Record<Amenity, { icon: React.ReactNode; text: string }> = {
  wifi: { icon: <Wifi className="h-5 w-5" />, text: 'Free High-Speed WiFi' },
  tv: { icon: <Tv className="h-5 w-5" />, text: '55" 4K Smart TV' },
  kitchen: { icon: <UtensilsCrossed className="h-5 w-5" />, text: 'Fully-equipped Kitchenette' },
  ac: { icon: <Wind className="h-5 w-5" />, text: 'Climate Control AC' },
  pool: { icon: <Waves className="h-5 w-5" />, text: 'Shared Pool Access' },
  gym: { icon: <Dumbbell className="h-5 w-5" />, text: '24/7 Gym Access' },
};

export default function RoomDetailPage({ params }: { params: { id: string } }) {
  const room = getRoomById(params.id);

  if (!room) {
    notFound();
  }

  const roomImage = PlaceHolderImages.find(p => p.imageUrl === room.image);

  return (
    <div className="container py-12 md:py-16">
      <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
        <div className="md:col-span-3">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src={room.image}
              alt={`Photo of ${room.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
              priority
              data-ai-hint={roomImage?.imageHint || 'hotel room'}
            />
          </div>
          <div className="mt-8">
            <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">{room.name}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{room.description}</p>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold font-headline">Amenities</h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {room.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                  <div className="text-accent">{amenityDetails[amenity].icon}</div>
                  <span className="text-foreground">{amenityDetails[amenity].text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <Card className="sticky top-24 shadow-lg">
            <CardContent className="p-6">
              <div className="mb-6">
                <p className="text-3xl font-bold text-primary">${room.price} <span className="text-base font-normal text-muted-foreground">/ night</span></p>
              </div>
              <BookingForm roomId={room.id} pricePerNight={room.price} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
