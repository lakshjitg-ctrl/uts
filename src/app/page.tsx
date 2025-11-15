import React from 'react';
import Link from 'next/link';
import {
  History,
  CreditCard,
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
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M4 14.5C4 13.6716 4.67157 13 5.5 13H18.5C19.3284 13 20 13.6716 20 14.5V18.5C20 19.3284 19.3284 20 18.5 20H5.5C4.67157 20 4 19.3284 4 18.5V14.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
        <path d="M4 5.5C4 4.67157 4.67157 4 5.5 4H18.5C19.3284 4 20 4.67157 20 5.5V9.5C20 10.3284 19.3284 11 18.5 11H5.5C4.67157 11 4 10.3284 4 9.5V5.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
        <path d="M14 7.5L16 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M8 7.5L11 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M14 16.5L16 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M8 16.5L11 16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
    </svg>
));
JourneyTicketIcon.displayName = 'JourneyTicketIcon';

const QrCodeIcon = React.memo((props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5 5H9V9H5V5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
        <path d="M5 15H9V19H5V15Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
        <path d="M15 5H19V9H15V5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
        <path d="M15 15H19V19H15V15Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
        <path d="M12 5V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M5 12H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M15 12H19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M12 15V19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M12 12H12.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    </svg>
));
QrCodeIcon.displayName = 'QrCodeIcon';

const QuickBookingIcon = React.memo((props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M13 5L20 12L13 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M5 5L12 12L5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    </svg>
));
QuickBookingIcon.displayName = 'QuickBookingIcon';

const PlatformTicketIcon = React.memo((props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5.5 4C4.67157 4 4 4.67157 4 5.5V18.5C4 19.3284 4.67157 20 5.5 20H18.5C19.3284 20 20 19.3284 20 18.5V5.5C20 4.67157 19.3284 4 18.5 4H5.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
        <path d="M8 8L16 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M8 12L13 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M8 16L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
    </svg>
));
PlatformTicketIcon.displayName = 'PlatformTicketIcon';

const SeasonTicketIcon = React.memo((props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5.5 5C4.67157 5 4 5.67157 4 6.5V19.5C4 20.3284 4.67157 21 5.5 21H18.5C19.3284 21 20 20.3284 20 19.5V6.5C20 5.67157 19.3284 5 18.5 5H5.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
        <path d="M4 10L20 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
        <path d="M16 3V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M8 3V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M8 14H8.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M12 14H12.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M16 14H16.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M8 17H8.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M12 17H12.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        <path d="M16 17H16.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    </svg>
));
SeasonTicketIcon.displayName = 'SeasonTicketIcon';

const topMenuItems = [
  { label: 'Journey Ticket', icon: JourneyTicketIcon, href: '/', selected: true },
  { label: 'QR Booking', icon: QrCodeIcon, href: '/qr-booking' },
  { label: 'Quick Booking', icon: QuickBookingIcon, href: '/quick-booking' },
  { label: 'Platform Ticket', icon: PlatformTicketIcon, href: '/platform-ticket' },
  { label: 'Season Ticket', icon: SeasonTicketIcon, href: '/season-ticket' },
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
                  className={`flex flex-col items-center justify-start h-auto py-2 w-full rounded-none hover:bg-transparent ${item.selected ? 'border-b-2 border-primary' : ''}`}
                >
                  <div className="bg-primary rounded-full p-1.5 mb-1 flex items-center justify-center w-10 h-10">
                    <item.icon className={`w-6 h-6 ${item.selected ? 'text-primary-foreground' : 'text-primary-foreground'}`} />
                  </div>
                  <span className={`text-[10px] font-semibold text-center leading-tight ${item.selected ? 'text-primary' : 'text-foreground'}`}>{item.label}</span>
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div className="px-4 pt-2 pb-4 space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            {midMenuItems.map((item) => (
              <Button
                key={item.label}
                variant="outline"
                className="flex flex-col items-center justify-center h-14 bg-card rounded-lg shadow-md"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="w-6 h-6 text-foreground/80" />
                  <span className="font-bold text-[10px] text-primary mt-1">{item.label}</span>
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
