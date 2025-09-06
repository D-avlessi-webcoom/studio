import Link from 'next/link';
import { Church } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-transparent sticky top-0 z-40 w-full border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 flex items-center justify-center bg-secondary text-secondary-foreground rounded-lg transition-colors">
            <Church className="h-6 w-6" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight">
            Zone C
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/">Traités</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/about">À Propos</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
