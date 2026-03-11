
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
  Briefcase, 
  Search, 
  User, 
  GraduationCap, 
  Award, 
  MapPin, 
  FileText,
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { recommendJobs, type JobRecommendationOutput } from "@/ai/flows/graduate-job-recommendation";

// Mock initial data
const INITIAL_PROFILE = {
  name: "Alex Johnson",
  skills: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Firebase"],
  education: [
    { degree: "B.S. in Computer Science", institution: "Tech University", graduationYear: 2024 }
  ],
  experience: [
    { 
      title: "Frontend Intern", 
      company: "InnovateSoft", 
      duration: "6 months", 
      description: "Developed UI components using React and helped modernize the legacy codebase." 
    }
  ]
};

const MOCK_JOBS = [
  { id: 1, title: "Junior Web Developer", company: "BrightFuture Inc.", location: "Remote", type: "Full-time", description: "Looking for a passionate React developer to join our growing team." },
  { id: 2, title: "Cloud Systems Associate", company: "DataSync Solutions", location: "Austin, TX", type: "Full-time", description: "Help us manage our AWS infrastructure and automate deployment pipelines." },
  { id: 3, title: "Product Design Intern", company: "Creative Minds", location: "New York, NY", type: "Internship", description: "Apply your design skills to build user-centered products in the fintech space." },
];

export default function GraduateDashboard() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [recommendations, setRecommendations] = useState<JobRecommendationOutput | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleGetAiRecommendations = async () => {
    setLoadingAi(true);
    try {
      const result = await recommendJobs(profile);
      setRecommendations(result);
    } catch (error) {
      console.error("AI Recommendation failed", error);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Welcome Back, {profile.name}</h1>
          <p className="text-muted-foreground">Manage your career and discover your next big move.</p>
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

      <Tabs defaultValue="search" className="space-y-6">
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

        {/* Job Search Tab */}
        <TabsContent value="search">
          <div className="flex flex-col md:flex-row gap-6">
            <Card className="w-full md:w-72 h-fit border-none shadow-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-lg">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Job Type</Label>
                  <div className="space-y-2">
                    {['Full-time', 'Part-time', 'Internship', 'Contract'].map(type => (
                      <div key={type} className="flex items-center space-x-2">
                        <input type="checkbox" id={type} className="rounded text-primary focus:ring-primary" />
                        <label htmlFor={type} className="text-sm">{type}</label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Industry</Label>
                  <Input placeholder="e.g. Technology" className="rounded-xl" />
                </div>
                <Button className="w-full bg-secondary text-primary hover:bg-secondary/80 rounded-xl">Apply Filters</Button>
              </CardContent>
            </Card>

            <div className="flex-1 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by title, company, or keywords..." 
                  className="pl-10 h-12 text-lg rounded-2xl bg-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4">
                {MOCK_JOBS.filter(job => 
                  job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                  job.company.toLowerCase().includes(searchTerm.toLowerCase())
                ).map(job => (
                  <Card key={job.id} className="hover:border-accent/50 transition-colors border-none shadow-sm rounded-2xl overflow-hidden group">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                      <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center text-primary group-hover:bg-accent/10 transition-colors">
                        <Briefcase className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl group-hover:text-primary">{job.title}</CardTitle>
                        <CardDescription className="text-base flex items-center gap-2">
                          <span className="font-semibold">{job.company}</span>
                          <span className="text-slate-300">•</span>
                          <span className="flex items-center"><MapPin className="h-3 w-3 mr-1" /> {job.location}</span>
                        </CardDescription>
                      </div>
                      <Badge variant="secondary" className="rounded-full px-3 py-1">{job.type}</Badge>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground line-clamp-2">{job.description}</p>
                    </CardContent>
                    <CardFooter className="pt-0 flex justify-between">
                      <span className="text-xs text-muted-foreground">Posted 2 days ago</span>
                      <Button variant="outline" className="rounded-xl hover:bg-primary hover:text-white group">
                        Apply Now <ArrowUpRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-1 border-none shadow-sm rounded-2xl h-fit">
              <CardHeader className="text-center">
                <div className="mx-auto w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4 border-4 border-white shadow-md overflow-hidden relative">
                   <Image 
                    src="https://picsum.photos/seed/alex/200/200" 
                    alt="Profile" 
                    fill 
                    className="object-cover" 
                    data-ai-hint="student profile"
                   />
                </div>
                <CardTitle>{profile.name}</CardTitle>
                <CardDescription>2024 Computer Science Graduate</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" /> San Francisco, CA
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <GraduationCap className="h-4 w-4" /> Tech University
                </div>
                <div className="pt-4 border-t space-y-2">
                  <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map(skill => (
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
                  {profile.education.map((edu, idx) => (
                    <div key={idx} className="p-4 rounded-xl border bg-slate-50/50">
                      <p className="font-bold">{edu.degree}</p>
                      <p className="text-sm text-muted-foreground">{edu.institution} • {edu.graduationYear}</p>
                    </div>
                  ))}
                </section>

                <section className="space-y-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-accent" /> Experience
                  </h3>
                  {profile.experience.map((exp, idx) => (
                    <div key={idx} className="p-4 rounded-xl border bg-slate-50/50">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-bold">{exp.title}</p>
                        <Badge variant="secondary" className="text-xs">{exp.duration}</Badge>
                      </div>
                      <p className="text-sm font-medium mb-2">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">{exp.description}</p>
                    </div>
                  ))}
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
                Our AI analyzes your skills, education, and internship experience to find roles where you'll truly shine.
              </p>
              <Button 
                onClick={handleGetAiRecommendations} 
                disabled={loadingAi}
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

const Building2 = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <path d="M10 6h4" />
    <path d="M10 10h4" />
    <path d="M10 14h4" />
    <path d="M10 18h4" />
  </svg>
);
