
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeartPulse, Video, MessageCircle, Calendar, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useUser } from "@/firebase";

export default function Home() {
  const { user } = useUser();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 h-16 flex items-center border-b bg-white">
        <Link href="/" className="flex items-center gap-2">
          <HeartPulse className="h-6 w-6 text-primary" />
          <span className="font-headline font-bold text-xl text-primary">CareConnect</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/doctors">
            Find Doctors
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/assistant">
            AI Assistant
          </Link>
          {user ? (
            <Button asChild size="sm" className="rounded-full">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild size="sm" className="rounded-full">
                <Link href="/signup">Sign Up</Link>
              </Button>
            </>
          )}
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary">
                    Compassionate Care, Connected Anywhere.
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Experience healthcare that fits your life. Connect with world-class doctors via secure video consultations from the comfort of your home.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90">
                    <Link href="/doctors">Book Appointment</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-full border-primary text-primary hover:bg-secondary">
                    <Link href="/assistant">Try AI Symptom Checker</Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/telehealth1/1200/800"
                  alt="Telehealth Video Call"
                  fill
                  className="object-cover"
                  data-ai-hint="doctor patient"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">How CareConnect Works</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                  Simple, secure, and smart healthcare for everyone.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-background/50">
                <CardContent className="pt-6 flex flex-col items-center">
                  <div className="p-3 bg-secondary rounded-full mb-4">
                    <MessageCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Check Symptoms</h3>
                  <p className="text-muted-foreground text-sm">
                    Use our AI Symptom Assistant for an immediate preliminary assessment.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-background/50">
                <CardContent className="pt-6 flex flex-col items-center">
                  <div className="p-3 bg-secondary rounded-full mb-4">
                    <Calendar className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Book a Session</h3>
                  <p className="text-muted-foreground text-sm">
                    Browse specialists and book a time that works for you in seconds.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-background/50">
                <CardContent className="pt-6 flex flex-col items-center">
                  <div className="p-3 bg-secondary rounded-full mb-4">
                    <Video className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Secure Consult</h3>
                  <p className="text-muted-foreground text-sm">
                    Join high-quality, encrypted video calls with your provider.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-muted/20">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© 2024 CareConnect Inc. All rights reserved.</p>
          <nav className="flex gap-4 sm:gap-6">
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Terms of Service
            </Link>
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Privacy Policy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
