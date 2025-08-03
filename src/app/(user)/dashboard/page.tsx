
"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, User, BarChart2 } from "lucide-react";
import { useUserAuth } from "@/hooks/use-user-auth.tsx";

export default function UserDashboardPage() {
  const { user } = useUserAuth();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold font-headline">Welcome to Your Dashboard</h1>
        <p className="text-muted-foreground">Manage your profile and find your connection.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-start justify-between">
                <div>
                    <CardTitle>Complete Your Profile</CardTitle>
                    <CardDescription>Tell us more about yourself to get better matches.</CardDescription>
                </div>
                 <FileText className="h-8 w-8 text-primary" />
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">
              A complete profile increases your chances of finding a meaningful connection. 
              Take our short questionnaire to get started.
            </p>
          </CardContent>
          <div className="p-6 pt-0">
             <Button asChild>
                <Link href="/dashboard/examination">Start Examination</Link>
            </Button>
          </div>
        </Card>
        
        <Card>
          <CardHeader>
             <div className="flex items-start justify-between">
                <div>
                    <CardTitle>Edit Your Profile</CardTitle>
                    <CardDescription>Update your photos, bio, and interests.</CardDescription>
                </div>
                 <User className="h-8 w-8 text-primary" />
            </div>
          </CardHeader>
           <CardContent>
            <p className="text-sm text-muted-foreground">
              Keep your profile fresh to attract more attention. Your public profile is visible to other users.
            </p>
          </CardContent>
          <div className="p-6 pt-0">
            <Button asChild variant="secondary" disabled={!user}>
                <Link href={`/profile/${user?.uid}`}>View & Edit Profile</Link>
            </Button>
          </div>
        </Card>

        <Card>
          <CardHeader>
             <div className="flex items-start justify-between">
                <div>
                    <CardTitle>View Your Stats</CardTitle>
                    <CardDescription>See who has viewed your profile.</CardDescription>
                </div>
                 <BarChart2 className="h-8 w-8 text-primary" />
            </div>
          </CardHeader>
           <CardContent>
            <p className="text-sm text-muted-foreground">
              Get insights into your profile's performance and see who's interested in you. (Coming Soon)
            </p>
          </CardContent>
           <div className="p-6 pt-0">
            <Button disabled>View Stats</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
