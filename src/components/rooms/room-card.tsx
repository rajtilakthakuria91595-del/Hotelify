import Image from 'next/image';
import Link from 'next/link';
import { Wifi, Tv, UtensilsCrossed, Wind, Waves, Dumbbell } from 'lucide-react';
import type { Room, Amenity } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const amenityIcons: Record<Amenity, React.ReactNode> = {
  wifi: <Wifi className="h-4 w-4" />,
  tv: <Tv className="h-4 w-4" />,
  kitchen: <UtensilsCrossed className="h-4 w-4" />,
  ac: <Wind className="h-4 w-4" />,
  pool: <Waves className="h-4 w-4" />,
  gym: <Dumbbell className="h-4 w-4" />,
};

const amenityTooltips: Record<Amenity, string> = {
  wifi: 'Free WiFi',
  tv: 'Flatscreen TV',
  kitchen: 'Kitchenette',
  ac: 'Air Conditioning',
  pool: 'Pool Access',
  gym: 'Gym Access',
};

export default function RoomCard({ room }: { room: Room }) {
  const roomImage = PlaceHolderImages.find(p => p.imageUrl === room.image);

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/rooms/${room.id}`} className="block relative aspect-[3/2] w-full">
            <Image
                src={room.image}
                alt={`Photo of ${room.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={roomImage?.imageHint || 'hotel room'}
            />
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-6">
        <CardTitle className="font-headline text-xl"><Link href={`/rooms/${room.id}`}>{room.name}</Link></CardTitle>
        <CardDescription className="mt-2 text-base h-12 text-ellipsis overflow-hidden">{room.description}</CardDescription>
        <div className="mt-4 flex items-center gap-2">
            <TooltipProvider>
            {room.amenities.map((amenity) => (
                <Tooltip key={amenity}>
                    <TooltipTrigger>
                        <div className="p-2 bg-secondary rounded-md text-secondary-foreground hover:bg-secondary/80">
                            {amenityIcons[amenity]}
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>{amenityTooltips[amenity]}</p>
                    </TooltipContent>
                </Tooltip>
            ))}
            </TooltipProvider>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-6 pt-0 bg-secondary/30">
        <div>
            <p className="text-2xl font-bold text-primary">${room.price}</p>
            <p className="text-sm text-muted-foreground">/ night</p>
        </div>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href={`/rooms/${room.id}`}>Book Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
