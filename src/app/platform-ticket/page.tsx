'use client';

import { Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';
import AppHeader from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormControl } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBookingHistory } from '@/hooks/use-booking-history';
import { SimpleSelect } from '@/components/ui/simple-select';
import type { Ticket as TicketType } from '@/lib/types';
import { stations } from '@/lib/stations';
import { Combobox } from '@/components/ui/combobox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const formSchema = z.object({
  station: z.string().min(1, 'Station is required.'),
  persons: z.string(),
  paymentType: z.string(),
  fare: z.string().min(1, "Fare is required"),
});

function PlatformTicketPageContent() {
  const router = useRouter();
  const { addTicket } = useBookingHistory();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      station: '',
      persons: '1',
      paymentType: 'R-WALLET',
      fare: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const station = stations.find(s => s.code === values.station);
    if (!station) return;
    
    const personCount = parseInt(values.persons, 10);
    const totalFare = parseFloat(values.fare);

    const generateUtsNumber = () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      let randomChars = '';
      for (let i = 0; i < 4; i++) {
        randomChars += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      const randomNumbers = Math.floor(10000 + Math.random() * 90000).toString();
      return `P${randomChars}${randomNumbers}`;
    };

    const newTicket: TicketType = {
      id: uuidv4(),
      utsNumber: generateUtsNumber(),
      bookingTime: new Date().toISOString(),
      fromStation: station.name,
      toStation: station.name, // For platform ticket, from and to are same
      adults: personCount,
      children: 0,
      class: 'SECOND', // Not applicable, but required by type
      trainType: 'ORDINARY', // Not applicable
      journeyType: 'PLATFORM',
      distance: 0,
      amount: totalFare,
    };

    addTicket(newTicket);
    router.push(`/ticket/${newTicket.id}`);
  };

  const fare = parseFloat(form.watch('fare')) || 0;

  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader showBackButton={true} />
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        <Card>
          <CardHeader className="py-2 bg-muted">
            <CardTitle className="text-sm font-semibold">Book Platform Ticket</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
             <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="station"
                  render={({ field }) => (
                     <Combobox
                        options={stations}
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Select Station"
                        searchPlaceholder="Search station..."
                        emptyPlaceholder="No station found."
                      />
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="persons"
                      render={({ field }) => (
                        <SimpleSelect
                          label="No. of Persons"
                          placeholder="Select"
                          options={[...Array(4)].map((_, i) => ({ value: `${i + 1}`, label: `${i + 1}` }))}
                          value={field.value}
                          onValueChange={field.onChange}
                        />
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="paymentType"
                      render={({ field }) => (
                        <SimpleSelect
                          label="Payment Type"
                          placeholder="Select"
                          options={[
                            { value: 'R-WALLET', label: 'R-Wallet' },
                            { value: 'PAY_LATER', label: 'Pay Later' },
                            { value: 'DEBIT_CARD', label: 'Debit Card' },
                            { value: 'CREDIT_CARD', label: 'Credit Card' },
                          ]}
                          value={field.value}
                          onValueChange={field.onChange}
                        />
                      )}
                    />
                </div>

                <FormField
                  control={form.control}
                  name="fare"
                  render={({ field }) => (
                    <FormItem>
                      <Label>Enter Fare</Label>
                      <FormControl>
                        <Input type="number" placeholder="Enter total fare" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                
                 <Card>
                  <CardContent className="p-4 flex justify-between items-center">
                      <div>
                        <p className="text-sm">Total Fare</p>
                        <p className="font-bold text-2xl">₹{fare.toFixed(2)}</p>
                      </div>
                      <Button type="submit" size="lg" className="bg-gradient-to-r from-[#F15A29] to-[#FBB040] text-primary-foreground">
                        Book Ticket
                      </Button>
                  </CardContent>
                </Card>
              </form>
            </Form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}


export default function PlatformTicketPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PlatformTicketPageContent />
        </Suspense>
    )
}
