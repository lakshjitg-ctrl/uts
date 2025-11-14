import Image from 'next/image';

export default function AppHeader() {
  return (
    <header className="bg-background text-foreground shadow-md">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-full p-0.5">
            <Image src="/cris-logo.png" alt="CRIS Logo" width={32} height={32} />
          </div>
          <h1 className="text-lg font-bold tracking-tight">IR unreserved Ticket</h1>
        </div>
        <div className="flex items-center">
            <Image src="/indian-railways-logo.png" alt="Indian Railways Logo" width={32} height={32} />
        </div>
      </div>
    </header>
  );
}
