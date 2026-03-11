"use client";

import { useState } from "react";
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Filter, 
  ChevronRight,
  Building2,
  Clock,
  DollarSign
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const MOCK_JOBS = [
  {
    id: "1",
    title: "Junior Frontend Developer",
    company: "TechNova Solutions",
    location: "Remote / San Francisco",
    type: "Full-time",
    salary: "$70k - $90k",
    posted: "2h ago",
    description: "Looking for a React enthusiast to help build our next-generation dashboard.",
    skills: ["React", "TypeScript", "Tailwind"]
  },
  {
    id: "2",
    title: "Graduate Data Analyst",
    company: "DataStream Corp",
    location: "New York, NY",
    type: "Full-time",
    salary: "$65k - $85k",
    posted: "5h ago",
    description: "Join our data science team to analyze market trends and provide actionable insights.",
    skills: ["SQL", "Python", "Tableau"]
  },
  {
    id: "3",
    title: "UX/UI Design Intern",
    company: "Creative Flow",
    location: "Austin, TX",
    type: "Internship",
    salary: "$25/hr",
    posted: "1d ago",
    description: "Help us design beautiful and intuitive user experiences for our mobile apps.",
    skills: ["Figma", "UI Design", "Prototyping"]
  },
  {
    id: "4",
    title: "Associate Software Engineer",
    company: "Global Systems",
    location: "London, UK",
    type: "Full-time",
    salary: "£45k - £55k",
    posted: "3d ago",
    description: "A great entry-level role for a recent Computer Science graduate.",
    skills: ["Java", "Spring Boot", "AWS"]
  }
];

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJobs = MOCK_JOBS.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="bg-primary py-16 text-white mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Discover Your Potential</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
            Browse through hundreds of entry-level positions and internships curated specifically for recent graduates.
          </p>
          <div className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search by role, company, or skill..." 
              className="pl-12 h-14 rounded-2xl text-lg text-foreground bg-white shadow-xl focus-visible:ring-accent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-64 space-y-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold flex items-center gap-2">
                <Filter className="h-4 w-4 text-accent" /> Filters
              </h3>
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-primary">Clear all</Button>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Job Type</p>
                <div className="space-y-2">
                  {["Full-time", "Internship", "Contract", "Remote"].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary" />
                      <span className="text-sm text-slate-600 group-hover:text-primary transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Experience</p>
                <div className="space-y-2">
                  {["Entry Level", "Internship", "Associate"].map(exp => (
                    <label key={exp} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary" />
                      <span className="text-sm text-slate-600 group-hover:text-primary transition-colors">{exp}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Job List */}
        <main className="flex-1 space-y-4">
          <div className="flex justify-between items-center mb-6">
            <p className="text-muted-foreground">Showing <span className="font-bold text-foreground">{filteredJobs.length}</span> results</p>
            <div className="flex gap-2">
              <Badge variant="outline" className="rounded-lg bg-white px-3 py-1">Sort by: Newest</Badge>
            </div>
          </div>

          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <Card key={job.id} className="border-none shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-all group cursor-pointer border-l-4 border-l-transparent hover:border-l-accent bg-white">
                <CardHeader className="flex flex-row items-start gap-4 pb-2">
                  <div className="h-14 w-14 rounded-xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-accent/10 transition-colors shrink-0">
                    <Building2 className="h-8 w-8" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors truncate pr-2">{job.title}</CardTitle>
                        <CardDescription className="text-base font-medium text-slate-600 flex items-center gap-2 mt-1">
                          {job.company}
                        </CardDescription>
                      </div>
                      <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 border-none rounded-lg">{job.type}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-2">
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</div>
                    <div className="flex items-center gap-1"><DollarSign className="h-4 w-4" /> {job.salary}</div>
                    <div className="flex items-center gap-1"><Clock className="h-4 w-4" /> {job.posted}</div>
                  </div>
                  <p className="text-slate-600 line-clamp-2 leading-relaxed">
                    {job.description}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="rounded-md font-normal text-xs">{skill}</Badge>
                      ))}
                    </div>
                    <Button className="rounded-xl group-hover:bg-accent group-hover:text-white transition-colors">
                      View Details <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed">
              <Briefcase className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-20" />
              <h3 className="text-xl font-bold text-slate-400">No jobs found matching your criteria</h3>
              <p className="text-muted-foreground mt-2">Try adjusting your filters or search keywords.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
