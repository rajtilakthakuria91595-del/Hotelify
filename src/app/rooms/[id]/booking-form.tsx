"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { CalendarIcon } from "lucide-react";
import { addDays, format } from "date-fns";
import type { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { bookRoom } from "@/app/actions";

export default function BookingForm({ roomId, pricePerNight }: { roomId: string; pricePerNight: number }) {
  const router = useRouter();
  const { toast } = useToast();
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 4),
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const nights = date?.from && date?.to ? Math.max(0, Math.ceil((date.to.getTime() - date.from.getTime()) / (1000 * 60 * 60 * 24))) : 0;
  const totalPrice = nights * pricePerNight;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date?.from || !date?.to) {
      toast({
        title: "Error",
        description: "Please select a date range.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
        const result = await bookRoom({
            roomId,
            startDate: date.from,
            endDate: date.to,
            totalPrice
        });

        if (result.success) {
            toast({
                title: "Booking Successful!",
                description: `Your room has been booked from ${format(date.from, "LLL dd, y")} to ${format(date.to, "LLL dd, y")}.`,
                className: 'bg-green-100 dark:bg-green-900 border-green-400 dark:border-green-600'
            });
            router.push('/');
        } else {
            throw new Error(result.message || 'Failed to book room.');
        }
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
        toast({
            title: "Booking Failed",
            description: errorMessage,
            variant: "destructive",
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-foreground mb-2">
          Select Your Dates
        </label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              id="date"
              variant={"outline"}
              className={cn(
                "w-full justify-start text-left font-normal h-12 text-base",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, "LLL dd, y")} -{" "}
                    {format(date.to, "LLL dd, y")}
                  </>
                ) : (
                  format(date.from, "LLL dd, y")
                )
              ) : (
                <span>Pick a date</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={setDate}
              numberOfMonths={2}
              disabled={(day) => day < new Date(new Date().setHours(0,0,0,0))}
            />
          </PopoverContent>
        </Popover>
      </div>

      {nights > 0 && (
        <div className="space-y-2 rounded-lg border bg-secondary/30 p-4">
            <div className="flex justify-between text-muted-foreground">
                <span>${pricePerNight.toFixed(2)} x {nights} night{nights > 1 ? 's' : ''}</span>
                <span>${(pricePerNight * nights).toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
            </div>
        </div>
      )}

      <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg" disabled={isSubmitting || nights <= 0}>
        {isSubmitting ? "Booking..." : "Request to Book"}
      </Button>
    </form>
  );
}
