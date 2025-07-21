import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function MessagesPage() {
  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-headline mb-2">Messages</h1>
        <p className="text-muted-foreground text-lg">
          Your conversations live here.
        </p>
      </div>
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-20 text-muted-foreground">
            <MessageSquare className="mx-auto h-12 w-12 mb-4" />
            <p className="text-lg">
              Our direct messaging feature is currently under construction.
            </p>
            <p>Check back soon to connect with your matches!</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
