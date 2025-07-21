"use client";

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { UserCard } from '@/components/UserCard';
import { mockUsers, type UserProfile } from '@/lib/mockdata';
import { Search } from 'lucide-react';

export default function BrowsePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = mockUsers.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.interests.some(interest => interest.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-headline mb-2">Explore Profiles</h1>
        <p className="text-muted-foreground text-lg">
          Discover vibrant individuals from all over Kenya.
        </p>
        <div className="mt-6 max-w-lg relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, location, or interest..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>
      </div>
      
      {filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
            <h2 className="text-2xl font-headline">No Profiles Found</h2>
            <p className="text-muted-foreground mt-2">Try adjusting your search terms to find more people.</p>
        </div>
      )}
    </div>
  );
}
