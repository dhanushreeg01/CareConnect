
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Mail, Phone, MapPin, Heart, Activity, ShieldCheck, CreditCard } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-80 space-y-6">
            <Card className="border-none shadow-sm text-center p-6">
              <Avatar className="h-24 w-24 mx-auto mb-4 border-4 border-primary/10">
                <AvatarImage src="https://picsum.photos/seed/user1/200/200" />
                <AvatarFallback>AW</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-headline font-bold text-primary">Alex Walker</h2>
              <p className="text-sm text-muted-foreground">Member since Jan 2024</p>
              <div className="mt-6 flex flex-col gap-2">
                <Button variant="outline" className="rounded-full border-primary text-primary">Edit Profile</Button>
                <Button variant="ghost" className="text-destructive">Log Out</Button>
              </div>
            </Card>

            <Card className="border-none shadow-sm p-6 space-y-4">
              <h3 className="font-bold flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Account Security</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Two-factor auth</span>
                  <span className="text-green-600 font-bold">Enabled</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Last password change</span>
                  <span>2 months ago</span>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex-1 w-full">
            <Tabs defaultValue="info" className="w-full">
              <TabsList className="bg-white border rounded-full p-1 h-auto mb-6 shadow-sm flex flex-wrap">
                <TabsTrigger value="info" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Personal Info</TabsTrigger>
                <TabsTrigger value="health" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Health History</TabsTrigger>
                <TabsTrigger value="billing" className="rounded-full px-6 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">Billing</TabsTrigger>
              </TabsList>

              <TabsContent value="info">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your contact details and home address.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="full-name">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="full-name" defaultValue="Alex Walker" className="pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="email" defaultValue="alex.walker@email.com" className="pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="phone" defaultValue="+1 (555) 123-4567" className="pl-10" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="address" defaultValue="789 Pine Ave, Metro City" className="pl-10" />
                        </div>
                      </div>
                    </div>
                    <Button className="rounded-full bg-primary px-8">Save Changes</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="health">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Health Profile</CardTitle>
                    <CardDescription>Confidential health information for your consultations.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="bg-secondary/30 p-4 rounded-xl flex items-center gap-3">
                        <div className="p-2 bg-white rounded-lg"><Heart className="h-5 w-5 text-red-500" /></div>
                        <div>
                          <p className="text-xs text-muted-foreground">Blood Group</p>
                          <p className="font-bold">O Positive</p>
                        </div>
                      </div>
                      <div className="bg-secondary/30 p-4 rounded-xl flex items-center gap-3">
                        <div className="p-2 bg-white rounded-lg"><Activity className="h-5 w-5 text-primary" /></div>
                        <div>
                          <p className="text-xs text-muted-foreground">Weight / Height</p>
                          <p className="font-bold">72kg / 178cm</p>
                        </div>
                      </div>
                      <div className="bg-secondary/30 p-4 rounded-xl flex items-center gap-3">
                        <div className="p-2 bg-white rounded-lg"><Activity className="h-5 w-5 text-accent" /></div>
                        <div>
                          <p className="text-xs text-muted-foreground">Blood Pressure</p>
                          <p className="font-bold">120/80 mmHg</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-bold">Known Allergies</h4>
                      <p className="text-sm p-4 border rounded-lg bg-background/50">Penicillin, Peanuts</p>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-bold">Current Medications</h4>
                      <p className="text-sm p-4 border rounded-lg bg-background/50">Vitamin D3 Supplement (Daily)</p>
                    </div>
                    <Button className="rounded-full bg-primary px-8">Update Records</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="billing">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Payment Methods</CardTitle>
                    <CardDescription>Manage your payment cards and insurance details.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-4 border rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-secondary rounded-lg"><CreditCard className="h-6 w-6 text-primary" /></div>
                        <div>
                          <p className="font-bold">•••• •••• •••• 4242</p>
                          <p className="text-xs text-muted-foreground">Expires 12/26</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">Remove</Button>
                    </div>
                    <Button variant="outline" className="rounded-full border-dashed w-full py-6">+ Add New Payment Method</Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
