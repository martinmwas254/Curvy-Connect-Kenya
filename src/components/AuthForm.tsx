
"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type AuthFormProps = {
  type: "login" | "signup";
};

type SignupFormValues = z.infer<typeof signupSchema>;
type LoginFormValues = z.infer<typeof loginSchema>;


export function AuthForm({ type }: AuthFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const {
    register: registerSignup,
    handleSubmit: handleSignupSubmit,
    formState: { errors: signupErrors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });


  const onLogin: SubmitHandler<LoginFormValues> = async (data) => {
    setIsLoading(true);
    try {
        await signInWithEmailAndPassword(auth, data.email, data.password);
        toast({
            title: "Login Successful",
            description: "Welcome back!",
        });
        router.push('/dashboard');
    } catch (error: any) {
        handleAuthError(error);
    } finally {
        setIsLoading(false);
    }
  };

  const onSignup: SubmitHandler<SignupFormValues> = async (data) => {
    setIsLoading(true);
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
        const user = userCredential.user;

        await setDoc(doc(db, "users", user.uid), {
            id: user.uid,
            name: data.name,
            email: data.email,
            age: 18, // Default age
            location: "Not specified",
            bio: "Tell everyone a little bit about yourself!",
            imageUrl: `https://placehold.co/400x400?text=${data.name[0]}`,
            interests: [],
            createdAt: new Date().toISOString()
        });

        toast({
            title: "Account Created!",
            description: "Welcome to Curvy Connect. You can now log in.",
        });
        router.push('/login');
    } catch (error: any) {
        handleAuthError(error);
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleAuthError = (error: any) => {
       let errorMessage = "An unknown error occurred.";
        if (error.code) {
            switch (error.code) {
                case "auth/email-already-in-use":
                    errorMessage = "This email address is already in use.";
                    break;
                case "auth/invalid-email":
                    errorMessage = "Please enter a valid email address.";
                    break;
                case "auth/invalid-credential":
                case "auth/wrong-password":
                case "auth/user-not-found":
                     errorMessage = "Invalid email or password.";
                    break;
                case "auth/weak-password":
                    errorMessage = "The password is too weak.";
                    break;
                default:
                    errorMessage = "An error occurred. Please try again.";
            }
        }
        toast({
            variant: "destructive",
            title: "Authentication Failed",
            description: errorMessage,
        });
  }

  if (type === 'login') {
    return (
        <form onSubmit={handleLoginSubmit(onLogin)} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" {...registerLogin("email")} />
            {loginErrors.email && <p className="text-sm text-destructive">{loginErrors.email.message}</p>}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" {...registerLogin("password")} />
            {loginErrors.password && <p className="text-sm text-destructive">{loginErrors.password.message}</p>}
          </div>
          <Button disabled={isLoading} className="w-full">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign In
          </Button>
        </form>
    )
  }

  return (
    <form onSubmit={handleSignupSubmit(onSignup)} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Your Name" {...registerSignup("name")} />
          {signupErrors.name && <p className="text-sm text-destructive">{signupErrors.name.message}</p>}
        </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="m@example.com" {...registerSignup("email")} />
        {signupErrors.email && <p className="text-sm text-destructive">{signupErrors.email.message}</p>}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" {...registerSignup("password")} />
        {signupErrors.password && <p className="text-sm text-destructive">{signupErrors.password.message}</p>}
      </div>
      <Button disabled={isLoading} className="w-full">
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Create Account
      </Button>
    </form>
  );
}
