'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Combobox } from '@/components/ui/combobox';
import { stations } from '@/lib/stations';
import { useBookingHistory } from '@/hooks/use-booking-history';
import { useToast } from '@/hooks/use-toast';

const stationOptions = stations.map((s) => ({ value: s.code, label: `${s.name} (${s.code})` }));

const formSchema = z.object({
  from: z.string().min(1, 'Departure station is required.'),
  to: z.string().min(1, 'Destination station is required.'),
  adults: z.string().min(1),
  children: z.string().min(1),
  class: z.literal('SECOND'),
  trainType: z.literal('ORDINARY'),
}).refine(data => data.from !== data.to, {
  message: "Departure and destination stations cannot be the same.",
  path: ["to"],
});

export default function BookingForm() {
  const router = useRouter();
  const { addTicket } = useBookingHistory();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      from: '',
      to: '',
      adults: '1',
      children: '0',
      class: 'SECOND',
      trainType: 'ORDINARY',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const fromStation = stations.find(s => s.code === values.from)?.name;
    const toStation = stations.find(s => s.code === values.to)?.name;

    if (!fromStation || !toStation) {
      toast({ title: 'Error', description: 'Invalid station selection.', variant: 'destructive' });
      return;
    }
    
    // Generate random values
    const distance = Math.floor(Math.random() * (1000 - 50 + 1)) + 50;
    const baseFare = 0.5; // 0.5 currency per km
    const adultFare = parseInt(values.adults) * distance * baseFare;
    const childFare = parseInt(values.children) * distance * baseFare * 0.5;
    const totalAmount = Math.ceil(adultFare + childFare);
    const utsNumber = `D${Math.floor(10000000000000 + Math.random() * 90000000000000)}`;

    const newTicket = {
      id: uuidv4(),
      utsNumber,
      bookingTime: new Date().toISOString(),
      fromStation,
      toStation,
      adults: parseInt(values.adults),
      children: parseInt(values.children),
      class: values.class,
      trainType: values.trainType,
      distance: distance,
      amount: totalAmount,
    };
    
    addTicket(newTicket);
    toast({
      title: 'Booking Successful!',
      description: 'Your ticket has been generated.',
    });
    router.push(`/ticket/${newTicket.id}`);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="from"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>DEPART FROM</FormLabel>
              <Combobox
                options={stationOptions}
                value={field.value}
                onChange={field.onChange}
                placeholder="Select departure station..."
                searchPlaceholder="Search station..."
                emptyPlaceholder="No station found."
              />
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="to"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>GOING TO</FormLabel>
              <Combobox
                options={stationOptions}
                value={field.value}
                onChange={field.onChange}
                placeholder="Select destination station..."
                searchPlaceholder="Search station..."
                emptyPlaceholder="No station found."
              />
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="adults"
            render={({ field }) => (
              <FormItem>
                <FormLabel>ADULT</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {[...Array(4)].map((_, i) => <SelectItem key={i + 1} value={`${i + 1}`}>{i + 1}</SelectItem>)}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="children"
            render={({ field }) => (
              <FormItem>
                <FormLabel>CHILD</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {[...Array(4)].map((_, i) => <SelectItem key={i} value={`${i}`}>{i}</SelectItem>)}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>
        <Button type="submit" className="w-full" size="lg">GET FARE</Button>
      </form>
    </Form>
  );
}
