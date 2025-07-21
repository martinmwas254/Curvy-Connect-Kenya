import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Users, ShieldCheck } from 'lucide-react';
import { Icons } from '@/components/Icons';
import MainNav from '@/components/MainNav';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto h-20 flex items-center justify-between z-40">
        <Link href="/" className="flex items-center gap-2">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="font-bold text-xl font-headline">Curvy Connect Kenya</span>
        </Link>
        <div className="flex items-center gap-2">
          <MainNav />
          <Button asChild variant="outline">
             <Link href="/admin/login">Admin</Link>
          </Button>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1">
        <section className="relative py-20 md:py-32 bg-background">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight tracking-tighter">
              Find Your Spark. <br />
              <span className="text-primary">Connect with Confidence.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Welcome to Kenya&apos;s most vibrant community for curvy singles.
              Embrace who you are and find meaningful connections.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="font-bold">
                <Link href="/browse">Explore Profiles</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-accent/20 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/20 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-24">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Why You&apos;ll Love Us</h2>
              <p className="mt-4 text-muted-foreground text-lg">
                We&apos;re dedicated to creating a safe and empowering space for you.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-secondary p-4 rounded-full w-fit">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Real Connections</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Connect with genuine people looking for meaningful relationships in a positive environment.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-secondary p-4 rounded-full w-fit">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Vibrant Community</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Join a growing community that celebrates diversity, body positivity, and self-love.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto bg-secondary p-4 rounded-full w-fit">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Safe & Secure</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Your safety is our priority. We use AI moderation to ensure a respectful and secure experience.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        <section className="py-20 md:py-24 bg-secondary/50">
            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Ready to Start Your Journey?</h2>
                    <p className="mt-4 text-muted-foreground text-lg">Join Curvy Connect Kenya today and discover a world of possibilities. Your next great connection is just a click away.</p>
                     <Button asChild size="lg" className="mt-8 font-bold">
                        <Link href="/browse">Join The Community</Link>
                    </Button>
                </div>
                 <div className="relative h-80 rounded-lg overflow-hidden shadow-2xl">
                    <Image src="https://placehold.co/600x400" alt="Happy couple" layout="fill" objectFit="cover" data-ai-hint="happy couple" />
                </div>
            </div>
        </section>
      </main>

      <footer className="py-8 bg-background border-t">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Curvy Connect Kenya. All Rights Reserved.</p>
          <div className="flex justify-center gap-4 mt-4">
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
