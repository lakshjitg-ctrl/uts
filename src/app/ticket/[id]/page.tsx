'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useBookingHistory } from '@/hooks/use-booking-history';
import type { Ticket } from '@/lib/types';
import TicketView from '@/components/ticket-view';
import { Button } from '@/components/ui/button';
import AppHeader from '@/components/app-header';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function TicketPage() {
  const router = useRouter();
  const params = useParams();
  const { getTicketById, isLoaded } = useBookingHistory();
  const [ticket, setTicket] = useState<Ticket | null | undefined>(undefined);
  const { toast } = useToast();

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  useEffect(() => {
    if (isLoaded && id) {
      const foundTicket = getTicketById(id);
      setTicket(foundTicket);
    }
  }, [id, getTicketById, isLoaded]);

  const handleActionClick = (action: string) => {
    toast({
      title: 'Feature Not Implemented',
      description: `${action} is not yet available.`,
    });
  }

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24">
      <AppHeader />
      <main className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center mb-4">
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
             <Button variant="ghost" onClick={() => router.back()} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
             </Button>
             <h2 className="text-2xl font-bold">Ticket Not Found</h2>
             <p className="text-muted-foreground mt-2">The ticket you are looking for does not exist.</p>
           </div>
        )}
        
        {ticket && (
          <>
            <TicketView ticket={ticket} />
            <div className="max-w-md mx-auto mt-4 text-center text-xs text-muted-foreground space-y-4">
              <p>
                It is recommended not to perform factory reset or change your handset whenever you are having valid ticket in the mobile.
                <Link href="#" className="text-blue-600 underline ml-1">Click for Changing Handset with Valid Ticket</Link>
              </p>
              <p className="font-bold text-primary">
                FOR MEDICAL EMERGENCY / FIRST AID, CONTACT TICKET CHECKING STAFF/GUARD OR DIAL 139
              </p>
            </div>
            <div className="max-w-md mx-auto mt-4 space-y-2">
              <Button size="lg" className="w-full bg-gradient-to-r from-[#FF7E27] to-[#FFA85C]" onClick={() => handleActionClick('QR Code')}>OPEN QR CODE</Button>
              <Button size="lg" className="w-full bg-gradient-to-r from-[#FF7E27] to-[#FFA85C]" onClick={() => handleActionClick('Next Trains')}>NEXT TRAINS TO {ticket.toStation}</Button>
              <Button size="lg" className="w-full bg-gradient-to-r from-[#FF7E27] to-[#FFA85C]" onClick={() => router.push('/')}>OK</Button>
            </div>
          </>
        )}
      </main>
      {ticket && (
        <div className="fixed bottom-4 left-4">
            <Button size="icon" className="rounded-full w-12 h-12 bg-gray-800 text-white shadow-lg hover:bg-gray-700">
                N
            </Button>
        </div>
      )}
    </div>
  );
}
