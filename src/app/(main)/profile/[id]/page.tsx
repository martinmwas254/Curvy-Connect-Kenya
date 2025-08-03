
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useState, useRef, ChangeEvent, useEffect } from 'react';
import Image from 'next/image';
import { allInterests, UserProfile } from '@/lib/mockdata';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { MapPin, Flag, Edit, Save, XCircle, Camera, Settings, MessageSquare, Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';
import { useUserAuth } from '@/hooks/use-user-auth.tsx';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db, storage } from '@/lib/firebase';
import { ref, uploadString, getDownloadURL } from "firebase/storage";
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const { user: authUser, isLoading: authLoading } = useUserAuth();
  
  const userId = params.id as string;

  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Editable fields
  const [editedBio, setEditedBio] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [profileImage, setProfileImage] = useState('');
  const [newProfileImage, setNewProfileImage] = useState<string | null>(null); // To hold Data URL of new image
  const [backgroundImage, setBackgroundImage] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const isOwnProfile = authUser?.uid === userId;

  useEffect(() => {
    const fetchUser = async () => {
        if (!userId) return;
        setIsLoading(true);
        try {
            const userDocRef = doc(db, 'users', userId);
            const userDoc = await getDoc(userDocRef);
            if(userDoc.exists()) {
                const userData = userDoc.data() as UserProfile;
                setUser(userData);
                setEditedBio(userData.bio);
                setSelectedInterests(userData.interests);
                setProfileImage(userData.imageUrl);
                setBackgroundImage(userData.imageUrl); // Or a different field if you add one
            } else {
                toast({ variant: 'destructive', title: 'User not found'});
                router.push('/browse');
            }
        } catch (error) {
            console.error("Error fetching user:", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Failed to fetch user data.'});
        } finally {
            setIsLoading(false);
        }
    }
    fetchUser();
  }, [userId, router, toast]);

  
  const handleEditToggle = () => {
    if (!isOwnProfile || !user) return;
    setIsEditing(!isEditing);
    if (!isEditing) {
        setEditedBio(user.bio);
        setSelectedInterests([...user.interests]);
        setProfileImage(user.imageUrl);
        setNewProfileImage(null);
    }
  };

  const handleSave = async () => {
    if (!isOwnProfile || !user) return;
    setIsSaving(true);
    let newImageUrl = profileImage;

    try {
        if(newProfileImage) {
            const storageRef = ref(storage, `profile_images/${userId}/${Date.now()}`);
            const snapshot = await uploadString(storageRef, newProfileImage, 'data_url');
            newImageUrl = await getDownloadURL(snapshot.ref);
        }
        
        const userDocRef = doc(db, 'users', userId);
        const updatedData = {
            bio: editedBio,
            interests: selectedInterests,
            imageUrl: newImageUrl
        };
        await updateDoc(userDocRef, updatedData);

        setUser(currentUser => currentUser ? { ...currentUser, ...updatedData, imageUrl: newImageUrl } : null);
        setProfileImage(newImageUrl);
        setNewProfileImage(null);
        setIsEditing(false);
        toast({
            title: "Profile Updated",
            description: "Your changes have been saved successfully.",
        });
    } catch(error) {
        console.error("Error updating profile: ", error);
        toast({
            variant: "destructive",
            title: "Update Failed",
            description: "Could not save your changes. Please try again.",
        });
    } finally {
        setIsSaving(false);
    }
  };
  
  const handleCancel = () => {
    setIsEditing(false);
    if (user) {
        setNewProfileImage(null); // Discard image changes
        setProfileImage(user.imageUrl);
    }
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
        const result = reader.result as string;
        setNewProfileImage(result); // Store the base64 string
        setProfileImage(result); // Update the preview immediately
        toast({
            title: "New picture selected",
            description: "Click 'Save Changes' to update your profile picture.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAvatarClick = () => {
    if (isEditing && isOwnProfile) {
      fileInputRef.current?.click();
    }
  };

  const handleReport = () => {
    toast({
      title: "Profile Reported",
      description: `Thank you for helping keep our community safe. We've received your report for ${user?.name}.`,
      variant: "default",
    });
  };

  if (authLoading || isLoading) {
    return (
      <div className="container mx-auto max-w-4xl py-8">
        <Card className="overflow-hidden">
          <Skeleton className="h-64 md:h-80 w-full" />
          <CardContent className="pt-20 px-8 pb-8">
            <div className="flex justify-end gap-2">
              <Skeleton className="h-10 w-32" />
            </div>
            <div>
              <Skeleton className="h-10 w-1/2" />
              <Skeleton className="h-6 w-1/4 mt-2" />
            </div>
            <div className="mt-8">
              <Skeleton className="h-8 w-1/3 mb-2" />
              <Skeleton className="h-20 w-full" />
            </div>
            <div className="mt-8">
              <Skeleton className="h-8 w-1/4 mb-4" />
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-8 w-20 rounded-full" />
                <Skeleton className="h-8 w-24 rounded-full" />
                <Skeleton className="h-8 w-16 rounded-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container text-center py-20">
        <h1 className="text-2xl font-bold">User not found</h1>
        <Button onClick={() => router.push('/browse')} className="mt-4">Back to Browse</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card className="overflow-hidden shadow-2xl">
        <div className="relative h-64 md:h-80 w-full bg-secondary group">
          <Image src={backgroundImage || 'https://placehold.co/1200x400.png'} alt={user.name} layout="fill" objectFit="cover" className="opacity-50" data-ai-hint="background pattern" />
           <div className="absolute bottom-[-50px] left-8 flex items-end gap-4">
             <div 
                className={`h-40 w-40 rounded-full overflow-hidden border-4 border-background bg-background shadow-lg relative group ${isEditing && isOwnProfile ? 'cursor-pointer' : ''}`}
                onClick={handleAvatarClick}
              >
                <Image src={profileImage || 'https://placehold.co/400x400.png'} alt={user.name} width={160} height={160} objectFit="cover" data-ai-hint="profile photo" />
                {isEditing && isOwnProfile && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="h-8 w-8 text-white" />
                    </div>
                )}
             </div>
              {isEditing && isOwnProfile && (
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
                {isOwnProfile ? (
                    isEditing ? (
                        <>
                            <Button variant="outline" onClick={handleCancel} disabled={isSaving}>
                                <XCircle className="mr-2 h-4 w-4" /> Cancel
                            </Button>
                            <Button onClick={handleSave} disabled={isSaving}>
                                {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                                {isSaving ? 'Saving...' : 'Save Changes'}
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button variant="outline" onClick={handleEditToggle}>
                                <Edit className="mr-2 h-4 w-4" /> Edit Profile
                            </Button>
                            <Button asChild variant="secondary">
                               <Link href="/dashboard/settings">
                                 <Settings className="mr-2 h-4 w-4" /> Settings
                               </Link>
                            </Button>
                        </>
                    )
                ) : (
                    <>
                        <Button asChild>
                            <Link href={`/messages?userId=${user.id}`}>
                                <MessageSquare className="mr-2 h-4 w-4" /> Message User
                            </Link>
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
                {isEditing && isOwnProfile ? (
                    <Textarea 
                        value={editedBio}
                        onChange={(e) => setEditedBio(e.target.value)}
                        rows={4}
                        className="mt-2 text-base"
                        disabled={isSaving}
                    />
                ) : (
                    <p className="mt-2 text-foreground/80 text-base leading-relaxed whitespace-pre-wrap">{user.bio}</p>
                )}
            </div>

            <div className="mt-8">
                <h2 className="text-2xl font-headline font-semibold">Interests</h2>
                <div className="flex flex-wrap gap-2 mt-4">
                    {isEditing && isOwnProfile ? (
                        allInterests.map((interest) => (
                           <button key={interest} onClick={() => handleInterestToggle(interest)} disabled={isSaving}>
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
