'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useBookingHistory } from '@/hooks/use-booking-history';
import type { Ticket } from '@/lib/types';
import TicketView from '@/components/ticket-view';
import { Button } from '@/components/ui/button';
import AppHeader from '@/components/app-header';

export default function TicketPage() {
  const router = useRouter();
  const params = useParams();
  const { getTicketById, isLoaded } = useBookingHistory();
  const [ticket, setTicket] = useState<Ticket | null | undefined>(undefined);

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  useEffect(() => {
    if (isLoaded && id) {
      const foundTicket = getTicketById(id);
      setTicket(foundTicket);
    }
  }, [id, getTicketById, isLoaded]);

  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader />
      <main className="flex-1 overflow-y-auto p-4">
        <div className="mb-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

        {ticket === undefined && (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {ticket === null && (
           <div className="text-center py-20">
             <h2 className="text-2xl font-bold">Ticket Not Found</h2>
             <p className="text-muted-foreground mt-2">The ticket you are looking for does not exist.</p>
           </div>
        )}
        
        {ticket && <TicketView ticket={ticket} />}
      </main>
    </div>
  );
}
