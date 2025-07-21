"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { moderateProfileDescription } from "@/ai/flows/moderate-profile-description";
import type { ModerateProfileDescriptionOutput } from "@/ai/flows/moderate-profile-description";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Loader2, ShieldCheck, ShieldAlert } from "lucide-react";

const formSchema = z.object({
  profileDescription: z.string().min(10, "Description must be at least 10 characters long."),
});

type FormValues = z.infer<typeof formSchema>;

export default function ProfileModeration() {
  const [result, setResult] = useState<ModerateProfileDescriptionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      profileDescription: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);
    try {
      const moderationResult = await moderateProfileDescription(data);
      setResult(moderationResult);
    } catch (error) {
      console.error("Moderation failed:", error);
      setResult({ isFlagged: true, reason: "An error occurred during moderation." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Profile Moderation</CardTitle>
        <CardDescription>
          Enter a user's profile description to check for inappropriate content.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="profileDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Profile Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Lover of art, travel, and good food..."
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Review Profile
            </Button>
          </form>
        </Form>
        {result && (
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Moderation Result:</h3>
            <Card className={result.isFlagged ? "border-destructive" : "border-green-500"}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                    <div className={result.isFlagged ? "text-destructive" : "text-green-500"}>
                        {result.isFlagged ? <ShieldAlert className="h-8 w-8" /> : <ShieldCheck className="h-8 w-8" />}
                    </div>
                    <div>
                        <Badge variant={result.isFlagged ? "destructive" : "default"} className={!result.isFlagged ? "bg-green-500 hover:bg-green-600" : ""}>
                            {result.isFlagged ? "Flagged for Review" : "Looks Good"}
                        </Badge>
                        <p className="mt-2 text-sm text-muted-foreground">
                            {result.isFlagged ? result.reason : "This profile description seems appropriate."}
                        </p>
                    </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
