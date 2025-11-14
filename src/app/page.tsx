import Link from 'next/link';
import {
  Building,
  CalendarDays,
  History,
  HelpCircle,
  Power,
  QrCode,
  Ticket,
  User,
  Wallet,
  XCircle,
} from 'lucide-react';
import AppHeader from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import BookingForm from '@/components/booking-form';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const topMenuItems = [
  { label: 'QUICK BOOKING', icon: Ticket, href: '#', disabled: true },
  { label: 'PLATFORM TICKET', icon: Building, href: '#', disabled: true },
  { label: 'SEASON TICKET', icon: CalendarDays, href: '#', disabled: true },
  { label: 'QR BOOKING', icon: QrCode, href: '#', disabled: true },
];

const bottomMenuItems = [
  { label: 'CANCEL TICKET', icon: XCircle, href: '#', disabled: true },
  { label: 'BOOKING HISTORY', icon: History, href: '/history' },
  { label: 'R-WALLET', icon: Wallet, href: '#', disabled: true },
  { label: 'PROFILE', icon: User, href: '#', disabled: true },
  { label: 'SHOW BOOKED TICKET', icon: Ticket, href: '/history' },
  { label: 'HELP', icon: HelpCircle, href: '#', disabled: true },
  { label: 'LOGOUT', icon: Power, href: '#', disabled: true },
];

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {topMenuItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className="flex flex-col items-center justify-center h-24 bg-card rounded-lg shadow-sm"
                disabled={item.disabled}
                asChild={!item.disabled}
              >
                <Link href={item.href}>
                  <item.icon className="w-8 h-8 text-primary mb-2" />
                  <span className="text-xs font-semibold text-center">{item.label}</span>
                </Link>
              </Button>
            ))}
          </div>

          <Card className="shadow-lg">
            <CardHeader className="bg-muted/50">
              <CardTitle className="text-lg">NORMAL BOOKING</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs defaultValue="journey" className="w-full">
                <TabsList className="grid w-full grid-cols-2 rounded-none">
                  <TabsTrigger value="journey" className="rounded-none">BOOK JOURNEY</TabsTrigger>
                  <TabsTrigger value="return" className="rounded-none" disabled>
                    BOOK RETURN
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="journey" className="p-6">
                  <BookingForm />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-2">
              <div className="space-y-1">
                {bottomMenuItems.map((item, index) => (
                  <div key={item.label}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-left h-12"
                      disabled={item.disabled}
                      asChild={!item.disabled}
                    >
                      <Link href={item.href} className="flex items-center w-full">
                        <item.icon className="w-5 h-5 mr-4 text-gray-600" />
                        <span>{item.label}</span>
                      </Link>
                    </Button>
                    {index < bottomMenuItems.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
