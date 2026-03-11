"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, User, Building2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function RegisterPage() {
  const [userType, setUserType] = useState<"graduate" | "employer" | null>(null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-xl space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-headline font-bold text-3xl text-primary mb-6">
            <div className="relative h-10 w-10 bg-accent rounded-xl flex items-center justify-center">
              <span className="text-white text-xl font-bold">I</span>
            </div>
            <span>Indima Gradlink</span>
          </Link>
          <h2 className="text-3xl font-bold text-slate-900">Create your account</h2>
          <p className="text-slate-500 mt-2">Join the leading network for graduate excellence</p>
        </div>

        {!userType ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card 
              className="cursor-pointer hover:border-primary/50 transition-all shadow-lg hover:shadow-xl rounded-3xl group"
              onClick={() => setUserType("graduate")}
            >
              <CardHeader className="text-center pt-8 pb-4">
                <div className="mx-auto h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                  <User className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl">I am a Graduate</CardTitle>
                <CardDescription>Looking to kickstart my professional career</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pb-8">
                <ul className="text-sm space-y-2 text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> AI-powered job matching</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Verified profile badges</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Free career resources</li>
                </ul>
                <Button className="w-full rounded-xl bg-primary">Join as Graduate</Button>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:border-accent/50 transition-all shadow-lg hover:shadow-xl rounded-3xl group"
              onClick={() => setUserType("employer")}
            >
              <CardHeader className="text-center pt-8 pb-4">
                <div className="mx-auto h-16 w-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
                  <Building2 className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl">I am an Employer</CardTitle>
                <CardDescription>Looking for high-potential verified talent</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pb-8">
                <ul className="text-sm space-y-2 text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Advanced talent sourcing</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Enterprise-ready analytics</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Streamlined recruitment</li>
                </ul>
                <Button variant="secondary" className="w-full rounded-xl">Join as Employer</Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="border-none shadow-2xl rounded-3xl overflow-hidden bg-white animate-in slide-in-from-bottom-4 duration-500">
            <CardHeader className="flex flex-row items-center justify-between border-b pb-6 mb-6">
              <div>
                <CardTitle className="text-2xl">Register as {userType === 'graduate' ? 'Graduate' : 'Employer'}</CardTitle>
                <CardDescription>Please fill in your details below</CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setUserType(null)} className="text-accent">Change type</Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" className="rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" className="rounded-xl h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" placeholder="john@example.com" className="rounded-xl h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Create Password</Label>
                <Input id="password" type="password" className="rounded-xl h-12" />
              </div>
              
              {userType === 'graduate' ? (
                <div className="space-y-2">
                  <Label htmlFor="university">University / Institution</Label>
                  <Input id="university" placeholder="Global Tech University" className="rounded-xl h-12" />
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input id="companyName" placeholder="TechNova Solutions" className="rounded-xl h-12" />
                </div>
              )}

              <Button className="w-full bg-primary hover:bg-primary/90 rounded-xl h-14 text-lg font-bold">
                Complete Registration
              </Button>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 border-t bg-slate-50/50 p-6">
              <div className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="font-bold text-primary hover:underline">
                  Sign in
                </Link>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground/60">
                <ShieldCheck className="h-4 w-4" /> Data protected by Gradlink Security
              </div>
            </CardFooter>
          </Card>
        )}

        <div className="text-center text-sm text-slate-400">
          By registering, you agree to our <Link href="#" className="underline">Terms of Service</Link> and <Link href="#" className="underline">Privacy Policy</Link>.
        </div>
      </div>
    </div>
  );
}
