import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { rooms } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import RoomCard from '@/components/rooms/room-card';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[50vh] md:h-[60vh] flex items-center justify-center">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tight">
            Find Your Perfect Stay
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/80">
            Book your dream room with Hotelify. Unforgettable experiences at unbeatable prices.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="#rooms">Explore Rooms</Link>
          </Button>
        </div>
      </section>

      <section id="rooms" className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center font-headline">
            Our Rooms
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-center text-muted-foreground">
            Choose from a variety of rooms that suit your needs and budget.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
