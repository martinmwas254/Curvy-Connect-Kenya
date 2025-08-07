
"use client";

import { Suspense } from 'react';
import { MessagesClient } from '@/components/MessagesClient';
import { Skeleton } from '@/components/ui/skeleton';

function MessagesLoading() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 h-full">
            <div className="border-r flex flex-col">
                <div className="p-4 border-b space-y-4">
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="h-10 w-full" />
                </div>
                <div className="flex-1 p-4 space-y-4">
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                </div>
            </div>
            <div className="md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center">
                 <Skeleton className="h-48 w-48 rounded-full" />
                 <Skeleton className="h-8 w-72 mt-4" />
                 <Skeleton className="h-4 w-96 mt-2" />
            </div>
        </div>
    )
}

export default function MessagesPage() {
  return (
    <div className="h-full">
        <Suspense fallback={<MessagesLoading />}>
            <MessagesClient />
        </Suspense>
    </div>
  );
}
