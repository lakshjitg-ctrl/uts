'use client';

import Link from 'next/link';
import { ArrowLeft, History as HistoryIcon, Loader2, Search } from 'lucide-react';
import AppHeader from '@/components/app-header';
import { useBookingHistory } from '@/hooks/use-booking-history';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { stations } from '@/lib/stations';

export default function HistoryPage() {
  const { tickets, isLoaded, clearHistory } = useBookingHistory();

  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader showBackButton={true} />
      <main className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">Show Ticket</h1>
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
            {tickets.map((ticket) => {
              const fromStation = stations.find(s => s.name === ticket.fromStation);
              const toStation = stations.find(s => s.name === ticket.toStation);
              return (
              <Card key={ticket.id} className="shadow-lg relative overflow-hidden bg-white">
                <CardContent className="p-0">
                  <div className="bg-primary/90 text-primary-foreground px-4 py-1 flex justify-between items-center">
                    <span className="font-semibold text-sm">{ticket.journeyType} (M-TICKET)</span>
                    <span className="font-semibold text-sm">FARE: ₹ {ticket.amount.toFixed(2)}</span>
                  </div>
                  <div className="p-3 space-y-1">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-24 h-24 border-4 border-gray-400 rounded-full flex items-center justify-center opacity-30">
                        <span className="text-xl font-bold text-[#707070] transform -rotate-12">BOOKED</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 items-start relative z-10">
                       <div className="flex items-start gap-2">
                          <div className="w-5 h-5 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0 bg-[#F2653C]">S</div>
                          <div>
                            <p className="font-bold text-sm leading-tight text-black">{fromStation?.name || ticket.fromStation}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 justify-start">
                          <div className="w-5 h-5 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0 bg-[#F2653C]">D</div>
                          <div>
                            <p className="font-bold text-sm leading-tight text-black">{toStation?.name || ticket.toStation}</p>
                          </div>
                        </div>
                    </div>
                    <div className="relative z-10 text-xs text-muted-foreground">
                      <p>Via: {fromStation?.code}-{toStation?.code}</p>
                      <p>ADULT: {ticket.adults} CHILD: {ticket.children}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 relative z-10 text-xs text-black">
                      <div>
                        <p>{ticket.class}</p>
                      </div>
                      <div>
                        <p>{ticket.trainType.replace('/EXPRESS', ' / EXP')}</p>
                      </div>
                    </div>
                     <div className="grid grid-cols-2 gap-4 relative z-10 text-xs text-muted-foreground">
                      <div>
                        <p>BOOKING DATE: {format(new Date(ticket.bookingTime), 'dd/MM/yyyy HH:mm')}</p>
                      </div>
                      <div>
                        <p>UTS NO.: <span className="text-accent-foreground">{ticket.utsNumber}</span></p>
                      </div>
                    </div>
                  </div>
                  <div className="border-t grid grid-cols-2">
                    <Link href={`/ticket/${ticket.id}`} passHref>
                      <Button variant="ghost" className="w-full justify-center rounded-none text-accent-foreground font-bold h-9">
                        <ArrowLeft className="mr-2 h-4 w-4 transform rotate-180" /> VIEW TICKET
                      </Button>
                    </Link>
                    <div className="border-l">
                      <Button variant="ghost" className="w-full justify-center rounded-none text-accent-foreground font-bold h-9 bg-[#F2653C] text-white">
                        <Search className="mr-2 h-4 w-4" /> SHOW TICKET
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )})}
          </div>
        )}
      </main>
    </div>
  );
}
