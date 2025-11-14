import React from 'react';
import Link from 'next/link';
import {
  Building,
  CalendarDays,
  History,
  FastForward,
  CreditCard,
  QrCode,
  User,
  Wallet,
  XCircle,
  HelpCircle,
  Ticket as TicketIcon,
} from 'lucide-react';
import AppHeader from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import BookingForm from '@/components/booking-form';
import { Button } from '@/components/ui/button';

const JourneyTicketIcon = React.memo((props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9 9.5H7.5V14.5H9V9.5Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.5"
    />
    <path
      d="M17 9.5H15.5V14.5H17V9.5Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.5"
    />
    <path
      d="M15 11.25H9V12.75H15V11.25Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.5"
    />
  </svg>
));
JourneyTicketIcon.displayName = 'JourneyTicketIcon';


const topMenuItems = [
  { label: 'Journey Ticket', icon: JourneyTicketIcon, href: '/', selected: true },
  { label: 'QR Booking', icon: QrCode, href: '/qr-booking' },
  { label: 'Quick Booking', icon: FastForward, href: '/quick-booking' },
  { label: 'Platform Ticket', icon: Building, href: '/platform-ticket' },
  { label: 'Season Ticket', icon: CalendarDays, href: '/season-ticket' },
];

const midMenuItems = [
  { label: 'CANCEL TICKET', icon: XCircle, href: '/history' },
  { label: 'BOOKING HISTORY', icon: History, href: '/history' },
  { label: 'SHOW TICKET', icon: TicketIcon, href: '/history' },
  { label: 'R-WALLET', icon: Wallet, href: '/r-wallet' },
  { label: 'PROFILE', icon: User, href: '/profile' },
  { label: 'TRANSACTIONS', icon: CreditCard, href: '/transactions' },
];

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader />
      <main className="flex-1 overflow-y-auto pb-28">
        <div className="bg-white text-foreground py-2 px-4 shadow-sm">
          <div className="grid grid-cols-5 gap-1 text-center">
            {topMenuItems.map((item) => (
              <Link href={item.href} key={item.label} className="flex flex-col items-center">
                <Button
                  variant="ghost"
                  className={`flex flex-col items-center justify-center h-auto py-2 w-full rounded-none hover:bg-transparent ${item.selected ? 'border-b-2 border-primary' : ''}`}
                >
                  <div className="bg-accent rounded-full p-1.5 mb-1">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className={`text-[10px] font-semibold text-center leading-tight ${item.selected ? 'text-primary' : 'text-foreground'}`}>{item.label}</span>
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            {midMenuItems.map((item) => (
              <Button
                key={item.label}
                variant="outline"
                className="flex flex-col items-center justify-center h-20 bg-card rounded-lg shadow-md"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="w-10 h-10 text-foreground/80" />
                  <span className="font-bold text-xs text-[#4A4A4A] mt-2">{item.label}</span>
                </Link>
              </Button>
            ))}
          </div>

          <Card className="shadow-lg">
            <CardHeader className="bg-[#FF8A3C] py-2 rounded-t-lg">
              <CardTitle className="text-sm font-bold text-center text-primary-foreground">NORMAL BOOKING</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <BookingForm />
            </CardContent>
          </Card>

          <div className="mt-4 aspect-[16/9] bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
              Ad Placeholder
          </div>
        </div>
      </main>
      <div className="fixed bottom-0 left-0 right-0 z-10">
          <div className="bg-white p-2 shadow-inner text-center">
            <p className="text-xs">
                <span className="text-muted-foreground">G.16.76 (15.1.57) | </span>
                <span className="text-primary font-bold">Centre for Railway Information Systems (CRIS)</span>
            </p>
          </div>

          <div className="absolute bottom-[4.5rem] right-4">
             <Link href="/help">
                <Button variant="ghost" className="flex flex-col items-center h-16 w-16 rounded-full bg-gradient-to-r from-[#FF7E27] to-[#FFA85C] text-primary-foreground shadow-lg">
                    <HelpCircle className="h-8 w-8" />
                    <span className="text-xs font-bold">HELP</span>
                </Button>
             </Link>
          </div>
           <div className="absolute bottom-4 left-4">
            <Button size="icon" className="rounded-full w-12 h-12 bg-gray-800 text-white shadow-lg hover:bg-gray-700">
                N
            </Button>
        </div>
      </div>
    </div>
  );
}
