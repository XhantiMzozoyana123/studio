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
              <span className="text-sm font-medium">Empowering local talent and global vision</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6 leading-tight">
              Recruitment Rooted in <span className="text-accent">Excellence</span>.
            </h1>
            <p className="text-xl md:text-2xl text-blue-50 mb-8 max-w-2xl leading-relaxed opacity-90">
              Indima Gradlink bridges the gap between high-potential graduates and visionary employers using intelligent matching.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg py-7 px-8 rounded-xl shadow-xl" asChild>
                <Link href="/dashboard/graduate">I'm a Candidate</Link>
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
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-4">The Gradlink Advantage</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We use advanced AI to ensure that every placement is a perfect cultural and professional fit.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-primary mb-6">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">Precision Matching</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our proprietary algorithms evaluate skills, education, and soft skills to find your ideal professional match.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-orange-100 flex items-center justify-center text-primary mb-6">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">Curated Talent</h3>
              <p className="text-muted-foreground leading-relaxed">
                We focus on quality over quantity, providing employers with a refined list of top-tier verified graduates.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <Rocket className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">Accelerated Hiring</h3>
              <p className="text-muted-foreground leading-relaxed">
                Streamlined workflows reduce time-to-hire by 40%, letting you focus on building your business or career.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-secondary/30 rounded-3xl p-8 md:p-16 border border-border flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">Join the Gradlink network today</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <p className="text-muted-foreground">Expert career guidance for all registered candidates.</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <p className="text-muted-foreground">Premium access to entry-level roles in tech, finance, and engineering.</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                  <p className="text-muted-foreground">AI-verified profiles that stand out to top recruiters.</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-8 py-6 text-lg rounded-xl shadow-lg" asChild>
                <Link href="/register">
                  Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <p className="text-center text-sm text-muted-foreground">Completely free for candidates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-40">
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-500">
              <ShieldCheck className="h-6 w-6" /> INDIMA
            </div>
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-500">
              <Zap className="h-6 w-6" /> GRADLINK
            </div>
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-500">
              <Users className="h-6 w-6" /> GLOBALNET
            </div>
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-500">
              <Briefcase className="h-6 w-6" /> FINTRACK
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
