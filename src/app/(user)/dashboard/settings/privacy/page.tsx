
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';

export default function PrivacySettingsPage() {
    const { toast } = useToast();
    const router = useRouter();
    const [profileVisibility, setProfileVisibility] = useState('public');

    const handleSaveChanges = () => {
        // In a real app, you would save this preference to the backend.
        console.log("Privacy settings saved:", { profileVisibility });
        toast({
            title: "Privacy Settings Updated",
            description: "Your changes have been saved successfully.",
        });
        router.push('/dashboard/settings');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Privacy Settings</h1>
                <p className="text-muted-foreground">Control your privacy across the platform.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Profile Visibility</CardTitle>
                    <CardDescription>Choose who can see your profile.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <RadioGroup 
                        value={profileVisibility} 
                        onValueChange={setProfileVisibility}
                        className="space-y-2"
                    >
                        <div className="flex items-center space-x-2 p-3 rounded-md border has-[:checked]:bg-secondary">
                            <RadioGroupItem value="public" id="public" />
                            <Label htmlFor="public" className="font-normal cursor-pointer w-full">
                                <span className="font-semibold block">Public</span>
                                <span className="text-muted-foreground text-sm">Your profile is visible to everyone on the platform.</span>
                            </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-3 rounded-md border has-[:checked]:bg-secondary">
                            <RadioGroupItem value="connections" id="connections" />
                            <Label htmlFor="connections" className="font-normal cursor-pointer w-full">
                                <span className="font-semibold block">Connections Only</span>
                                 <span className="text-muted-foreground text-sm">Only users you have liked or messaged can see your profile.</span>
                            </Label>
                        </div>
                    </RadioGroup>
                    
                    <Button onClick={handleSaveChanges}>Save Changes</Button>
                </CardContent>
            </Card>
        </div>
    );
}
