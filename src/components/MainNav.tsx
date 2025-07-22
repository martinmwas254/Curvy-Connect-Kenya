
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useUserAuth } from "@/hooks/use-user-auth.tsx";
import { LogOut, Settings } from "lucide-react";


export default function MainNav() {
  const pathname = usePathname();
  const { isAuthenticated, logout } = useUserAuth();
  
  const navItems = [
    { href: "/browse", label: "Browse" },
    { href: "/messages", label: "Messages" },
  ];

  return (
    <nav className="flex items-center gap-4 lg:gap-6">
      {navItems.map((item) => (
         (item.href === "/messages" && !isAuthenticated) ? null : (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
         )
      ))}

      {isAuthenticated ? (
        <>
            <Button asChild variant="ghost">
                <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild variant="ghost" size="icon">
                <Link href="/dashboard/settings">
                    <Settings className="h-5 w-5" />
                    <span className="sr-only">Settings</span>
                </Link>
            </Button>
            <Button variant="outline" size="icon" onClick={logout}>
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Logout</span>
            </Button>
        </>
      ) : (
        <>
            <Button asChild variant="ghost">
                <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
                <Link href="/signup">Sign Up</Link>
            </Button>
        </>
      )}

    </nav>
  );
}
