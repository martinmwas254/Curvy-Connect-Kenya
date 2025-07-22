
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function AccountSettingsPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
        <div>
            <h1 className="text-3xl font-bold font-headline">Account Settings</h1>
            <p className="text-muted-foreground">Update your personal details and manage your account.</p>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Manage Account</CardTitle>
          <CardDescription>Update your personal details and manage your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue="user@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">New Password</Label>
                  <Input id="password" type="password" placeholder="••••••••" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" placeholder="••••••••" />
                </div>
                <Button type="submit">Update Information</Button>
            </div>
            
            <Separator />

            <div className="space-y-4">
                <h3 className="text-lg font-medium text-destructive">Delete Account</h3>
                 <p className="text-sm text-muted-foreground">
                    Permanently delete your account and all associated data. This action is irreversible. Please be certain before proceeding.
                </p>
                <Button variant="destructive">Delete My Account</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
