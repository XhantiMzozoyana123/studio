
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Briefcase, User, Building2, LayoutDashboard, LogOut } from "lucide-react";

export function Navigation() {
  const pathname = usePathname();

  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isLandingPage = pathname === "/";

  if (isAuthPage) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-headline font-bold text-2xl text-primary">
            <Briefcase className="h-6 w-6 text-accent" />
            <span>GradLink</span>
          </Link>
          
          {!isLandingPage && (
            <div className="hidden md:flex items-center gap-4 ml-4">
              <Link
                href="/jobs"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname.startsWith("/jobs") ? "text-primary" : "text-muted-foreground"
                )}
              >
                Find Jobs
              </Link>
              <Link
                href="/dashboard/graduate"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname.startsWith("/dashboard/graduate") ? "text-primary" : "text-muted-foreground"
                )}
              >
                Graduate Portal
              </Link>
              <Link
                href="/dashboard/employer"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname.startsWith("/dashboard/employer") ? "text-primary" : "text-muted-foreground"
                )}
              >
                Employer Portal
              </Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          {isLandingPage ? (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href="/register">Join Now</Link>
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="icon" title="Notifications">
                <div className="relative">
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                  </span>
                  <LayoutDashboard className="h-5 w-5" />
                </div>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
