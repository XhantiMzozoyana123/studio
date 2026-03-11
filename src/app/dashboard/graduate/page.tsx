"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Briefcase, 
  Search, 
  User, 
  GraduationCap, 
  MapPin, 
  FileText,
  Sparkles,
  ArrowUpRight,
  Building2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { recommendJobs, type JobRecommendationOutput } from "@/ai/flows/graduate-job-recommendation";
import { useUser, useDoc, useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { doc, collection } from "firebase/firestore";

export default function GraduateDashboard() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const profileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "graduateProfiles", user.uid);
  }, [firestore, user]);

  const { data: profileDoc, isLoading: isProfileLoading } = useDoc(profileRef);

  const educationQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, "graduateProfiles", user.uid, "education");
  }, [firestore, user]);

  const { data: educationData } = useCollection(educationQuery);

  const experienceQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, "graduateProfiles", user.uid, "experience");
  }, [firestore, user]);

  const { data: experienceData } = useCollection(experienceQuery);

  const [recommendations, setRecommendations] = useState<JobRecommendationOutput | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleGetAiRecommendations = async () => {
    if (!profileDoc) return;
    setLoadingAi(true);
    try {
      const result = await recommendJobs({
        skills: profileDoc.skills || [],
        education: (educationData || []).map(e => ({
          degree: e.degree,
          institution: e.institutionName,
          graduationYear: new Date(e.startDate).getFullYear()
        })),
        experience: (experienceData || []).map(e => ({
          title: e.jobTitle,
          company: e.companyName,
          duration: e.startDate,
          description: e.description
        }))
      });
      setRecommendations(result);
    } catch (error) {
      console.error("AI Recommendation failed", error);
    } finally {
      setLoadingAi(false);
    }
  };

  if (isUserLoading || isProfileLoading) {
    return (
      <div className="container mx-auto px-4 py-12 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Please sign in to view your dashboard</h2>
        <Button asChild><a href="/login">Sign In</a></Button>
      </div>
    );
  }

  const profile = profileDoc || {
    firstName: "Welcome",
    lastName: "Candidate",
    headline: "Complete your profile to get started",
    skills: [],
    location: "Location not set"
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Welcome Back, {profile.firstName}</h1>
          <p className="text-muted-foreground">{profile.headline}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl">
            <FileText className="mr-2 h-4 w-4" /> View Resume
          </Button>
          <Button className="bg-accent hover:bg-accent/90 rounded-xl">
            Edit Profile
          </Button>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-white p-1 border rounded-xl w-full md:w-auto grid grid-cols-2 md:flex">
          <TabsTrigger value="search" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Search className="mr-2 h-4 w-4" /> Find Jobs
          </TabsTrigger>
          <TabsTrigger value="profile" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <User className="mr-2 h-4 w-4" /> My Profile
          </TabsTrigger>
          <TabsTrigger value="ai-match" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Sparkles className="mr-2 h-4 w-4" /> AI Matches
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-1 border-none shadow-sm rounded-2xl h-fit">
              <CardHeader className="text-center">
                <div className="mx-auto w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4 border-4 border-white shadow-md overflow-hidden relative">
                   <Image 
                    src={`https://picsum.photos/seed/${user.uid}/200/200`} 
                    alt="Profile" 
                    fill 
                    className="object-cover" 
                    data-ai-hint="student profile"
                   />
                </div>
                <CardTitle>{profile.firstName} {profile.lastName}</CardTitle>
                <CardDescription>{profile.headline}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" /> {profile.location}
                </div>
                <div className="pt-4 border-t space-y-2">
                  <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills?.map(skill => (
                      <Badge key={skill} variant="outline" className="rounded-lg">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2 border-none shadow-sm rounded-2xl">
              <CardHeader>
                <CardTitle>Professional Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <section className="space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-accent" /> Education
                  </h3>
                  {educationData?.length ? educationData.map((edu) => (
                    <div key={edu.id} className="p-4 rounded-xl border bg-slate-50/50">
                      <p className="font-bold">{edu.degree} in {edu.fieldOfStudy}</p>
                      <p className="text-sm text-muted-foreground">{edu.institutionName} • {edu.startDate}</p>
                    </div>
                  )) : (
                    <p className="text-sm text-muted-foreground">No education history added.</p>
                  )}
                </section>

                <section className="space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-accent" /> Experience
                  </h3>
                  {experienceData?.length ? experienceData.map((exp) => (
                    <div key={exp.id} className="p-4 rounded-xl border bg-slate-50/50">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-bold">{exp.jobTitle}</p>
                        <Badge variant="secondary" className="text-xs">{exp.employmentType}</Badge>
                      </div>
                      <p className="text-sm font-medium mb-2">{exp.companyName}</p>
                      <p className="text-sm text-muted-foreground">{exp.description}</p>
                    </div>
                  )) : (
                    <p className="text-sm text-muted-foreground">No work experience added.</p>
                  )}
                </section>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* AI Recommendations Tab */}
        <TabsContent value="ai-match">
          <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
            <div className="bg-primary p-8 md:p-12 text-white text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 mb-6 text-accent">
                <Sparkles className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Discover Your Career Matches</h2>
              <p className="text-blue-100 max-w-xl mx-auto mb-8 text-lg">
                Our AI analyzes your verified skills and experiences to find roles where you'll truly shine.
              </p>
              <Button 
                onClick={handleGetAiRecommendations} 
                disabled={loadingAi || !profileDoc}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-bold rounded-2xl px-10 py-7 text-lg shadow-xl"
              >
                {loadingAi ? "Analyzing Profile..." : "Analyze Profile & Get Matches"}
              </Button>
            </div>

            <CardContent className="p-8">
              {loadingAi ? (
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-32 w-full bg-slate-100 animate-pulse rounded-2xl" />
                  ))}
                </div>
              ) : recommendations ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recommendations.recommendations.map((rec, idx) => (
                    <div key={idx} className="p-6 rounded-2xl border-2 border-slate-50 hover:border-accent/30 transition-all bg-white shadow-sm relative group">
                      <div className="absolute top-4 right-4 flex flex-col items-center">
                        <div className="text-xs font-bold text-accent uppercase tracking-wider mb-1">Match Score</div>
                        <div className="text-2xl font-black text-primary">{rec.matchScore}%</div>
                      </div>
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">{rec.title}</h3>
                        <p className="font-medium text-slate-600 flex items-center gap-1">
                          <Building2 className="h-4 w-4" /> {rec.company}
                        </p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {rec.location}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                        {rec.description}
                      </p>
                      <Button className="w-full bg-primary text-white rounded-xl">View Details</Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p className="text-lg">Click the button above to generate personalized AI recommendations based on your profile.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
