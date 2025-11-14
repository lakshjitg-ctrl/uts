import Link from 'next/link';
import { ArrowLeft, Construction } from 'lucide-react';
import AppHeader from '@/components/app-header';
import { Button } from '@/components/ui/button';

export default function PlatformTicketPage() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <AppHeader />
      <main className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center mb-4">
          <Link href="/" passHref>
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
        </div>
        <div className="text-center py-20">
          <Construction className="mx-auto h-12 w-12 text-muted-foreground" />
          <h1 className="mt-4 text-2xl font-bold">Platform Ticket</h1>
          <p className="mt-2 text-muted-foreground">This feature is under construction.</p>
        </div>
      </main>
    </div>
  );
}
