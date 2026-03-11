"use client";

import { useState, useMemo } from "react";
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
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Plus, 
  Users, 
  Briefcase, 
  Building2, 
  Search, 
  CheckCircle2, 
  Clock,
  Sparkles,
  ExternalLink,
  Filter,
  Loader2,
  BrainCircuit,
  TrendingUp
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { employerCandidateRecommendation, type EmployerCandidateRecommendationOutput } from "@/ai/flows/employer-candidate-recommendation";
import { useUser, useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";

export default function EmployerDashboard() {
  const { user } = useUser();
  const firestore = useFirestore();

  // Fetch real job postings for this employer
  const jobPostingsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, "jobPostings"),
      where("employerUserId", "==", user.uid),
      orderBy("postedAt", "desc")
    );
  }, [firestore, user]);

  const { data: jobPostings, isLoading: isLoadingJobs } = useCollection(jobPostingsQuery);

  // Fetch all graduates for shortlisting
  const graduatesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "graduateProfiles");
  }, [firestore]);

  const { data: allGraduates, isLoading: isLoadingGrads } = useCollection(graduatesQuery);

  // AI Shortlisting State
  const [aiRecommendations, setAiRecommendations] = useState<EmployerCandidateRecommendationOutput | null>(null);
  const [shortlistingStatus, setShortlistingStatus] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  const handleAutoShortlist = async (job: any) => {
    if (!allGraduates || allGraduates.length === 0) return;
    
    setIsProcessing(true);
    setSelectedJobId(job.id);
    setAiRecommendations(null);
    
    try {
      // Step 1: Initialize
      setShortlistingStatus("Initializing neural matching engine...");
      setProgress(10);
      await new Promise(r => setTimeout(r, 800));

      // Step 2: Fetching/Preparing Data
      setShortlistingStatus(`Preparing analysis for ${allGraduates.length} potential candidates...`);
      setProgress(30);
      await new Promise(r => setTimeout(r, 1200));

      // Step 3: Semantic Analysis
      setShortlistingStatus("Running semantic skill-gap analysis...");
      setProgress(50);
      
      const result = await employerCandidateRecommendation({
        jobPosting: {
          title: job.title,
          description: job.description,
          requiredSkills: job.requirements.split(',').map((s: string) => s.trim()),
          minExperienceYears: 0
        },
        candidateProfiles: allGraduates.map(g => ({
          id: g.id,
          name: `${g.firstName} ${g.lastName}`,
          skills: g.skills || [],
          education: [g.headline || ""], // Simplified for AI input
          experience: [g.summary || ""],
          summary: g.summary
        }))
      });

      // Step 4: Finalizing
      setProgress(80);
      setShortlistingStatus("Ranking candidates by relevance score...");
      await new Promise(r => setTimeout(r, 1000));

      setAiRecommendations(result);
      setProgress(100);
      setShortlistingStatus("Shortlisting complete!");
    } catch (error) {
      console.error("AI Shortlisting failed", error);
      setShortlistingStatus("Shortlisting encountered an error.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg">
            <Building2 className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Indima Partner Portal</h1>
            <p className="text-muted-foreground">Organization Dashboard • Enterprise Plan</p>
          </div>
        </div>
        <Button className="bg-accent hover:bg-accent/90 rounded-xl px-6 py-6 font-bold shadow-lg">
          <Plus className="mr-2 h-5 w-5" /> Post New Job
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <div className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">Active Roles</p>
            <h3 className="text-3xl font-bold text-primary">{jobPostings?.length || 0}</h3>
          </div>
        </Card>
        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <div className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">Talent Pool</p>
            <h3 className="text-3xl font-bold text-primary">{allGraduates?.length || 0}</h3>
          </div>
        </Card>
        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <div className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">AI Matches Found</p>
            <h3 className="text-3xl font-bold text-green-600">{aiRecommendations?.length || 0}</h3>
          </div>
        </Card>
        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <div className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">Hiring Speed</p>
            <div className="flex items-center gap-2">
              <h3 className="text-3xl font-bold text-accent">14d</h3>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="jobs" className="space-y-6">
        <TabsList className="bg-white p-1 border rounded-xl w-full md:w-auto grid grid-cols-2 md:flex">
          <TabsTrigger value="jobs" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Briefcase className="mr-2 h-4 w-4" /> My Postings
          </TabsTrigger>
          <TabsTrigger value="ai-match" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Sparkles className="mr-2 h-4 w-4" /> AI Shortlist
          </TabsTrigger>
          <TabsTrigger value="candidates" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Users className="mr-2 h-4 w-4" /> Talent Pool
          </TabsTrigger>
        </TabsList>

        <TabsContent value="jobs">
          <div className="space-y-4">
            {isLoadingJobs ? (
              <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : jobPostings?.length ? (
              jobPostings.map((job) => (
                <Card key={job.id} className="border-none shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-all">
                  <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-primary">{job.title}</h3>
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none rounded-full">{job.status}</Badge>
                      </div>
                      <div className="text-muted-foreground text-sm flex flex-wrap gap-4">
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Posted {new Date(job.postedAt).toLocaleDateString()}</span>
                        <span className="flex items-center gap-1"><Building2 className="h-3 w-3" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {job.employmentType}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button 
                        variant="secondary" 
                        className="rounded-xl bg-accent/10 text-accent hover:bg-accent/20 border-none"
                        onClick={() => handleAutoShortlist(job)}
                      >
                        <Sparkles className="mr-2 h-4 w-4" /> AI Shortlist
                      </Button>
                      <Button variant="ghost" size="icon" className="rounded-xl"><ExternalLink className="h-4 w-4" /></Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed">
                <Briefcase className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-20" />
                <h3 className="text-xl font-bold text-slate-400">No job postings yet</h3>
                <Button className="mt-4" onClick={() => {}}>Create First Posting</Button>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="ai-match">
           <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-br from-primary via-primary/90 to-indigo-900 p-8 md:p-12 text-white">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 mb-6 text-accent">
                    <BrainCircuit className="h-6 w-6" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">Intelligent Candidate Shortlisting</h2>
                  <p className="text-blue-100 max-w-xl mb-8 text-lg">
                    Our AI evaluates every graduate in the pool against your job requirements, ranking them by technical compatibility and cultural fit.
                  </p>
                  
                  {isProcessing ? (
                    <div className="space-y-4 max-w-md mx-auto md:mx-0">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium animate-pulse">{shortlistingStatus}</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2 bg-white/20" indicatorClassName="bg-accent" />
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button 
                        disabled={!jobPostings?.length || isLoadingGrads}
                        onClick={() => jobPostings?.[0] && handleAutoShortlist(jobPostings[0])}
                        className="bg-accent hover:bg-accent/90 text-white font-bold rounded-2xl px-8 py-6 shadow-xl"
                      >
                        <Sparkles className="mr-2 h-5 w-5" /> Start Auto-Shortlisting
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="hidden lg:block w-1/3">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <h4 className="font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">Analysis Engine Status</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span>Database Connectivity</span>
                        <span className="text-green-400">Stable</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span>Gemini 2.5 Analysis</span>
                        <span className="text-green-400">Active</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span>Total Processable Profiles</span>
                        <span>{allGraduates?.length || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8">
              {isProcessing ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                   <div className="relative h-24 w-24 mb-6">
                      <div className="absolute inset-0 rounded-full border-4 border-accent/20"></div>
                      <div className="absolute inset-0 rounded-full border-4 border-accent border-t-transparent animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="h-10 w-10 text-accent animate-pulse" />
                      </div>
                   </div>
                   <h3 className="text-xl font-bold text-primary mb-2">Analyzing Talent Ecosystem</h3>
                   <p className="text-muted-foreground max-w-sm mx-auto">
                     Scanning verified skills, educational milestones, and professional summaries for optimal alignment.
                   </p>
                </div>
              ) : aiRecommendations ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-500" /> Shortlisted Candidates Found
                    </h3>
                    <Badge variant="outline" className="rounded-full px-4">{aiRecommendations.length} Recommendations</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {aiRecommendations.map((rec, idx) => {
                      const candidate = allGraduates?.find(g => g.id === rec.candidateId);
                      return (
                        <div key={idx} className="p-6 rounded-2xl border-2 border-slate-100 hover:border-accent/30 transition-all bg-white shadow-sm relative group">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                              <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-primary font-bold overflow-hidden relative">
                                {candidate ? (
                                   <Image 
                                    src={`https://picsum.photos/seed/${candidate.id}/100/100`} 
                                    alt={candidate.firstName} 
                                    fill 
                                    className="object-cover"
                                   />
                                ) : (
                                  <Users className="h-6 w-6" />
                                )}
                              </div>
                              <div>
                                <h4 className="font-bold text-primary">{candidate ? `${candidate.firstName} ${candidate.lastName}` : "Unknown Candidate"}</h4>
                                <div className="flex items-center gap-2 mt-1">
                                   <Badge className="bg-accent text-white rounded-full text-[10px] px-2 h-5">{rec.relevanceScore}% Match</Badge>
                                </div>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm" className="text-accent hover:bg-accent/10">View Profile</Button>
                          </div>
                          <div className="mb-4 bg-slate-50 p-4 rounded-xl">
                            <p className="text-[10px] font-black text-muted-foreground uppercase mb-2 flex items-center gap-1">
                              <BrainCircuit className="h-3 w-3" /> Matching Reasoning
                            </p>
                            <p className="text-sm text-slate-700 leading-relaxed italic italic border-l-2 border-accent/40 pl-3">
                              "{rec.reasoning}"
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button className="flex-1 bg-primary text-white rounded-xl">Interview Request</Button>
                            <Button variant="outline" className="rounded-xl">Save</Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 text-muted-foreground bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                  <div className="mx-auto h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 opacity-40">
                    <Sparkles className="h-10 w-10" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-400 mb-2">Ready to find talent?</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">
                    Select a job posting in the 'My Postings' tab or click the button above to begin the automated shortlisting process.
                  </p>
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="candidates">
          <div className="grid grid-cols-1 gap-4">
            <div className="flex flex-col md:flex-row items-center justify-between mb-4 bg-white p-4 rounded-2xl border gap-4">
              <div className="flex items-center gap-4 flex-1 w-full">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search global talent pool..." className="border-none bg-transparent focus-visible:ring-0 px-0" />
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <Button variant="outline" className="rounded-xl flex-1 md:flex-none">
                  <Filter className="h-4 w-4 mr-2" /> Filter
                </Button>
                <Button variant="outline" className="rounded-xl flex-1 md:flex-none">
                  Export Pool
                </Button>
              </div>
            </div>
            
            {isLoadingGrads ? (
               <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : allGraduates?.length ? (
              allGraduates.map(candidate => (
                <Card key={candidate.id} className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
                  <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden relative">
                         <Image 
                          src={`https://picsum.photos/seed/${candidate.id}/100/100`} 
                          alt={candidate.firstName} 
                          fill 
                          className="object-cover" 
                          data-ai-hint="candidate profile portrait"
                         />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-primary">{candidate.firstName} {candidate.lastName}</h3>
                        <p className="text-sm text-muted-foreground">{candidate.headline}</p>
                      </div>
                    </div>
                    <div className="flex-1 max-w-sm">
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills?.slice(0, 4).map((skill: string) => (
                          <Badge key={skill} variant="secondary" className="rounded-lg text-[10px] font-normal px-2">{skill}</Badge>
                        ))}
                        {candidate.skills?.length > 4 && <Badge variant="outline" className="rounded-lg text-[10px]">+{candidate.skills.length - 4} more</Badge>}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Location</p>
                        <p className="text-sm font-medium">{candidate.location || "Remote"}</p>
                      </div>
                      <Button variant="outline" className="rounded-xl">View Full Profile</Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">No graduates found in the pool.</div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
