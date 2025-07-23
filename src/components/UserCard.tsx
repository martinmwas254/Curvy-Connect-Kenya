
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { UserProfile } from '@/lib/mockdata';
import { MapPin, Eye, MessageSquare } from 'lucide-react';

type UserCardProps = {
  user: UserProfile;
};

export function UserCard({ user }: UserCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <CardHeader className="p-0 relative">
        <Link href={`/profile/${user.id}`}>
          <Image
            src={user.imageUrl}
            alt={user.name}
            width={400}
            height={400}
            className="aspect-square object-cover w-full"
            data-ai-hint="profile photo"
          />
        </Link>
      </CardHeader>
      <CardContent className="pt-4 flex-grow">
        <Link href={`/profile/${user.id}`}>
          <CardTitle className="font-headline text-xl hover:text-primary transition-colors">{user.name}, {user.age}</CardTitle>
        </Link>
        <div className="flex items-center text-muted-foreground mt-1 text-sm">
          <MapPin className="h-4 w-4 mr-1.5" />
          <span>{user.location}</span>
        </div>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2">
        <Button asChild className="w-full font-bold">
          <Link href={`/profile/${user.id}`}>
            <Eye className="mr-2 h-4 w-4" /> Profile
          </Link>
        </Button>
         <Button asChild variant="outline" className="w-full">
            <Link href={`/messages?userId=${user.id}`}>
                <MessageSquare className="mr-2 h-4 w-4" /> Chat
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
