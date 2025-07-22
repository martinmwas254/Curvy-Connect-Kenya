
"use client";

import { useState, useRef, ChangeEvent, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Camera, MessageSquare, Sun, Moon, Laptop } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const CHAT_BG_KEY = 'chat-background-image';
const DEFAULT_BG = 'https://placehold.co/800x400';

export default function AppearanceSettingsPage() {
    const { toast } = useToast();
    const { theme, setTheme } = useTheme();
    const router = useRouter();

    const [chatWallpaper, setChatWallpaper] = useState(DEFAULT_BG);
    const wallpaperInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        try {
            const storedBg = localStorage.getItem(CHAT_BG_KEY);
            if (storedBg) {
                setChatWallpaper(storedBg);
            }
        } catch (error) {
            console.error("Could not access localStorage:", error);
        }
    }, []);

    const handleWallpaperChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setChatWallpaper(reader.result as string);
                 toast({
                    title: "New wallpaper selected",
                    description: "Click 'Save Changes' to update your chat background.",
                });
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSaveChanges = () => {
        try {
            localStorage.setItem(CHAT_BG_KEY, chatWallpaper);
            toast({
                title: "Appearance Updated",
                description: "Your chat wallpaper has been changed.",
            });
            router.push('/dashboard');
        } catch (error) {
            console.error("Could not access localStorage:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not save your wallpaper. Please try again.",
            });
        }
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Appearance Settings</h1>
                <p className="text-muted-foreground">Customize the look and feel of your app.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>App Theme</CardTitle>
                    <CardDescription>Select a theme for the entire application.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="grid grid-cols-3 gap-4">
                        <Button variant={theme === 'light' ? 'default' : 'outline'} onClick={() => setTheme('light')}>
                            <Sun className="mr-2 h-4 w-4" /> Light
                        </Button>
                         <Button variant={theme === 'dark' ? 'default' : 'outline'} onClick={() => setTheme('dark')}>
                            <Moon className="mr-2 h-4 w-4" /> Dark
                        </Button>
                         <Button variant={theme === 'system' ? 'default' : 'outline'} onClick={() => setTheme('system')}>
                            <Laptop className="mr-2 h-4 w-4" /> System
                        </Button>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Chat Wallpaper</CardTitle>
                    <CardDescription>Change the background image that appears in your chats.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="text-sm font-medium mb-2">Current Preview</h3>
                        <div className="relative h-48 w-full bg-secondary rounded-md overflow-hidden border">
                            <Image src={chatWallpaper} alt="Chat background preview" layout="fill" objectFit="cover" className="opacity-30" data-ai-hint="background pattern" />
                             <div className="absolute inset-0 flex items-center justify-center">
                                <div className="bg-background/80 p-4 rounded-lg shadow-lg max-w-sm">
                                    <div className="flex items-start gap-2">
                                        <div className="bg-primary text-primary-foreground rounded-full p-2">
                                            <MessageSquare className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="font-bold">Message Preview</p>
                                            <p className="text-sm text-muted-foreground">This is how your chat will look.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="outline" onClick={() => wallpaperInputRef.current?.click()}>
                            <Camera className="mr-2 h-4 w-4"/>
                            Choose New Wallpaper
                        </Button>
                         <Button onClick={handleSaveChanges}>
                            Save Changes
                        </Button>
                         <Input 
                            type="file" 
                            ref={wallpaperInputRef} 
                            onChange={handleWallpaperChange}
                            className="hidden" 
                            accept="image/*"
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
