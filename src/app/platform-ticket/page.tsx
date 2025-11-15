import AppHeader from '@/components/app-header';
import { Construction } from 'lucide-react';

export default function PlatformTicketPage() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader showBackButton={true} />
      <main className="flex-1 overflow-y-auto p-4">
        <div className="text-center py-20">
          <Construction className="mx-auto h-12 w-12 text-muted-foreground" />
          <h1 className="mt-4 text-2xl font-bold">Platform Ticket</h1>
          <p className="mt-2 text-muted-foreground">This feature is under construction.</p>
        </div>
      </main>
    </div>
  );
}
