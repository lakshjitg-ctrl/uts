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
import Image from 'next/image';

const IRLogoSVG = `
<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fill="#000000" stroke="#000000">
  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
  <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
  <g id="SVGRepo_iconCarrier">
    <path d="M256 0c-4.9 0-9.8.9-14.4 2.8-14.2 5.5-26.4 15-35.3 27.2-8.5 11.5-13.8 24.8-15.4 38.8-1.7 14.5 0 29.2 5.1 42.8 5.3 14 13.9 26.6 25.1 36.8 11.3 10.1 24.9 17.6 39.7 21.9 14.6 4.2 30 5.1 44.9 2.5 15.3-2.6 29.5-8.8 41.8-17.9 12.1-9 21.8-20.7 28.3-34.1 6.3-13.1 9.4-27.4 8.9-41.8-1.5-18.7-9.4-36.4-22.3-50.6-12.8-14-30-23.7-48.8-28.1-5.1-1.2-10.3-1.8-15.5-1.8zm-26.6 15.6c1.8-.1 3.6 0 5.4.1 14.7.7 28.9 4.3 41.7 10.3 12.8 6 23.7 14.3 32.2 24.5 8.3 10 14.1 21.6 16.8 33.9 2.7 12.3 2.3 25.2-1.2 37.3-3.6 12.3-10.2 23.6-19.3 32.8-8.9 9-20.1 15.6-32.4 19.3-12.1 3.6-25 4.1-37.4 1.3-12.6-2.8-24.5-8.8-34.6-17.1-10.1-8.3-18.2-18.8-23.5-30.7-5.2-11.7-7.4-24.4-6.5-37.1 1.2-15.7 6.9-30.8 16.4-43.2 9.5-12.3 22.5-21.7 36.5-27.6 5.9-2.5 12-4.1 18.2-4.8z" fill="#ffffff" stroke-width="0.3"></path>
    <path d="m184.2 403-10-16.8-11.4 19.1c-1 1.6-2.6 2.6-4.4 2.8h-19.3c-1.3 0-2.5-.5-3.4-1.4-1-.9-1.5-2.2-1.4-3.5l34.1-57.2-30.2-53.7c-.8-1.5-.9-3.2-.4-4.8.6-1.6 1.9-2.8 3.5-3.2h20.2c1.7-.1 3.3.7 4.3 2.1l23.5 41.7 22.8-41.7c1-1.5 2.6-2.3 4.3-2.1h19.3c1.7.3 3 1.5 3.5 3.2.5 1.6.4 3.3-.4 4.8l-29.5 52.4 33.3 58.5c.8 1.4.9 3.1.3 4.7-.5 1.6-1.8 2.8-3.4 3.2h-20.2c-1.7 0-3.3-.8-4.2-2.2l-23.4-41-10.7 18zm145-1.3c-1-1-1.5-2.2-1.4-3.5l.3-6c1.3 2.5 2.8 4.9 4.7 7 1.9 2.2 4.1 4 6.7 5.5 2.6 1.5 5.5 2.6 8.5 3.4 3 .8 6.2 1.2 9.4 1.2 15.5 0 28.5-4.8 38.3-13.8 9.7-8.9 14.8-21.1 14.8-35.8.1-15.4-4.9-28.3-14.4-38-9.4-9.6-22.1-14.7-36.8-14.7-14.1 0-26.6 4.7-36.8 13.5-10.2 8.8-15.5 20.6-15.5 34.4 0 3.3.4 6.6 1.1 9.9h30.1c-.2-1.3-.3-2.6-.3-3.9 0-6.1 2-11.4 5.8-15.4 3.7-4 8.7-6.1 14.4-6.1 5.3 0 9.8 1.9 13.2 5.5 3.3 3.5 5 7.9 5 12.8 0 5-1.7 9.4-5 13.2-3.3 3.7-7.9 5.7-13.2 5.7-3.2 0-6.3-.7-9.2-2s-5.4-3.3-7.6-5.8l-6.3-7.2-18.7.4zm-216.7-194c-11.4 0-21.2 4-29 11.7s-11.7 17.5-11.7 29 4 21.2 11.7 29 17.5 11.7 29 11.7 21.2-4 29-11.7 11.7-17.5 11.7-29-4-21.2-11.7-29-17.6-11.7-29-11.7z" fill-rule="evenodd"></path>
  </g>
</svg>
`;
const irLogoBase64 = Buffer.from(IRLogoSVG).toString('base64');
const irLogoDataUri = `data:image/svg+xml;base64,${irLogoBase64}`;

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
                            <div style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                background: 'white',
                                padding: '4px',
                                borderRadius: '4px'
                            }}>
                                <Image src={irLogoDataUri} alt="Indian Railways Logo" width={48} height={48} />
                            </div>
                        </div>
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
