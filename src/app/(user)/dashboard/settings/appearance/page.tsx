
"use client";

import { useState, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Camera } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { mockUsers } from '@/lib/mockdata';

export default function AppearanceSettingsPage() {
    // Assuming user ID 9 for mock data for demo purposes
    const user = mockUsers.find(u => u.id === 9);
    const { toast } = useToast();

    const [backgroundImage, setBackgroundImage] = useState(user?.imageUrl || 'https://placehold.co/800x200');
    const bgFileInputRef = useRef<HTMLInputElement>(null);

    const handleBgImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setBackgroundImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSaveChanges = () => {
        // In a real app, you would save the new background image URL to the user's profile
        if(user) {
            user.imageUrl = backgroundImage;
        }
        toast({
            title: "Appearance Updated",
            description: "Your background wallpaper has been changed.",
        });
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Appearance Settings</h1>
                <p className="text-muted-foreground">Customize the look and feel of your profile.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Background Wallpaper</CardTitle>
                    <CardDescription>Change the background image that appears on your profile page.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="text-sm font-medium mb-2">Current Preview</h3>
                        <div className="relative h-48 w-full bg-secondary rounded-md overflow-hidden">
                            <Image src={backgroundImage} alt="Background preview" layout="fill" objectFit="cover" className="opacity-50" data-ai-hint="background pattern" />
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <Button variant="outline" onClick={() => bgFileInputRef.current?.click()}>
                            <Camera className="mr-2 h-4 w-4"/>
                            Choose New Image
                        </Button>
                        <Input 
                            type="file" 
                            ref={bgFileInputRef} 
                            onChange={handleBgImageChange}
                            className="hidden" 
                            accept="image/*"
                        />
                    </div>
                     <Button onClick={handleSaveChanges}>
                        Save Changes
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
