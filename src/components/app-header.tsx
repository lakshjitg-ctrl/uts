'use client';

import { Bell, MoreVertical, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import IndianRailwaysLogo from './indian-railways-logo';
import CrisLogo from './cris-logo';

type AppHeaderProps = {
  showBackButton?: boolean;
  variant?: 'default' | 'white';
  plain?: boolean;
};

export default function AppHeader({ showBackButton = false, variant = 'default', plain = false }: AppHeaderProps) {
  const router = useRouter();

  if (plain) {
    return (
       <header className="bg-white shadow-md sticky top-0 z-10 relative">
         <div className="container mx-auto px-4 h-16 flex items-center justify-between overflow-hidden">
           <div className="flex items-center gap-3">
             {showBackButton ? (
                <Button variant="ghost" size="icon" className="-ml-2" onClick={() => router.back()}>
                  <CrisLogo className="w-12 h-12" />
                </Button>
              ) : (
                <CrisLogo className="w-12 h-12" />
              )}
           </div>
           <div className="flex-1 overflow-hidden whitespace-nowrap text-center">
            <h1 className="text-lg font-semibold text-black inline-block animate-marquee">IR unreserved Ticket</h1>
           </div>
            <IndianRailwaysLogo className="w-10 h-10" />
         </div>
         <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-background shadow-[inset_0_4px_6px_-1px_rgba(0,0,0,0.1)]"></div>
         <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-background shadow-[inset_0_4px_6px_-1px_rgba(0,0,0,0.1)]"></div>
       </header>
    )
  }

  return (
    <header className={cn(
      "shadow-md",
      "bg-gradient-to-r from-[#F15A29] to-[#FBB040] text-primary-foreground"
    )}>
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBackButton ? (
            <Button variant="ghost" size="icon" className="-ml-2" onClick={() => router.back()}>
              <ArrowLeft className="h-6 w-6 text-primary-foreground" />
            </Button>
          ) : (
            <IndianRailwaysLogo className="w-10 h-10" />
          )}
          <div>
            <h1 className="text-xl font-bold tracking-tight leading-none text-primary-foreground">UTS</h1>
            {!showBackButton && <p className="text-xs font-bold text-primary-foreground">IR Unreserved Ticketing</p>}
          </div>
        </div>
        <div className={cn("flex items-center gap-2", "text-primary-foreground")}>
            <div className="flex flex-col items-center">
                <span className="text-xs font-bold leading-none">GA</span>
                <span className="text-sm font-bold font-devanagari leading-none">आ</span>
            </div>
            <button><Bell className="h-6 w-6" /></button>
            <button><MoreVertical className="h-6 w-6" /></button>
        </div>
      </div>
    </header>
  );
}
