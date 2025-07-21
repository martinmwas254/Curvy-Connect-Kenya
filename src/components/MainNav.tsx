"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";

export default function MainNav() {
  const pathname = usePathname();
  const navItems = [
    { href: "/browse", label: "Browse" },
    { href: "/messages", label: "Messages" },
  ];

  return (
    <nav className="flex items-center gap-4 lg:gap-6">
      {navItems.map((item) => (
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
      ))}
      <Button asChild>
        <Link href="#">Join Now</Link>
      </Button>
      <ThemeToggle />
    </nav>
  );
}
