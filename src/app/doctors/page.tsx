
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { doctors, hospitals } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Star, Calendar, Filter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DoctorsDirectory() {
  const [search, setSearch] = useState("");
  const filteredDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(search.toLowerCase()) || 
    d.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-10 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-headline font-bold text-primary mb-4">Find Healthcare</h1>
          <p className="text-muted-foreground text-lg mb-8">Browse our directory of top-rated specialists and leading hospitals available for virtual consultation.</p>
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
            <Input 
              placeholder="Search by doctor name or specialty..." 
              className="pl-10 h-14 rounded-full border-none shadow-md bg-white focus:ring-2 focus:ring-primary"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        <Tabs defaultValue="doctors" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="bg-white border rounded-full p-1 h-auto shadow-sm">
              <TabsTrigger value="doctors" className="rounded-full px-8 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Doctors</TabsTrigger>
              <TabsTrigger value="hospitals" className="rounded-full px-8 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Hospitals</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="doctors">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDoctors.map((dr) => (
                <Card key={dr.id} className="overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 group">
                  <div className="relative h-64 w-full">
                    <Image 
                      src={dr.imageUrl} 
                      alt={dr.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <div className="text-white">
                        <Badge className="mb-2 bg-accent text-white border-none">{dr.specialty}</Badge>
                        <h3 className="text-2xl font-headline font-bold">{dr.name}</h3>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <MapPin className="h-4 w-4 text-primary" />
                        {dr.location}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-foreground">{dr.rating}</span> (120+ reviews)
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Calendar className="h-4 w-4 text-primary" />
                        Available: {dr.availability.join(", ")}
                      </div>
                    </div>
                    <Button asChild className="w-full rounded-full bg-primary hover:bg-primary/90">
                      <Link href={`/book/${dr.id}`}>Book Virtual Visit</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
              {filteredDoctors.length === 0 && (
                <div className="col-span-full py-20 text-center">
                  <p className="text-xl text-muted-foreground">No doctors matching your search found.</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="hospitals">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {hospitals.map((h) => (
                <Card key={h.id} className="overflow-hidden border-none shadow-sm flex flex-col md:flex-row h-full">
                  <div className="relative w-full md:w-1/3 h-48 md:h-auto">
                    <Image src={h.imageUrl} alt={h.name} fill className="object-cover" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <Badge variant="outline" className="mb-2 border-primary text-primary">{h.type}</Badge>
                      <h3 className="text-xl font-headline font-bold text-primary">{h.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1 mb-4 flex items-center gap-1">
                        <MapPin className="h-4 w-4" /> {h.address}
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Comprehensive care with the latest technology and a patient-first approach.
                      </p>
                    </div>
                    <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-secondary">
                      View Facilities
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
