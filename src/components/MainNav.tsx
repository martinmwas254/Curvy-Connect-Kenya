
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useUserAuth } from "@/hooks/use-user-auth.tsx";
import { LogOut, MessageSquare, Search } from "lucide-react";


export default function MainNav() {
  const pathname = usePathname();
  const { isAuthenticated, logout } = useUserAuth();
  
  const navItems = [
    { href: "/browse", label: "Browse", icon: Search },
    { href: "/messages", label: "Messages", icon: MessageSquare },
  ];

  return (
    <nav className="flex items-center gap-2 lg:gap-4">
      {navItems.map((item) => (
         (item.href === "/messages" && !isAuthenticated) ? null : (
            <Button asChild variant="ghost" size="icon" className={cn(pathname === item.href && "text-primary")}>
                <Link key={item.href} href={item.href} >
                    <item.icon className="h-5 w-5" />
                    <span className="sr-only">{item.label}</span>
                </Link>
            </Button>
         )
      ))}

      {isAuthenticated ? (
        <>
            <Button asChild variant="ghost">
                <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button variant="outline" size="icon" onClick={logout}>
                <LogOut className="h-5 w-5" />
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
