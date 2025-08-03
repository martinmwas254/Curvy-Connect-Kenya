
"use client";

import { useUserAuth } from "@/hooks/use-user-auth.tsx";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Icons } from "@/components/Icons";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAuthenticated, isLoading } = useUserAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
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
    <div className="container mx-auto py-8">
      {children}
    </div>
  );
}
