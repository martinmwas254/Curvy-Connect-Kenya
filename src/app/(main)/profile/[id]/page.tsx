
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useState, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { mockUsers, allInterests, UserProfile } from '@/lib/mockdata';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { MapPin, Heart, Flag, Edit, Save, XCircle, Camera, MessageSquare } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  
  const userId = params.id;
  const userProfile = mockUsers.find((u) => u.id === parseInt(userId as string));

  const [user, setUser] = useState<UserProfile | undefined>(userProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [editedBio, setEditedBio] = useState(user?.bio || '');
  const [selectedInterests, setSelectedInterests] = useState(user?.interests || []);
  const [profileImage, setProfileImage] = useState(user?.imageUrl || '');
  const [backgroundImage, setBackgroundImage] = useState(user?.imageUrl || '');


  const fileInputRef = useRef<HTMLInputElement>(null);
  const bgFileInputRef = useRef<HTMLInputElement>(null);

  if (!user) {
    return (
      <div className="container text-center py-20">
        <h1 className="text-2xl font-bold">User not found</h1>
        <Button onClick={() => router.push('/browse')} className="mt-4">Back to Browse</Button>
      </div>
    );
  }
  
  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (!isEditing) {
        // Entering edit mode, initialize edit states
        setEditedBio(user.bio);
        setSelectedInterests([...user.interests]);
        setProfileImage(user.imageUrl);
        setBackgroundImage(user.imageUrl);
    }
  };

  const handleSave = () => {
    setUser(currentUser => {
        if (!currentUser) return undefined;
        const updatedUser = {
            ...currentUser,
            bio: editedBio,
            interests: selectedInterests,
            imageUrl: profileImage,
        };
        // In a real app, you'd send this to a backend API
        // For now, we just update the local state
        const userIndex = mockUsers.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            mockUsers[userIndex] = updatedUser;
        }
        return updatedUser;
    });
    setIsEditing(false);
    toast({
        title: "Profile Updated",
        description: "Your changes have been saved successfully.",
    });
  };
  
  const handleCancel = () => {
    setIsEditing(false);
  };
  
  const handleInterestToggle = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest) 
        : [...prev, interest]
    );
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
        toast({
            title: "New picture selected",
            description: "Click 'Save Changes' to update your profile picture.",
        });
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleBgImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackgroundImage(reader.result as string);
        toast({
            title: "New background picture selected",
            description: "Click 'Save Changes' to update your background picture.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarClick = () => {
    if (isEditing) {
      fileInputRef.current?.click();
    }
  };

  const handleReport = () => {
    toast({
      title: "Profile Reported",
      description: `Thank you for helping keep our community safe. We've received your report for ${user.name}.`,
      variant: "default",
    });
  };

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card className="overflow-hidden shadow-2xl">
        <div className="relative h-64 md:h-80 w-full bg-secondary group">
          <Image src={backgroundImage} alt={user.name} layout="fill" objectFit="cover" className="opacity-50" data-ai-hint="background pattern" />
           {isEditing && (
              <div className="absolute top-4 right-4 z-10">
                <Button variant="outline" onClick={() => bgFileInputRef.current?.click()}>
                  <Camera className="mr-2 h-4 w-4"/>
                  Change Background
                </Button>
                <Input 
                  type="file" 
                  ref={bgFileInputRef} 
                  onChange={handleBgImageChange}
                  className="hidden" 
                  accept="image/*"
                />
              </div>
           )}
           <div className="absolute bottom-[-50px] left-8 flex items-end gap-4">
             <div 
                className={`h-40 w-40 rounded-full overflow-hidden border-4 border-background bg-background shadow-lg relative group ${isEditing ? 'cursor-pointer' : ''}`}
                onClick={handleAvatarClick}
              >
                <Image src={profileImage} alt={user.name} width={160} height={160} objectFit="cover" data-ai-hint="profile photo" />
                {isEditing && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="h-8 w-8 text-white" />
                    </div>
                )}
             </div>
              {isEditing && (
                <div>
                  <Button variant="outline" onClick={handleAvatarClick}>
                    <Camera className="mr-2 h-4 w-4"/>
                    Change Picture
                  </Button>
                   <Input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleImageChange}
                      className="hidden" 
                      accept="image/*"
                  />
                </div>
              )}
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
                        <Button variant="outline" onClick={handleEditToggle}>
                            <Edit className="mr-2 h-4 w-4" /> Edit Profile
                        </Button>
                        <Button onClick={() => router.push('/messages')}>
                            <MessageSquare className="mr-2 h-4 w-4" /> Message
                        </Button>
                        <Button variant="secondary">
                            <Heart className="mr-2 h-4 w-4" /> Like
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
                {isEditing ? (
                    <Textarea 
                        value={editedBio}
                        onChange={(e) => setEditedBio(e.target.value)}
                        rows={4}
                        className="mt-2 text-base"
                    />
                ) : (
                    <p className="mt-2 text-foreground/80 text-base leading-relaxed">{user.bio}</p>
                )}
            </div>

            <div className="mt-8">
                <h2 className="text-2xl font-headline font-semibold">Interests</h2>
                <div className="flex flex-wrap gap-2 mt-4">
                    {isEditing ? (
                        allInterests.map((interest) => (
                           <button key={interest} onClick={() => handleInterestToggle(interest)}>
                               <Badge 
                                    variant={selectedInterests.includes(interest) ? 'default' : 'secondary'}
                                    className="text-base px-4 py-2 rounded-full cursor-pointer"
                                >
                                    {interest}
                                </Badge>
                           </button>
                        ))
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
