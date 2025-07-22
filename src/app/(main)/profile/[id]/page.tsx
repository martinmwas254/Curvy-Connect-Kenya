
"use client";

import { useState, useRef, ChangeEvent } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { mockUsers, allInterests, type UserProfile } from '@/lib/mockdata';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Heart, Flag, Edit, Save, XCircle, Camera } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  
  const userId = params.id;
  const currentUser = mockUsers.find((u) => u.id === parseInt(userId as string));

  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState<UserProfile | undefined>(currentUser);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(currentUser?.interests || []);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) {
    return (
      <div className="container text-center py-20">
        <h1 className="text-2xl font-bold">User not found</h1>
        <Button onClick={() => router.push('/browse')} className="mt-4">Back to Browse</Button>
      </div>
    );
  }

  const handleReport = () => {
    toast({
      title: "Profile Reported",
      description: `Thank you for helping keep our community safe. We've received your report for ${user.name}.`,
      variant: "default",
    });
  };
  
  const handleSave = () => {
    // In a real app, you would send this data to your backend
    const updatedUser: UserProfile = { 
        ...user, 
        interests: selectedInterests,
        imageUrl: profileImage || user.imageUrl
    };
    setUser(updatedUser); // Update local state to reflect changes
    setProfileImage(null);
    setIsEditing(false);
    toast({
        title: "Profile Saved",
        description: "Your changes have been updated successfully.",
    });
  };

  const handleCancel = () => {
    setSelectedInterests(user.interests); // Reset to original interests
    setProfileImage(null);
    setIsEditing(false);
  };
  
  const toggleInterest = (interest: string) => {
    if (!isEditing) return;
    setSelectedInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarClick = () => {
    if(isEditing) {
        fileInputRef.current?.click();
    }
  };

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card className="overflow-hidden shadow-2xl">
        <div className="relative h-64 md:h-80 w-full bg-secondary">
          <Image src={profileImage || user.imageUrl} alt={user.name} layout="fill" objectFit="cover" className="opacity-50" data-ai-hint="background pattern" />
           <div className="absolute bottom-[-50px] left-8">
             <div 
                className={cn("h-40 w-40 rounded-full overflow-hidden border-4 border-background bg-background shadow-lg relative group", { "cursor-pointer": isEditing})} 
                onClick={handleAvatarClick}
              >
                <Image src={profileImage || user.imageUrl} alt={user.name} width={160} height={160} objectFit="cover" data-ai-hint="profile photo" />
                 {isEditing && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="h-8 w-8 text-white" />
                    </div>
                 )}
             </div>
             <Input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange}
                className="hidden" 
                accept="image/*"
            />
           </div>
        </div>
        <CardContent className="pt-20 px-8 pb-8">
            <div className="flex justify-end gap-2">
                {isEditing ? (
                    <>
                        <Button variant="outline" onClick={handleCancel}>
                           <XCircle className="mr-2 h-4 w-4" /> Cancel
                        </Button>
                        <Button onClick={handleSave}>
                            <Save className="mr-2 h-4 w-4" /> Save Changes
                        </Button>
                    </>
                ) : (
                    <>
                        <Button variant="secondary">
                            <Heart className="mr-2 h-4 w-4" /> Like
                        </Button>
                         <Button variant="outline" onClick={() => setIsEditing(true)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit Profile
                        </Button>
                        <Button variant="outline" size="icon" onClick={handleReport}>
                            <Flag className="h-4 w-4" />
                            <span className="sr-only">Report</span>
                        </Button>
                    </>
                )}
            </div>

            <div>
                <h1 className="text-4xl font-bold font-headline">{user.name}, {user.age}</h1>
                <div className="flex items-center text-muted-foreground mt-1">
                    <MapPin className="h-5 w-5 mr-2" />
                    <span className="text-lg">{user.location}</span>
                </div>
            </div>

            <div className="mt-8">
                <h2 className="text-2xl font-headline font-semibold">About Me</h2>
                <p className="mt-2 text-foreground/80 text-base leading-relaxed">{user.bio}</p>
            </div>

            <div className="mt-8">
                <h2 className="text-2xl font-headline font-semibold">Interests</h2>
                {isEditing && (
                    <p className="text-sm text-muted-foreground mt-2">Select your interests from the list below.</p>
                )}
                <div className="flex flex-wrap gap-2 mt-4">
                    {isEditing ? (
                        allInterests.map((interest) => {
                            const isSelected = selectedInterests.includes(interest);
                            return (
                                <Badge 
                                    key={interest} 
                                    variant={isSelected ? "default" : "secondary"}
                                    onClick={() => toggleInterest(interest)}
                                    className={cn("text-base px-4 py-2 rounded-full cursor-pointer transition-all", { "ring-2 ring-primary ring-offset-2": isSelected })}
                                >
                                    {interest}
                                </Badge>
                            );
                        })
                    ) : (
                        user.interests.map((interest) => (
                            <Badge key={interest} variant="secondary" className="text-base px-4 py-2 rounded-full">
                                {interest}
                            </Badge>
                        ))
                    )}
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
