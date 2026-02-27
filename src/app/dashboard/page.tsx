
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { appointments } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Video, FileText, ChevronRight, UserCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/firebase";

export default function Dashboard() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  const upcoming = appointments.filter(a => a.status === 'upcoming');
  const past = appointments.filter(a => a.status === 'completed');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Welcome back, {user.displayName || 'Alex'}</h1>
            <p className="text-muted-foreground">You have {upcoming.length} consultations scheduled this week.</p>
          </div>
          <Button asChild className="rounded-full bg-accent hover:bg-accent/80 text-white font-semibold">
            <Link href="/doctors" className="flex items-center gap-2">
              Book New Appointment <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-headline font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" /> Upcoming Appointments
            </h2>
            {upcoming.length > 0 ? (
              upcoming.map((appt) => (
                <Card key={appt.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    <div className="bg-primary/5 p-6 flex flex-col justify-center items-center text-center min-w-[150px]">
                      <span className="text-sm font-bold text-primary uppercase">{appt.date.split('-')[1]}</span>
                      <span className="text-4xl font-headline font-black text-primary">{appt.date.split('-')[2]}</span>
                      <span className="text-sm font-medium text-muted-foreground">{appt.date.split('-')[0]}</span>
                    </div>
                    <CardContent className="p-6 flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <Badge variant="secondary" className="mb-2 bg-secondary text-primary border-none">
                            {appt.type} Consultation
                          </Badge>
                          <h3 className="text-lg font-bold">{appt.doctorName}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {appt.time}</span>
                            <span className="flex items-center gap-1"><Video className="h-4 w-4" /> Video Call</span>
                          </div>
                        </div>
                        <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-secondary">
                          Join Call
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="border-dashed bg-transparent p-12 text-center">
                <p className="text-muted-foreground">No upcoming appointments found.</p>
              </Card>
            )}

            <h2 className="text-xl font-headline font-semibold pt-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Past Consultations
            </h2>
            <div className="space-y-4">
              {past.map((appt) => (
                <Card key={appt.id} className="bg-white/50 border-none shadow-sm">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        <UserCircle className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{appt.doctorName}</p>
                        <p className="text-xs text-muted-foreground">{appt.date} • {appt.time}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary">View Summary</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl">Health Tips</CardTitle>
                <CardDescription className="text-primary-foreground/80">Stay informed about your well-being.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-white/10 rounded-lg">
                  <p className="text-sm font-medium">Hydration Check</p>
                  <p className="text-xs text-white/70">Remember to drink at least 8 glasses of water today.</p>
                </div>
                <div className="p-3 bg-white/10 rounded-lg">
                  <p className="text-sm font-medium">Daily Walk</p>
                  <p className="text-xs text-white/70">A 15-minute walk can significantly boost your mood and heart health.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">Our AI assistant can help with preliminary symptoms.</p>
                <Button asChild className="w-full rounded-full bg-accent text-white" variant="default">
                  <Link href="/assistant">Talk to AI Assistant</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
