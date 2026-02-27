
"use client";

import { use, useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { doctors } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar as CalendarUI } from "@/components/ui/calendar";
import { Clock, CheckCircle2, Video, ShieldCheck, MapPin, Star, Calendar } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";

export default function BookingPage({ params }: { params: Promise<{ doctorId: string }> }) {
  const { doctorId } = use(params);
  const doctor = doctors.find(d => d.id === doctorId);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setDate(new Date());
  }, []);

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "01:30 PM", "02:30 PM", "03:30 PM", "04:30 PM"
  ];

  if (!doctor) return <div>Doctor not found.</div>;

  const handleBooking = () => {
    if (!date || !selectedTime) {
      toast({
        title: "Incomplete selection",
        description: "Please select both a date and a time slot.",
        variant: "destructive"
      });
      return;
    }
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="max-w-md w-full text-center border-none shadow-2xl p-8 rounded-3xl animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-headline font-bold text-primary mb-2">Booking Confirmed!</h1>
            <p className="text-muted-foreground mb-8">
              Your virtual consultation with {doctor.name} is scheduled for 
              <strong> {date?.toLocaleDateString()} at {selectedTime}</strong>.
            </p>
            <div className="space-y-4">
              <Button asChild className="w-full rounded-full bg-primary h-12 text-lg">
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
              <p className="text-xs text-muted-foreground">
                A confirmation email and meeting link have been sent to your registered email.
              </p>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1">
            <Card className="border-none shadow-lg overflow-hidden">
              <div className="relative h-48 w-full">
                <Image src={doctor.imageUrl} alt={doctor.name} fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <Badge className="bg-accent mb-2">{doctor.specialty}</Badge>
                <h1 className="text-2xl font-headline font-bold text-primary">{doctor.name}</h1>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" /> {doctor.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Video className="h-4 w-4 text-primary" /> Virtual Consultations Only
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-primary" /> HIPAA Compliant Video
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t">
                  <p className="text-sm font-semibold mb-2">Patient Feedback</p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(i => (
                      <Star key={i} className={`h-4 w-4 ${i <= Math.floor(doctor.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                    ))}
                    <span className="text-sm ml-2 font-medium">{doctor.rating} / 5.0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="border-none shadow-lg overflow-hidden">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle>Schedule Appointment</CardTitle>
                <CardDescription className="text-primary-foreground/80">Select your preferred date and time slot.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="p-6 border-b md:border-b-0 md:border-r">
                    <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" /> 1. Select Date
                    </h3>
                    <CalendarUI
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      className="rounded-md border-none"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" /> 2. Available Slots
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          className={`rounded-full h-12 ${selectedTime === time ? 'bg-primary' : 'hover:bg-secondary'}`}
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-secondary/40 rounded-2xl gap-4">
              <div className="text-center sm:text-left">
                <p className="text-sm text-muted-foreground">Selected Time</p>
                <p className="text-xl font-bold text-primary">
                  {isMounted && date ? date.toLocaleDateString() : "No date"} at {selectedTime || "..."}
                </p>
              </div>
              <Button 
                onClick={handleBooking} 
                className="h-14 px-12 rounded-full bg-primary hover:bg-primary/90 text-lg font-bold w-full sm:w-auto"
                disabled={!selectedTime || !isMounted}
              >
                Confirm Booking
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
