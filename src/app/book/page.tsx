'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';
import AppHeader from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormControl } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SimpleSelect } from '@/components/ui/simple-select';
import type { Ticket as TicketType } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { stations } from '@/lib/stations';
import { Input } from '@/components/ui/input';

const formSchema = z.object({
  adult: z.string(),
  child: z.string(),
  ticketType: z.string(),
  trainType: z.string(),
  class: z.string(),
  paymentType: z.string(),
  fare: z.string().min(1, "Fare is required"),
});

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2-lat1);
  const dLon = deg2rad(lon2-lon1); 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2)
    ; 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg: number) {
  return deg * (Math.PI/180)
}

function BookPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [distance, setDistance] = useState(0);

  const fromCode = searchParams.get('from');
  const toCode = searchParams.get('to');
  const fromName = searchParams.get('fromName') || 'N/A';
  const toName = searchParams.get('toName') || 'N/A';

  useEffect(() => {
    const fromStation = stations.find(s => s.code === fromCode);
    const toStation = stations.find(s => s.code === toCode);
    
    const calculatedDistance = (fromStation && toStation) 
      ? getDistance(fromStation.lat, fromStation.lon, toStation.lat, toStation.lon) 
      : Math.floor(Math.random() * (500 - 20 + 1)) + 20;
    
    setDistance(calculatedDistance);
  }, [fromCode, toCode]);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      adult: '1',
      child: '0',
      ticketType: 'JOURNEY',
      trainType: 'MAIL/EXPRESS',
      class: 'SECOND',
      paymentType: 'R-WALLET',
      fare: '',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const adultCount = parseInt(values.adult, 10);
    const childCount = parseInt(values.child, 10);
    const totalFare = parseFloat(values.fare);

    const generateUtsNumber = () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      let randomChars = '';
      for (let i = 0; i < 4; i++) {
        randomChars += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      const randomNumbers = Math.floor(10000 + Math.random() * 90000).toString();
      return `X${randomChars}${randomNumbers}`;
    };

    const newTicket: Omit<TicketType, 'id'> = {
      utsNumber: generateUtsNumber(),
      bookingTime: new Date().toISOString(),
      fromStation: fromName,
      toStation: toName,
      adults: adultCount,
      children: childCount,
      class: values.class as 'SECOND' | 'FIRST',
      trainType: values.trainType as 'ORDINARY' | 'MAIL/EXPRESS' | 'SUPERFAST',
      journeyType: values.ticketType as 'JOURNEY' | 'RETURN',
      distance: distance,
      amount: totalFare,
    };
    
    const params = new URLSearchParams();
    params.set('ticket', JSON.stringify(newTicket));
    router.push(`/payment?${params.toString()}`);
  };

  const adultCount = parseInt(form.watch('adult'), 10);
  const childCount = parseInt(form.watch('child'), 10);
  const totalPassengers = adultCount + childCount;

  const fare = parseFloat(form.watch('fare')) || 0;
  

  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader showBackButton={true} />
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        <Card>
          <CardHeader className="py-2 bg-muted">
            <CardTitle className="text-sm font-semibold">Journey Details</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2">
            <div className="flex justify-between">
              <p className="font-semibold">From: {fromName}</p>
              <p className="font-semibold">To: {toName}</p>
            </div>
            <p className="text-sm text-muted-foreground">Total Passengers: {totalPassengers}</p>
          </CardContent>
        </Card>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <Card>
              <CardContent className="p-4 grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="adult"
                  render={({ field }) => (
                    <SimpleSelect
                      label="Adult"
                      placeholder="Select"
                      options={[...Array(4)].map((_, i) => ({ value: `${i + 1}`, label: `${i + 1}` }))}
                      value={field.value}
                      onValueChange={field.onChange}
                    />
                  )}
                />
                <FormField
                  control={form.control}
                  name="child"
                  render={({ field }) => (
                    <SimpleSelect
                      label="Child (5-11 Yrs)"
                      placeholder="Select"
                      options={[...Array(5)].map((_, i) => ({ value: `${i}`, label: `${i}` }))}
                      value={field.value}
                      onValueChange={field.onChange}
                    />
                  )}
                />
                <FormField
                  control={form.control}
                  name="ticketType"
                  render={({ field }) => (
                    <SimpleSelect
                      label="Ticket Type"
                      placeholder="Select"
                      options={[
                        { value: 'JOURNEY', label: 'Journey' },
                        { value: 'RETURN', label: 'Return' },
                      ]}
                      value={field.value}
                      onValueChange={field.onChange}
                    />
                  )}
                />
                <FormField
                  control={form.control}
                  name="trainType"
                  render={({ field }) => (
                    <SimpleSelect
                      label="Train Type"
                      placeholder="Select"
                      options={[
                        { value: 'ORDINARY', label: 'Ordinary' },
                        { value: 'MAIL/EXPRESS', label: 'Mail/Express' },
                        { value: 'SUPERFAST', label: 'Superfast' },
                      ]}
                      value={field.value}
                      onValueChange={field.onChange}
                    />
                  )}
                />
                 <FormField
                  control={form.control}
                  name="class"
                  render={({ field }) => (
                    <SimpleSelect
                      label="Class"
                      placeholder="Select"
                      options={[
                        { value: 'SECOND', label: 'Second' },
                        { value: 'FIRST', label: 'First' },
                      ]}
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
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="concession" />
                  <Label htmlFor="concession" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Avail Concession
                  </Label>
                </div>
                <p className="text-xs text-muted-foreground">Concessions not applicable on cards for journey/season tickets.</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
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
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm">Total Fare</p>
                    <p className="font-bold text-2xl">₹{fare.toFixed(2)}</p>
                  </div>
                  <Button type="submit" size="lg" className="bg-primary text-primary-foreground">
                    Book Ticket
                  </Button>
              </CardContent>
            </Card>
          </form>
        </Form>
      </main>
    </div>
  );
}


export default function BookPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <BookPageContent />
        </Suspense>
    )
}
