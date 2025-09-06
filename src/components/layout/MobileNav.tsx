'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Church } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SheetClose } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const routes = [
  { name: 'Traités', path: '/' },
  { name: 'À Propos', path: '/about' },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center border-b p-4">
         <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 flex items-center justify-center bg-secondary text-secondary-foreground rounded-lg transition-colors">
            <Church className="h-6 w-6" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight">
            Zone C
          </span>
        </Link>
      </div>
      <nav className="flex flex-col gap-2 p-4">
        {routes.map((route) => (
          <SheetClose asChild key={route.path}>
            <Link href={route.path}>
              <Button
                variant={pathname === route.path ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                {route.name}
              </Button>
            </Link>
          </SheetClose>
        ))}
      </nav>
    </div>
  );
}
