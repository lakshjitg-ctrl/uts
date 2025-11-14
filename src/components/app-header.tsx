import Image from 'next/image';
import { Bell, MoreVertical } from 'lucide-react';

export default function AppHeader() {
  return (
    <header className="bg-gradient-to-r from-[#FF7E27] to-[#FFA85C] text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-full p-0.5">
            <Image src="/indian-railways-logo.png" alt="Indian Railways Logo" width={32} height={32} />
          </div>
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
