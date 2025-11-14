import { Bell, MoreVertical } from 'lucide-react';
import Image from 'next/image';

export default function AppHeader() {
  return (
    <header className="bg-gradient-to-r from-[#FF7E27] to-[#FFA85C] text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src="/indian-railways-logo.png" alt="Indian Railways Logo" width={32} height={32} />
          <div>
            <h1 className="text-xl font-bold tracking-wider">UTS</h1>
            <p className="text-xs">IR Unreserved Ticketing</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <div className="flex flex-col items-center">
             <span className="font-bold text-sm">GA</span>
             <span className="font-devanagari font-bold text-sm">आ</span>
           </div>
          <button className="p-2">
            <Bell className="h-6 w-6" />
          </button>
           <button className="p-2">
            <MoreVertical className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
