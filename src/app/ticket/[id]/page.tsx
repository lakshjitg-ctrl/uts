'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useBookingHistory } from '@/hooks/use-booking-history';
import type { Ticket } from '@/lib/types';
import TicketView from '@/components/ticket-view';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import QRCode from 'react-qr-code';
import AppHeader from '@/components/app-header';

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
      <AppHeader showBackButton={true} variant="white" />
      <main className="flex-1 overflow-y-auto">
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
                      <Button size="lg" className="w-full bg-gradient-to-r from-[#F15A29] to-[#FBB040]">OPEN QR CODE</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] bg-white">
                      <DialogHeader>
                        <DialogTitle className="text-center">Scan QR Code</DialogTitle>
                      </DialogHeader>
                      <div className="p-4 bg-white rounded-lg flex justify-center">
                        <div style={{ height: "auto", margin: "0 auto", maxWidth: 256, width: "100%", position: 'relative' }}>
                            <QRCode
                                value={JSON.stringify({
                                    uts: ticket.utsNumber,
                                    from: ticket.fromStation,
                                    to: ticket.toStation,
                                    date: ticket.bookingTime,
                                })}
                                viewBox={`0 0 256 256`}
                                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                level="H"
                            />
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button size="lg" className="w-full bg-gradient-to-r from-[#F15A29] to-[#FBB040]" onClick={() => router.push('/')}>NEXT TRAINS TO {ticket.toStation.toUpperCase()}</Button>
                  <Button size="lg" className="w-full bg-gradient-to-r from-[#F15A29] to-[#FBB040]" onClick={() => router.push('/history')}>OK</Button>
                </div>
              </>
            )}
        </div>
      </main>
      {ticket && (
        <div className="fixed bottom-4 left-4">
            <Button size="icon" className="rounded-full w-12 h-12 bg-gray-800 text-white shadow-lg hover:bg-gray-700" onClick={() => router.back()}>
                N
            </Button>
        </div>
      )}
    </div>
  );
}
