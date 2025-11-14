'use client';

import { useMemo } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { ArrowRightLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Combobox } from '@/components/ui/combobox';
import { stations } from '@/lib/stations';
import { useBookingHistory } from '@/hooks/use-booking-history';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import type { Ticket } from '@/lib/types';

const formSchema = z.object({
  bookingType: z.enum(['paperless', 'paper']),
  from: z.string().min(1, 'Departure station is required.'),
  to: z.string().min(1, 'Destination station is required.'),
}).refine(data => data.from !== data.to, {
  message: "Departure and destination stations cannot be the same.",
  path: ["to"],
});

export default function BookingForm() {
  const router = useRouter();
  const { addTicket } = useBookingHistory();
  const { toast } = useToast();

  const stationOptions = useMemo(() => 
    stations.map((s) => ({ value: s.code, label: `${s.name} (${s.code})` })),
    []
  );

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      bookingType: 'paperless',
      from: '',
      to: '',
    },
  });

  const { setValue, watch } = form;
  const { from, to } = watch();

  const handleSwapStations = () => {
    setValue('from', to);
    setValue('to', from);
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    const fromStation = stations.find(s => s.code === values.from);
    const toStation = stations.find(s => s.code === values.to);

    if (!fromStation || !toStation) {
      toast({ title: 'Error', description: 'Invalid station selection.', variant: 'destructive' });
      return;
    }

    const distance = Math.floor(Math.random() * (500 - 20 + 1)) + 20; // Random distance between 20km and 500km
    const amount = Math.round((distance * 1.25) / 5) * 5; // Calculate fare and round to nearest 5
    
    const newTicket: Ticket = {
      id: uuidv4(),
      utsNumber: `UTS${Math.random().toString().slice(2, 12)}`,
      bookingTime: new Date().toISOString(),
      fromStation: fromStation.name,
      toStation: toStation.name,
      adults: 1,
      children: 0,
      class: 'SECOND',
      trainType: 'ORDINARY',
      distance: distance,
      amount: amount,
    };

    addTicket(newTicket);
    router.push(`/ticket/${newTicket.id}`);
  }

  const handleNextTrains = () => {
    toast({
        title: 'Feature Not Implemented',
        description: 'Showing next trains is not yet available.',
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="bookingType"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex justify-around"
                >
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="paperless" />
                    </FormControl>
                    <Label htmlFor="paperless" className="font-normal text-foreground/80">Book & Travel (Paperless)</Label>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="paper" />
                    </FormControl>
                    <Label htmlFor="paper" className="font-normal text-foreground/80">Book & Print (Paper)</Label>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="flex items-center justify-between gap-2">
            <div className="w-full">
              <FormField
                control={form.control}
                name="from"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <Combobox
                      options={stationOptions}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Depart from"
                      searchPlaceholder="Search station..."
                      emptyPlaceholder="No station found."
                      className="text-center"
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="button" variant="ghost" size="icon" onClick={handleSwapStations} className="shrink-0 bg-accent rounded-full">
              <ArrowRightLeft className="h-5 w-5 text-primary" />
            </Button>
            
            <div className="w-full">
              <FormField
                control={form.control}
                name="to"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <Combobox
                      options={stationOptions}
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Going to"
                      searchPlaceholder="Search station..."
                      emptyPlaceholder="No station found."
                      className="text-center"
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-2">
            <Button type="button" variant="outline" size="lg" onClick={handleNextTrains} className="border-primary text-primary bg-gradient-to-r from-[#FF7E27] to-[#FFA85C] text-primary-foreground">NEXT TRAINS</Button>
            <Button type="submit" size="lg" className="bg-gradient-to-r from-[#FF7E27] to-[#FFA85C]">GET FARE</Button>
        </div>

        <div className="text-center">
            <Button variant="link" className="text-green-700 font-bold" onClick={() => toast({title: "This is a demo feature."})}>
                BOOK SUPERFAST SURCHARGE
            </Button>
        </div>
      </form>
    </Form>
  );
}
