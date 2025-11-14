'use client';

import { useState, useMemo, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { ArrowLeft, Ticket } from 'lucide-react';
import AppHeader from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useBookingHistory } from '@/hooks/use-booking-history';
import { stations } from '@/lib/stations';
import type { Ticket as TicketType, Station } from '@/lib/types';
import { SimpleSelect } from '@/components/ui/simple-select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Form, FormField, FormItem, FormControl } from '@/components/ui/form';

const formSchema = z.object({
  adults: z.string(),
  children: z.string(),
  ticketType: z.string(),
  trainType: z.string(),
  class: z.string(),
  paymentType: z.string(),
  availConcession: z.boolean(),
});

const numberOptions = (max: number) => Array.from({ length: max + 1 }, (_, i) => ({ value: i.toString(), label: i.toString() }));

export default function BookPage() {
  const router = useRouter();
  const params = useParams();
  const { addTicket } = useBookingHistory();
  const [fare, setFare] = useState(0);

  const [fromStation, toStation] = useMemo(() => {
    const details = Array.isArray(params.details) ? params.details : [];
    const fromCode = details[0] || '';
    const toCode = details[1] || '';
    const from = stations.find((s) => s.code === fromCode);
    const to = stations.find((s) => s.code === toCode);
    return [from, to];
  }, [params.details]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      adults: '1',
      children: '0',
      ticketType: 'JOURNEY',
      trainType: 'MAIL/EXPRESS',
      class: 'SECOND',
      paymentType: 'RWALLET',
      availConcession: false,
    },
  });

  const { watch } = form;
  const formValues = watch();

  useEffect(() => {
    // Random fare calculation logic
    const distance = Math.floor(Math.random() * (500 - 20 + 1)) + 20;
    let baseFare = distance * 0.35;
    if (formValues.trainType === 'MAIL/EXPRESS') baseFare *= 1.2;
    if (formValues.trainType === 'SUPERFAST') baseFare *= 1.5;
    if (formValues.class === 'FIRST') baseFare *= 2;

    const adultCount = parseInt(formValues.adults, 10) || 0;
    const childCount = parseInt(formValues.children, 10) || 0;
    const totalFare = (adultCount * baseFare) + (childCount * baseFare / 2);
    
    setFare(Math.round(totalFare / 5) * 5); // Round to nearest 5
  }, [formValues]);


  if (!fromStation || !toStation) {
    return (
      <div className="flex flex-col h-screen bg-background">
        <AppHeader />
        <main className="flex-1 p-4">
          <Button variant="ghost" onClick={() => router.push('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div className="text-center py-20">
            <h1 className="text-2xl font-bold">Invalid Stations</h1>
            <p className="text-muted-foreground">The selected stations are not valid. Please go back and select again.</p>
          </div>
        </main>
      </div>
    );
  }

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const distance = Math.floor(Math.random() * (500 - 20 + 1)) + 20;
    
    const newTicket: TicketType = {
      id: uuidv4(),
      utsNumber: `UTS${Math.random().toString().slice(2, 12)}`,
      bookingTime: new Date().toISOString(),
      fromStation: fromStation.name,
      toStation: toStation.name,
      adults: parseInt(values.adults, 10),
      children: parseInt(values.children, 10),
      class: values.class as 'SECOND' | 'FIRST',
      trainType: values.trainType as 'ORDINARY' | 'MAIL/EXPRESS' | 'SUPERFAST',
      journeyType: values.ticketType === 'JOURNEY' ? 'JOURNEY' : 'RETURN',
      distance: distance,
      amount: fare,
    };

    addTicket(newTicket);
    router.push(`/ticket/${newTicket.id}`);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader />
      <main className="flex-1 overflow-y-auto p-4">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <Card className="shadow-lg mt-4">
          <CardHeader className="bg-[#FF8A3C] py-2 rounded-t-lg">
            <CardTitle className="text-sm font-bold text-center text-primary-foreground flex items-center justify-center">
              <Ticket className="w-4 h-4 mr-2" />
              NORMAL BOOKING
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="adults" render={({ field }) => (
                    <FormItem>
                      <SimpleSelect label="Adult" placeholder="Select" options={numberOptions(4)} {...field} />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="children" render={({ field }) => (
                    <FormItem>
                      <SimpleSelect label="Child" placeholder="Select" options={numberOptions(4)} {...field} />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="ticketType" render={({ field }) => (
                    <FormItem>
                      <SimpleSelect label="Ticket Type" placeholder="Select" options={[{ value: 'JOURNEY', label: 'JOURNEY (J)' }]} {...field} />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="trainType" render={({ field }) => (
                    <FormItem>
                      <SimpleSelect label="Train Type" placeholder="Select" options={[
                        { value: 'ORDINARY', label: 'ORDINARY' },
                        { value: 'MAIL/EXPRESS', label: 'MAIL/EXPRESS' },
                        { value: 'SUPERFAST', label: 'SUPERFAST' }
                      ]} {...field} />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="class" render={({ field }) => (
                    <FormItem>
                      <SimpleSelect label="Class" placeholder="Select" options={[
                        { value: 'SECOND', label: 'SECOND (II)' },
                        { value: 'FIRST', label: 'FIRST (I)' }
                      ]} {...field} />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="paymentType" render={({ field }) => (
                    <FormItem>
                      <SimpleSelect label="Payment Type" placeholder="Select" options={[{ value: 'RWALLET', label: 'RWALLET' }]} {...field} />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="availConcession" render={({ field }) => (
                   <FormItem className="flex items-center space-x-2 pt-2">
                     <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                     </FormControl>
                     <Label htmlFor="availConcession" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                       Avail concession
                     </Label>
                   </FormItem>
                )} />

                <Separator className="my-4" />

                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-primary font-bold">Source Station</span>
                        <span className="text-primary font-bold">Destination Station</span>
                    </div>
                     <div className="flex justify-between font-bold">
                        <span>{fromStation.name}</span>
                        <span>{toStation.name}</span>
                    </div>
                     <p><span className="font-bold">Via:</span> DIVA-ERS-TVC</p>
                </div>
                
                 <Separator className="my-4" />

                <div className="space-y-1 text-sm">
                    <p>
                        <span className="font-bold">Adult:</span> {form.getValues('adults')}{' '}
                        <span className="font-bold">Child:</span> {form.getValues('children')}{' '}
                        <span className="font-bold">Escort:</span>
                    </p>
                     <p>
                        <span className="font-bold">Ticket Type:</span> {form.getValues('ticketType')}{' '}
                        <span className="font-bold ml-4">Class Type:</span> {form.getValues('class')}
                    </p>
                    <p><span className="font-bold">Train Type:</span> {form.getValues('trainType')}</p>
                </div>

                <div className="bg-muted p-2 text-center rounded-md">
                    <p className="font-bold">Total Fare: ₹ {fare}</p>
                </div>
                
                <p className="text-center text-primary text-xs font-semibold">
                    Kindly check Next Upcoming trains for your selected journey before Ticket Booking.
                </p>

                <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-[#FF7E27] to-[#FFA85C]">BOOK TICKET</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <div className="mt-4 aspect-video bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
            Video Placeholder
        </div>
      </main>
    </div>
  );
}
