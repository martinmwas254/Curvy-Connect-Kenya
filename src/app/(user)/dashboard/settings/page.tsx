
"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight, UserCog, Palette, Shield } from "lucide-react";

export default function SettingsPage() {
  const settingsOptions = [
    {
      title: "Account Settings",
      description: "Manage your personal information and password.",
      href: "/dashboard/settings/account",
      icon: UserCog,
    },
    {
      title: "Appearance Settings",
      description: "Change your background wallpaper and theme.",
      href: "/dashboard/settings/appearance", 
      icon: Palette,
    },
    {
      title: "Privacy Settings",
      description: "Control who can see your profile and information.",
      href: "/dashboard/settings/privacy",
      icon: Shield,
    }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
        <div>
            <h1 className="text-3xl font-bold font-headline">Settings</h1>
            <p className="text-muted-foreground">Choose a category to manage your settings.</p>
        </div>
        <Card>
            <CardContent className="p-0">
               <ul className="divide-y">
                    {settingsOptions.map((option) => (
                        <li key={option.href}>
                            <Link href={option.href} className="flex items-center justify-between p-6 hover:bg-secondary">
                                <div className="flex items-center gap-4">
                                    <option.icon className="h-8 w-8 text-primary" />
                                    <div>
                                        <h2 className="font-semibold">{option.title}</h2>
                                        <p className="text-sm text-muted-foreground">{option.description}</p>
                                    </div>
                                </div>
                                <ChevronRight className="h-5 w-5 text-muted-foreground" />
                            </Link>
                        </li>
                    ))}
               </ul>
            </CardContent>
        </Card>
    </div>
  );
}
