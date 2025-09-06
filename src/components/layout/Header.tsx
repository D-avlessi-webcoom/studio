import Link from 'next/link';
import { Church } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 flex items-center justify-center bg-primary/10 group-hover:bg-primary/20 rounded-full transition-colors">
            <Church className="h-5 w-5 text-primary" />
          </div>
          <span className="font-headline text-lg font-semibold tracking-wide">
            Centre Spirituel Zone C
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
