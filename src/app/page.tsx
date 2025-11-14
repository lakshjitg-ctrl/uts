import Link from 'next/link';
import {
  Building,
  CalendarDays,
  History,
  Play,
  MoreVertical,
  QrCode,
  Ticket,
  User,
  Wallet,
  XCircle,
  Bell,
  HelpCircle,
} from 'lucide-react';
import AppHeader from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import BookingForm from '@/components/booking-form';
import { Button } from '@/components/ui/button';

const topMenuItems = [
  { label: 'Journey Ticket', icon: Ticket, href: '#', selected: true },
  { label: 'QR Booking', icon: QrCode, href: '#', disabled: true },
  { label: 'Quick Booking', icon: Play, href: '#', disabled: true },
  { label: 'Platform Ticket', icon: Building, href: '#', disabled: true },
  { label: 'Season Ticket', icon: CalendarDays, href: '#', disabled: true },
];

const midMenuItems = [
  { label: 'CANCEL TICKET', icon: XCircle, href: '#', disabled: true },
  { label: 'BOOKING HISTORY', icon: History, href: '/history' },
  { label: 'SHOW TICKET', icon: Ticket, href: '/history' },
  { label: 'R-WALLET', icon: Wallet, href: '#', disabled: true },
  { label: 'PROFILE', icon: User, href: '#', disabled: true },
  { label: 'TRANSACTIONS', icon: MoreVertical, href: '#', disabled: true },
];

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader />
      <main className="flex-1 overflow-y-auto">
        <div className="bg-primary/90 text-primary-foreground py-2 px-4">
          <div className="grid grid-cols-5 gap-1 text-center">
            {topMenuItems.map((item) => (
              <Link href={item.href} key={item.label} className="flex flex-col items-center">
                <Button
                  variant="ghost"
                  className={`flex flex-col items-center justify-center h-16 w-full text-white hover:bg-primary ${item.selected ? 'border-b-2 border-white' : ''}`}
                  disabled={item.disabled}
                >
                  <item.icon className="w-6 h-6 mb-1" />
                  <span className="text-[10px] font-semibold text-center leading-tight">{item.label}</span>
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
                className="flex flex-col items-center justify-center h-20 bg-card rounded-lg shadow-sm text-xs"
                disabled={item.disabled}
                asChild={!item.disabled}
              >
                <Link href={item.href}>
                  <item.icon className="w-6 h-6 text-primary mb-1" />
                  <span className="font-semibold text-center">{item.label}</span>
                </Link>
              </Button>
            ))}
          </div>

          <Card className="shadow-lg">
            <CardHeader className="bg-primary/10 py-2">
              <CardTitle className="text-sm font-bold text-center">NORMAL BOOKING</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <BookingForm />
            </CardContent>
          </Card>

          <div className="absolute bottom-4 right-4">
             <Button variant="ghost" className="flex flex-col items-center h-16 w-16 rounded-full bg-primary text-primary-foreground shadow-lg">
                <HelpCircle className="h-8 w-8" />
                <span className="text-xs font-bold">HELP</span>
             </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
