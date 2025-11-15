'use client';

import { Bell, MoreVertical, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import IndianRailwaysLogo from './indian-railways-logo';

type AppHeaderProps = {
  showBackButton?: boolean;
  variant?: 'default' | 'white';
  plain?: boolean;
};

export default function AppHeader({ showBackButton = false, variant = 'default', plain = false }: AppHeaderProps) {
  const router = useRouter();

  const isDefaultVariant = variant === 'default';

  if (plain) {
    return (
       <header className="bg-white h-16"></header>
    )
  }

  return (
    <header className={cn(
      "shadow-md",
      isDefaultVariant ? "bg-gradient-to-r from-[#F15A29] to-[#FBB040] text-primary-foreground" : "bg-white text-black"
    )}>
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBackButton ? (
            <Button variant="ghost" size="icon" className="-ml-2" onClick={() => router.back()}>
              <ArrowLeft className="h-6 w-6" />
            </Button>
          ) : (
            <>
              <div className="text-right">
                <h1 className="text-xl font-bold tracking-tight leading-none font-devanagari">यू टी एस</h1>
                <p className={cn("text-xs font-bold", isDefaultVariant ? "" : "text-muted-foreground")}>UTS</p>
              </div>
              <div className="w-12 h-12 flex items-center justify-center">
                  <IndianRailwaysLogo className="w-11 h-11" />
              </div>
            </>
          )}
          <div>
            <h1 className="text-xl font-bold tracking-tight leading-none">UTS</h1>
            <p className={cn("text-xs", isDefaultVariant ? "" : "text-muted-foreground")}>IR Unreserved Ticketing</p>
          </div>
        </div>
        <div className={cn("flex items-center gap-2", isDefaultVariant ? "text-primary-foreground" : "text-black")}>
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
