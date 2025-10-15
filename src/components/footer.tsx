import { Hotel } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-background/80 mt-auto">
      <div className="container py-6 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <Hotel className="h-6 w-6 text-primary" />
          <p className="font-bold text-lg font-headline">Hotelify</p>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Hotelify. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
