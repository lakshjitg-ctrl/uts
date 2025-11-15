'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useBookingHistory } from '@/hooks/use-booking-history';
import type { Ticket } from '@/lib/types';
import TicketView from '@/components/ticket-view';
import { Button } from '@/components/ui/button';
import AppHeader from '@/components/app-header';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import QRCode from 'react-qr-code';

export default function TicketPage() {
  const router = useRouter();
  const params = useParams();
  const { getTicketById, isLoaded } = useBookingHistory();
  const [ticket, setTicket] = useState<Ticket | null | undefined>(undefined);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  useEffect(() => {
    if (isLoaded && id) {
      const foundTicket = getTicketById(id);
      setTicket(foundTicket);
    }
  }, [id, getTicketById, isLoaded]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-1 overflow-y-auto">
        <div className="flex items-center px-4 pt-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

        <div className="p-4">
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
            
            {ticket && (
              <>
                <TicketView ticket={ticket} />
                <div className="max-w-md mx-auto mt-6 text-center text-xs text-muted-foreground space-y-4">
                  <p>
                    It is recommended not to perform factory reset or change your handset whenever you are having valid ticket in the mobile.
                    <Link href="#" className="text-blue-600 underline ml-1">Click for Changing Handset with Valid Ticket</Link>
                  </p>
                  <p className="font-bold text-red-600">
                    FOR MEDICAL EMERGENCY / FIRST AID, CONTACT TICKET CHECKING STAFF/GUARD OR DIAL 139
                  </p>
                </div>
                <div className="max-w-md mx-auto mt-4 space-y-2 pb-24">
                  <Dialog open={isQrModalOpen} onOpenChange={setIsQrModalOpen}>
                    <DialogTrigger asChild>
                      <Button size="lg" className="w-full bg-gradient-to-r from-[#FF7E27] to-[#FFA85C]">OPEN QR CODE</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] bg-white">
                      <DialogHeader>
                        <DialogTitle className="text-center">Scan QR Code</DialogTitle>
                      </DialogHeader>
                      <div className="p-4 bg-white rounded-lg flex justify-center">
                        <QRCode value={ticket.utsNumber} />
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button size="lg" className="w-full bg-gradient-to-r from-[#FF7E27] to-[#FFA85C]" onClick={() => router.push('/')}>NEXT TRAINS TO {ticket.toStation.toUpperCase()}</Button>
                  <Button size="lg" className="w-full bg-gradient-to-r from-[#FF7E27] to-[#FFA85C]" onClick={() => router.push('/')}>OK</Button>
                </div>
              </>
            )}
        </div>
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
