'use client';

import Link from 'next/link';
import { ArrowLeft, History as HistoryIcon, Ticket, Loader2 } from 'lucide-react';
import AppHeader from '@/components/app-header';
import { useBookingHistory } from '@/hooks/use-booking-history';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

export default function HistoryPage() {
  const { tickets, isLoaded, clearHistory } = useBookingHistory();

  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader />
      <main className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center justify-between mb-4">
          <Link href="/" passHref>
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Booking History</h1>
          <Button variant="destructive" size="sm" onClick={clearHistory} disabled={!isLoaded || tickets.length === 0}>
            Clear
          </Button>
        </div>

        {!isLoaded ? (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        ) : tickets.length === 0 ? (
          <div className="text-center py-20">
            <HistoryIcon className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-muted-foreground">Your booking history is empty.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tickets.map((ticket) => (
              <Link href={`/ticket/${ticket.id}`} key={ticket.id} passHref>
                <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center">
                      <Ticket className="h-8 w-8 text-primary mr-4" />
                      <div>
                        <p className="font-semibold">
                          {ticket.fromStation} to {ticket.toStation}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Booked on {format(new Date(ticket.bookingTime), 'dd MMM yyyy, hh:mm a')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">₹{ticket.amount}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
