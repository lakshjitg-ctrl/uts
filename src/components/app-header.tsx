import { Menu, Train } from 'lucide-react';

export default function AppHeader() {
  return (
    <header className="bg-accent text-accent-foreground shadow-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Train className="h-7 w-7" />
          <h1 className="text-xl font-bold tracking-wider">UTS</h1>
        </div>
        <button className="p-2">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
