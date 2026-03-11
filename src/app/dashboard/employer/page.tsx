
"use client";

import { useState } from "react";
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
import { Textarea } from "@/components/ui/textarea";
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
  ChevronRight,
  Filter
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { employerCandidateRecommendation, type EmployerCandidateRecommendationOutput } from "@/ai/flows/employer-candidate-recommendation";

// Mock Data
const MOCK_JOB_POSTINGS = [
  { id: "job-1", title: "Frontend Developer (Entry Level)", applicants: 12, status: "Active", date: "2024-03-01", description: "Develop modern web applications using React and Tailwind." },
  { id: "job-2", title: "Data Analyst Associate", applicants: 8, status: "Active", date: "2024-02-28", description: "Transform raw data into actionable insights for our product team." },
];

const MOCK_CANDIDATES = [
  { 
    id: "cand-1", 
    name: "Alex Johnson", 
    role: "Computer Science Graduate", 
    skills: ["React", "TypeScript", "Node.js"], 
    match: 95, 
    status: "Reviewing",
    education: ["B.Sc. Computer Science, Tech University"],
    experience: ["Frontend Intern, InnovateSoft, 6 months"],
    summary: "Dedicated CS graduate with a focus on modern web technologies."
  },
  { 
    id: "cand-2", 
    name: "Sarah Chen", 
    role: "Data Engineering Graduate", 
    skills: ["Python", "SQL", "Spark"], 
    match: 88, 
    status: "Shortlisted",
    education: ["B.Eng Data Science, Global Uni"],
    experience: ["Research Assistant, Global Uni, 1 year"],
    summary: "Analytical mind with strong foundation in statistical modeling."
  },
];

export default function EmployerDashboard() {
  const [postings, setPostings] = useState(MOCK_JOB_POSTINGS);
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES);
  const [aiRecommendations, setAiRecommendations] = useState<EmployerCandidateRecommendationOutput | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const handleGetAiTalent = async (jobIdx: number) => {
    setLoadingAi(true);
    try {
      const job = postings[jobIdx];
      const result = await employerCandidateRecommendation({
        jobPosting: {
          title: job.title,
          description: job.description,
          requiredSkills: ["React", "TypeScript", "JavaScript"],
          minExperienceYears: 0
        },
        candidateProfiles: candidates.map(c => ({
          id: c.id,
          name: c.name,
          skills: c.skills,
          education: c.education,
          experience: c.experience,
          summary: c.summary
        }))
      });
      setAiRecommendations(result);
    } catch (error) {
      console.error("Talent recommendation failed", error);
    } finally {
      setLoadingAi(false);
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
            <h1 className="text-3xl font-headline font-bold text-primary">TechCorp Portal</h1>
            <p className="text-muted-foreground">Organization Dashboard • Enterprise Plan</p>
          </div>
        </div>
        <Button className="bg-accent hover:bg-accent/90 rounded-xl px-6 py-6 font-bold shadow-lg">
          <Plus className="mr-2 h-5 w-5" /> Post New Job
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">Active Roles</p>
            <h3 className="text-3xl font-bold text-primary">04</h3>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">Total Applicants</p>
            <h3 className="text-3xl font-bold text-primary">82</h3>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">Shortlisted</p>
            <h3 className="text-3xl font-bold text-green-600">14</h3>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-1">Time to Hire</p>
            <h3 className="text-3xl font-bold text-accent">18d</h3>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="jobs" className="space-y-6">
        <TabsList className="bg-white p-1 border rounded-xl w-full md:w-auto grid grid-cols-2 md:flex">
          <TabsTrigger value="jobs" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Briefcase className="mr-2 h-4 w-4" /> My Postings
          </TabsTrigger>
          <TabsTrigger value="candidates" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Users className="mr-2 h-4 w-4" /> Review Talent
          </TabsTrigger>
          <TabsTrigger value="ai-talent" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
            <Sparkles className="mr-2 h-4 w-4" /> AI Recommendations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="jobs">
          <div className="space-y-4">
            {postings.map((job, idx) => (
              <Card key={job.id} className="border-none shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-all">
                <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-primary">{job.title}</h3>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none rounded-full">{job.status}</Badge>
                    </div>
                    <p className="text-muted-foreground text-sm flex items-center gap-4">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Posted {job.date}</span>
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {job.applicants} Applicants</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" className="rounded-xl border-slate-200">Manage Pipeline</Button>
                    <Button variant="ghost" size="icon" className="rounded-xl"><ExternalLink className="h-4 w-4" /></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="candidates">
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center justify-between mb-4 bg-white p-4 rounded-2xl border">
              <div className="flex items-center gap-4 flex-1">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search candidates by name, skill, or education..." className="border-none bg-transparent focus-visible:ring-0 px-0" />
              </div>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <Filter className="h-4 w-4 mr-2" /> Filter
              </Button>
            </div>
            {candidates.map(candidate => (
              <Card key={candidate.id} className="border-none shadow-sm rounded-2xl overflow-hidden bg-white">
                <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 overflow-hidden relative">
                       <Image 
                        src={`https://picsum.photos/seed/${candidate.id}/100/100`} 
                        alt={candidate.name} 
                        fill 
                        className="object-cover" 
                        data-ai-hint="candidate profile portrait"
                       />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-primary">{candidate.name}</h3>
                      <p className="text-sm text-muted-foreground">{candidate.role}</p>
                    </div>
                  </div>
                  <div className="flex-1 max-w-sm">
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="rounded-lg text-xs font-normal">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs font-bold text-accent uppercase tracking-wider mb-1">Status</p>
                      <Badge className="bg-accent/10 text-accent hover:bg-accent/20 border-none rounded-full">{candidate.status}</Badge>
                    </div>
                    <Button variant="outline" className="rounded-xl">View Profile</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="ai-talent">
           <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-indigo-900 p-8 md:p-12 text-white text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 mb-6 text-accent">
                <Sparkles className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold mb-4">AI Talent Sourcing</h2>
              <p className="text-blue-100 max-w-xl mx-auto mb-8 text-lg">
                Let our AI matching engine find the most suitable graduates from our massive database of verified profiles.
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-4">
                 <Button 
                    onClick={() => handleGetAiTalent(0)} 
                    disabled={loadingAi}
                    className="bg-accent hover:bg-accent/90 text-white font-bold rounded-2xl px-10 py-7 text-lg shadow-xl"
                  >
                    {loadingAi ? "Analyzing Candidates..." : "Source Talent for 'Frontend Developer'"}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => handleGetAiTalent(1)} 
                    disabled={loadingAi}
                    className="border-white/30 text-white hover:bg-white/10 font-bold rounded-2xl px-10 py-7 text-lg"
                  >
                    Source for 'Data Analyst'
                  </Button>
              </div>
            </div>

            <CardContent className="p-8">
              {loadingAi ? (
                <div className="flex flex-col items-center justify-center py-12">
                   <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mb-4"></div>
                   <p className="text-muted-foreground animate-pulse">Running semantic analysis on thousands of graduate profiles...</p>
                </div>
              ) : aiRecommendations ? (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" /> Best Matches Found
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {aiRecommendations.map((rec, idx) => {
                      const candidate = candidates.find(c => c.id === rec.candidateId);
                      return (
                        <div key={idx} className="p-6 rounded-2xl border-2 border-accent/5 bg-accent/5 hover:border-accent/30 transition-all shadow-sm relative group">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-accent text-white flex items-center justify-center font-bold">
                                {candidate?.name.charAt(0)}
                              </div>
                              <div>
                                <h4 className="font-bold text-primary">{candidate?.name}</h4>
                                <div className="flex items-center gap-2">
                                   <Badge className="bg-accent text-white rounded-full text-[10px] px-2 h-5">{rec.relevanceScore}% Match</Badge>
                                </div>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm" className="text-accent hover:bg-accent/10">Profile</Button>
                          </div>
                          <div className="mb-4">
                            <p className="text-sm font-bold text-muted-foreground uppercase mb-1">AI Reasoning</p>
                            <p className="text-sm text-slate-700 leading-relaxed italic border-l-2 border-accent/20 pl-4">
                              "{rec.reasoning}"
                            </p>
                          </div>
                          <Button className="w-full bg-primary text-white rounded-xl">Send Interview Invite</Button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p className="text-lg">Select a job posting above to see AI-recommended candidates who perfectly fit your requirements.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
