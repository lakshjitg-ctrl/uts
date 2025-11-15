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
        <path d="M6 5H18C19.1046 5 20 5.89543 20 7V9C20 10.1046 19.1046 11 18 11H6C4.89543 11 4 10.1046 4 9V7C4 5.89543 4.89543 5 6 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 13H18C19.1046 13 20 13.8954 20 15V17C20 18.1046 19.1046 19 18 19H6C4.89543 19 4 18.1046 4 17V15C4 13.8954 4.89543 13 6 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 8L15 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 16L15 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
));
JourneyTicketIcon.displayName = 'JourneyTicketIcon';

const QrCodeIcon = React.memo((props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M4 4H8V8H4V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M4 16H8V20H4V16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M16 4H20V8H16V4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M16 16H20V20H16V16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M11 11H13V13H11V11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M4 11H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 4H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M18 11H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 18H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
));
QrCodeIcon.displayName = 'QrCodeIcon';

const QuickBookingIcon = React.memo((props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M13 5L20 12L13 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 5L12 12L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
));
QuickBookingIcon.displayName = 'QuickBookingIcon';

const PlatformTicketIcon = React.memo((props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="5" y="4" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 12H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 16H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
));
PlatformTicketIcon.displayName = 'PlatformTicketIcon';

const SeasonTicketIcon = React.memo((props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 3V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 3V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 11H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 15H8.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 15H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 15H16.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            {midMenuItems.map((item) => (
              <Button
                key={item.label}
                variant="outline"
                className="flex flex-col items-center justify-center h-20 bg-card rounded-lg shadow-sm"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="w-8 h-8 text-foreground/80" />
                  <span className="font-bold text-xs text-primary mt-2">{item.label}</span>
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
