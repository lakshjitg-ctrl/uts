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
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Combobox } from '@/components/ui/combobox';
import { stations } from '@/lib/stations';
import { useBookingHistory } from '@/hooks/use-booking-history';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

const formSchema = z.object({
  bookingType: z.enum(['paperless', 'paper']),
  from: z.string().min(1, 'Departure station is required.'),
  to: z.string().min(1, 'Destination station is required.'),
  adults: z.string().min(1, "Please select number of adults."),
  children: z.string().min(1, "Please select number of children."),
  ticketType: z.string().min(1, "Please select a ticket type."),
  trainType: z.string().min(1, "Please select a train type."),
  class: z.string().min(1, "Please select a class."),
  paymentType: z.string().min(1, "Please select a payment type."),
  availConcession: z.boolean(),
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
      adults: '1',
      children: '0',
      ticketType: 'JOURNEY (J)',
      trainType: 'ORDINARY',
      class: 'SECOND (II)',
      paymentType: 'RWALLET',
      availConcession: false,
    },
  });

  const { setValue, watch } = form;
  const { from, to } = watch();

  const handleSwapStations = () => {
    setValue('from', to);
    setValue('to', from);
  };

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
    const childFare = parseInt(values.children) * distance * baseFare / 2;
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
      class: 'SECOND' as 'SECOND',
      trainType: 'ORDINARY' as 'ORDINARY',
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

        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
          <FormField
            control={form.control}
            name="adults"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Adult</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="ONE (1)" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="1">ONE (1)</SelectItem>
                    <SelectItem value="2">TWO (2)</SelectItem>
                    <SelectItem value="3">THREE (3)</SelectItem>
                    <SelectItem value="4">FOUR (4)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="children"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Child</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="ZERO (0)" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="0">ZERO (0)</SelectItem>
                    <SelectItem value="1">ONE (1)</SelectItem>
                    <SelectItem value="2">TWO (2)</SelectItem>
                    <SelectItem value="3">THREE (3)</SelectItem>
                    <SelectItem value="4">FOUR (4)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="ticketType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ticket Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select ticket type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="JOURNEY (J)">JOURNEY (J)</SelectItem>
                    <SelectItem value="RETURN (R)">RETURN (R)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="trainType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Train Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select train type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="ORDINARY">ORDINARY</SelectItem>
                    <SelectItem value="MAIL/EXPRESS">MAIL/EXPRESS</SelectItem>
                    <SelectItem value="SUPERFAST">SUPERFAST</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="class"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Class</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="SECOND (II)">SECOND (II)</SelectItem>
                    <SelectItem value="FIRST (I)">FIRST (I)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="paymentType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Payment Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="RWALLET">RWALLET</SelectItem>
                    <SelectItem value="UPI">UPI</SelectItem>
                    <SelectItem value="DEBIT_CARD">DEBIT CARD</SelectItem>
                    <SelectItem value="CREDIT_CARD">CREDIT CARD</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="availConcession"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md py-2">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <Label
                  htmlFor="availConcession"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Avail concession
                </Label>
              </div>
            </FormItem>
          )}
        />


        <div className="grid grid-cols-2 gap-4 pt-2">
            <Button type="button" variant="outline" size="lg" className="border-primary text-primary bg-gradient-to-r from-[#FF7E27] to-[#FFA85C] text-primary-foreground">NEXT TRAINS</Button>
            <Button type="submit" size="lg" className="bg-gradient-to-r from-[#FF7E27] to-[#FFA85C]">GET FARE</Button>
        </div>
        <div className="text-center">
            <Button type="button" variant="link" className="text-[#007C00] font-bold">BOOK SUPERFAST SURCHARGE</Button>
        </div>
      </form>
    </Form>
  );
}
