"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MessagesPage() {
  return (
    <div className="container mx-auto py-8">
        <Card className="w-full max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Messages</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    The messaging feature has been removed.
                </p>
            </CardContent>
        </Card>
    </div>
  );
}
