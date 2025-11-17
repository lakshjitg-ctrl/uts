'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import QRCode from 'react-qr-code';
import { v4 as uuidv4 } from 'uuid';

import AppHeader from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBookingHistory } from '@/hooks/use-booking-history';
import type { Ticket as TicketType } from '@/lib/types';
import { Loader2 } from 'lucide-react';

function PaymentPageContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { addTicket } = useBookingHistory();
    const [ticketData, setTicketData] = useState<Omit<TicketType, 'id'> | null>(null);

    useEffect(() => {
        const ticketString = searchParams.get('ticket');
        if (ticketString) {
            try {
                const parsedTicket = JSON.parse(ticketString);
                setTicketData(parsedTicket);
            } catch (error) {
                console.error("Failed to parse ticket data", error);
                router.push('/');
            }
        }
    }, [searchParams, router]);

    if (!ticketData) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }
    
    const paymentAmount = (ticketData.amount / 2).toFixed(2);
    const upiId = 'lakshjitg@okaxis';
    const payeeName = 'Lakshjit Gaurkhede';
    const upiUrl = `upi://pay?pa=${upiId}&pn=${payeeName}&am=${paymentAmount}&cu=INR`;
    
    const handleConfirmBooking = () => {
        const finalTicket: TicketType = {
            id: uuidv4(),
            ...ticketData,
        };
        addTicket(finalTicket);
        router.push(`/ticket/${finalTicket.id}`);
    };

    return (
        <div className="flex flex-col h-screen bg-background">
            <AppHeader showBackButton={true} />
            <main className="flex-1 overflow-y-auto p-4 space-y-4">
                <Card>
                    <CardHeader className="py-2 bg-muted">
                        <CardTitle className="text-sm font-semibold text-center">Scan & Pay</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 flex flex-col items-center justify-center space-y-4">
                        <div className="p-4 bg-white rounded-lg border">
                            <QRCode value={upiUrl} size={256} />
                        </div>
                        <div className="text-center">
                            <p className="font-semibold">Lakshjit Gaurkhede</p>
                            <p className="text-sm text-muted-foreground">UPI ID: {upiId}</p>
                            <p className="text-2xl font-bold mt-2">Amount: ₹{paymentAmount}</p>
                            <p className="text-xs text-muted-foreground">(Half of total fare: ₹{ticketData.amount.toFixed(2)})</p>
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardContent className="p-4">
                        <p className="text-xs text-muted-foreground text-center mb-4">
                            After successful payment, please click the button below to confirm your ticket.
                        </p>
                        <Button onClick={handleConfirmBooking} size="lg" className="w-full bg-gradient-to-r from-[#F15A29] to-[#FBB040] text-primary-foreground">
                            Confirm Ticket Booking
                        </Button>
                    </CardContent>
                </Card>

            </main>
        </div>
    );
}

export default function PaymentPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PaymentPageContent />
        </Suspense>
    );
}
