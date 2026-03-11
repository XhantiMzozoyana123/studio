
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, ArrowRight, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth, useUser, initiateEmailSignIn } from "@/firebase";

export default function LoginPage() {
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [loginRequested, setLoginRequested] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleLogin = () => {
    if (!formData.email || !formData.password) return;
    setIsLoading(true);
    setLoginRequested(true);
    try {
      initiateEmailSignIn(auth, formData.email, formData.password);
    } catch (error) {
      console.error("Login failed:", error);
      setIsLoading(false);
      setLoginRequested(false);
    }
  };

  useEffect(() => {
    if (user && loginRequested) {
      // In a real app, we'd check if they are a graduate or employer
      // For now, let's redirect to graduate dashboard as default or search for their profile
      router.push("/dashboard/graduate");
    }
  }, [user, loginRequested, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 font-headline font-bold text-3xl text-primary mb-6">
            <div className="relative h-10 w-10 bg-accent rounded-xl flex items-center justify-center">
              <span className="text-white text-xl font-bold">I</span>
            </div>
            <span>Indima Gradlink</span>
          </Link>
          <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
          <p className="text-slate-500 mt-2">Enter your credentials to access your portal</p>
        </div>

        <Card className="border-none shadow-xl rounded-3xl overflow-hidden bg-white">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-xl">Sign in</CardTitle>
            <CardDescription>Choose your account type to proceed</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <Button variant="outline" className="h-20 rounded-2xl flex flex-col gap-1 border-2 border-slate-100 hover:border-primary/20 hover:bg-primary/5">
                <span className="font-bold">Graduate</span>
                <span className="text-[10px] text-muted-foreground">Find work</span>
              </Button>
              <Button variant="outline" className="h-20 rounded-2xl flex flex-col gap-1 border-2 border-slate-100 hover:border-primary/20 hover:bg-primary/5">
                <span className="font-bold">Employer</span>
                <span className="text-[10px] text-muted-foreground">Hire talent</span>
              </Button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="alex@example.com" className="rounded-xl h-12" required />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-sm font-medium text-accent hover:underline">Forgot password?</Link>
                </div>
                <Input id="password" type="password" value={formData.password} onChange={handleInputChange} className="rounded-xl h-12" required />
              </div>
            </div>
            <Button 
              onClick={handleLogin} 
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 rounded-xl h-12 text-lg font-bold mt-2"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>Sign In <ArrowRight className="ml-2 h-5 w-5" /></>
              )}
            </Button>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 border-t bg-slate-50/50 p-6">
            <div className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/register" className="font-bold text-primary hover:underline">
                Create one now
              </Link>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground/60">
              <ShieldCheck className="h-4 w-4" /> Verified secure connection
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
