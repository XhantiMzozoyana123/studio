
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2, 
  Target, 
  Users, 
  Rocket, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Star,
  Briefcase
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 opacity-10">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent-foreground mb-6">
              <Star className="h-4 w-4 fill-accent" />
              <span className="text-sm font-medium">Trusted by over 1,000+ companies</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6 leading-tight">
              Launch Your Career With <span className="text-accent">Precision</span>.
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl leading-relaxed">
              GradLink connects high-potential graduates with employers using AI-driven matching. Your dream job is closer than you think.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-semibold text-lg py-7 px-8 rounded-xl" asChild>
                <Link href="/dashboard/graduate">I'm a Graduate</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold text-lg py-7 px-8 rounded-xl" asChild>
                <Link href="/dashboard/employer">I'm an Employer</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-4">Why Choose GradLink?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We provide the tools and technology to bridge the gap between academic excellence and professional success.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">AI-Powered Matching</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our advanced algorithms analyze your skills and profile to recommend the perfect job opportunities automatically.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-primary mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">Direct Connections</h3>
              <p className="text-muted-foreground leading-relaxed">
                Communicate directly with hiring managers and skip the traditional application black hole.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center text-green-700 mb-6">
                <Rocket className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">Fast-Track Hiring</h3>
              <p className="text-muted-foreground leading-relaxed">
                Verified profiles and structured data mean employers can review and hire 3x faster than traditional platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-secondary/50 rounded-3xl p-8 md:p-16 border border-border flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">Ready to find your next great opportunity?</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <p className="text-muted-foreground">Free profile creation and resume hosting for all graduates.</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <p className="text-muted-foreground">Access to exclusive entry-level roles from top global companies.</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <p className="text-muted-foreground">Personalized career recommendations based on your unique skills.</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-8 py-6 text-lg rounded-xl shadow-lg" asChild>
                <Link href="/dashboard/graduate">
                  Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <p className="text-center text-sm text-muted-foreground">No credit card required.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-60">
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-400">
              <ShieldCheck className="h-6 w-6" /> TECHCORP
            </div>
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-400">
              <Zap className="h-6 w-6" /> SPEEDFLOW
            </div>
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-400">
              <Users className="h-6 w-6" /> GLOBALNET
            </div>
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-400">
              <Briefcase className="h-6 w-6" /> FINTRACK
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
