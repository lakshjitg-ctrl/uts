import type { Ticket } from '@/lib/types';
import { format } from 'date-fns';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';

const QrCodePlaceholder = () => (
    <svg width="100" height="100" viewBox="0 0 100 100" className="mx-auto" xmlns="http://www.w3.org/2000/svg">
        <path fill="#000" d="M0 0h30v30H0z M10 10h10v10H10z M70 0h30v30H70z M80 10h10v10H80z M0 70h30v30H0z M10 80h10v10H10z M40 0h10v10H40z M60 0h10v10H60z M0 40h10v10H0z M0 60h10v10H0z M40 40h30v30H40z M50 50h10v10H50z M90 40h10v10H90z M90 60h10v10H90z M40 90h10v10H40z M60 90h10v10H60z M90 90h10v10H90z M70 70h30v10H70z M40 20h10v10H40z M20 40h10v10H20z M20 70h10v10H20z M70 40h10v10H70z M70 20h10v10H70z"/>
    </svg>
);


export default function TicketView({ ticket }: { ticket: Ticket }) {
  const formattedBookingTime = format(new Date(ticket.bookingTime), 'dd-MMM-yyyy, HH:mm:ss');
  
  return (
    <Card className="max-w-md mx-auto shadow-2xl border-2 border-primary">
      <div className="bg-primary text-primary-foreground text-center p-2">
        <h2 className="font-bold text-lg">JOURNEY TICKET</h2>
      </div>
      <CardContent className="p-4 space-y-4">
        <div className="text-center">
            <h3 className="text-xl font-bold text-primary">UTS Number</h3>
            <p className="font-mono text-lg tracking-wider">{ticket.utsNumber}</p>
        </div>
        
        <Separator />
        
        <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
                <p className="font-bold">From Station:</p>
                <p>{ticket.fromStation}</p>
            </div>
            <div>
                <p className="font-bold">To Station:</p>
                <p>{ticket.toStation}</p>
            </div>
             <div>
                <p className="font-bold">Booking Time:</p>
                <p>{formattedBookingTime}</p>
            </div>
            <div>
                <p className="font-bold">Train Type:</p>
                <p>{ticket.trainType}</p>
            </div>
             <div>
                <p className="font-bold">Class:</p>
                <p>{ticket.class}</p>
            </div>
            <div>
                <p className="font-bold">Distance:</p>
                <p>{ticket.distance} km</p>
            </div>
        </div>

        <Separator />

        <div className="grid grid-cols-3 gap-2 text-center">
            <div>
                <p className="font-bold text-sm">ADULT</p>
                <p className="text-lg">{ticket.adults}</p>
            </div>
            <div>
                <p className="font-bold text-sm">CHILD</p>
                <p className="text-lg">{ticket.children}</p>
            </div>
            <div>
                <p className="font-bold text-sm">AMOUNT</p>
                <p className="text-lg font-bold">₹ {ticket.amount}</p>
            </div>
        </div>
        
        <Separator />

        <div className="pt-2">
            <QrCodePlaceholder />
        </div>

        <div className="text-center text-xs text-muted-foreground pt-2">
            <p>IRCTC TRANSACTION ID: {Math.floor(1000000000 + Math.random() * 9000000000)}</p>
            <p>Have a pleasant journey.</p>
        </div>
      </CardContent>
    </Card>
  );
}
