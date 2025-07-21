"use client";

import React, { useState, useEffect, useCallback, createContext } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { AuthContext, useAuth, AUTH_TOKEN_KEY, type AuthContextType } from '@/hooks/use-auth';
import { SidebarProvider, Sidebar, SidebarInset, SidebarHeader, SidebarContent, SidebarTrigger, SidebarFooter } from '@/components/ui/sidebar';
import Link from 'next/link';
import { Icons } from '@/components/Icons';
import AdminNav from '@/components/AdminNav';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { ThemeToggle } from '@/components/ThemeToggle';

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const token = localStorage.getItem(AUTH_TOKEN_KEY);
      if (token === 'true') {
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Could not access localStorage:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback((callback?: () => void) => {
    try {
      localStorage.setItem(AUTH_TOKEN_KEY, 'true');
    } catch (error) {
      console.error("Could not access localStorage:", error);
    }
    setIsAuthenticated(true);
    if (callback) callback();
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(AUTH_TOKEN_KEY);
    } catch (error) {
      console.error("Could not access localStorage:", error);
    }
    setIsAuthenticated(false);
    router.push('/admin/login');
  }, [router]);
  
  const value: AuthContextType = { isAuthenticated, login, logout, isLoading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


function AdminLayoutContent({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/admin/login');
        }
    }, [isAuthenticated, isLoading, router]);

    if (isLoading || !isAuthenticated) {
        return (
            <div className="flex h-screen items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Icons.logo className="h-12 w-12 animate-spin"/>
                    <Skeleton className="h-4 w-48" />
                </div>
            </div>
        );
    }

    return (
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader>
                    <div className="flex items-center gap-2 p-2">
                        <Icons.logo className="h-8 w-8 text-primary" />
                        <span className="font-bold text-lg font-headline">Curvy Connect</span>
                    </div>
                </SidebarHeader>
                <SidebarContent>
                    <AdminNav />
                </SidebarContent>
                <SidebarFooter>
                    <Button variant="ghost" className="w-full justify-start gap-2" onClick={logout}>
                        <LogOut size={16} />
                        <span>Logout</span>
                    </Button>
                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <header className="flex items-center justify-between p-4 border-b">
                    <div className="flex items-center gap-2">
                        <SidebarTrigger />
                        <h1 className="text-xl font-semibold capitalize">{pathname.split('/').pop()?.replace('-', ' ')}</h1>
                    </div>
                    <ThemeToggle />
                </header>
                <div className="p-4 md:p-6 lg:p-8">
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  if (pathname === '/admin/login') {
    return <AuthProvider>{children}</AuthProvider>;
  }

  return (
    <AuthProvider>
        <AdminLayoutContent>{children}</AdminLayoutContent>
    </AuthProvider>
  );
}
