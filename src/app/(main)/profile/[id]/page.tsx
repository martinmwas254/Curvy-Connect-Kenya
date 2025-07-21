
"use client";

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { mockUsers } from '@/lib/mockdata';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, MessageSquare, Heart, Flag } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  
  const userId = params.id;
  const user = mockUsers.find((u) => u.id === parseInt(userId as string));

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

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card className="overflow-hidden shadow-2xl">
        <div className="relative h-64 md:h-80 w-full bg-secondary">
          <Image src={user.imageUrl} alt={user.name} layout="fill" objectFit="cover" className="opacity-50" data-ai-hint="background pattern" />
           <div className="absolute bottom-[-50px] left-8">
             <div className="h-40 w-40 rounded-full overflow-hidden border-4 border-background bg-background shadow-lg">
                <Image src={user.imageUrl} alt={user.name} width={160} height={160} objectFit="cover" data-ai-hint="profile photo" />
             </div>
           </div>
        </div>
        <CardContent className="pt-20 px-8 pb-8">
            <div className="flex justify-end gap-2">
                <Button asChild>
                  <Link href="/messages">
                    <MessageSquare className="mr-2 h-4 w-4" /> Message
                  </Link>
                </Button>
                 <Button variant="secondary">
                    <Heart className="mr-2 h-4 w-4" /> Like
                </Button>
                <Button variant="outline" size="icon" onClick={handleReport}>
                    <Flag className="h-4 w-4" />
                    <span className="sr-only">Report</span>
                </Button>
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
                <div className="flex flex-wrap gap-2 mt-4">
                    {user.interests.map((interest) => (
                        <Badge key={interest} variant="secondary" className="text-base px-4 py-2 rounded-full">
                            {interest}
                        </Badge>
                    ))}
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
