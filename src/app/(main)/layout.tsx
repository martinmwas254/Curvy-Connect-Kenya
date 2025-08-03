
"use client";

import Link from 'next/link';
import { Icons } from '@/components/Icons';
import MainNav from '@/components/MainNav';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useUserAuth } from '@/hooks/use-user-auth.tsx';
import { Skeleton } from '@/components/ui/skeleton';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading } = useUserAuth();
  
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl font-headline">Curvy Connect Kenya</span>
          </Link>
          <div className="flex items-center gap-2">
            {isLoading ? <Skeleton className="h-8 w-40" /> : <MainNav />}
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1 flex flex-col">{children}</main>
      <footer className="py-8 bg-background border-t">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Curvy Connect Kenya. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
