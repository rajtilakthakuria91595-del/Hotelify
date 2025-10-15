import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { bookings, rooms } from "@/lib/data";
import { format } from "date-fns";
import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";


export default function BookingsPage() {

    const bookingsWithRoomNames = bookings.map(booking => {
        const room = rooms.find(r => r.id === booking.roomId);
        return {
            ...booking,
            roomName: room?.name || 'Unknown Room',
        }
    });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bookings</CardTitle>
        <CardDescription>A list of all recent bookings.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Date Range</TableHead>
              <TableHead className="text-right">Total Price</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookingsWithRoomNames.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>
                  <div className="font-medium">{booking.userName}</div>
                  <div className="text-sm text-muted-foreground">ID: {booking.userId}</div>
                </TableCell>
                <TableCell>{booking.roomName}</TableCell>
                <TableCell>
                  {format(new Date(booking.startDate), 'LLL dd, y')} - {format(new Date(booking.endDate), 'LLL dd, y')}
                </TableCell>
                <TableCell className="text-right">${booking.totalPrice.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">Cancel Booking</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
