'use client';

import { Bell, MoreVertical, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';

export default function AppHeader({ showBackButton = false }: { showBackButton?: boolean }) {
  const router = useRouter();

  return (
    <header className="bg-gradient-to-r from-[#FF7E27] to-[#FFA85C] text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBackButton ? (
            <Button variant="ghost" size="icon" className="-ml-2" onClick={() => router.back()}>
              <ArrowLeft className="h-6 w-6" />
            </Button>
          ) : (
             <div className="w-10"></div>
          )}
          <div>
            <h1 className="text-xl font-bold tracking-tight leading-none">UTS</h1>
            <p className="text-xs">IR Unreserved Ticketing</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-primary-foreground">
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
