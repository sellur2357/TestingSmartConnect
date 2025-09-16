import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { mockCompanies, mockProjects, mockStudents } from "@/lib/mock-data";
import { Briefcase, Calendar, FileText, Target, User, Wrench } from "lucide-react";
import Image from 'next/image';

// Assume a logged-in student, let's use the first one from mock data
const studentData = mockStudents[0];
const assignedProject = mockProjects.find(p => p.studentId === studentData.id);
const company = assignedProject ? mockCompanies.find(c => c.id === assignedProject.companyId) : null;


export default function StudentDashboardPage() {
  return (
    <div className="grid gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Student Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {studentData.name}!</p>
        </div>
        <Button>View Public Profile</Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader className="flex flex-row items-center gap-4">
            <Image 
              src={`https://placehold.co/80x80.png`} 
              alt="Student Avatar" 
              width={80} 
              height={80} 
              className="rounded-full"
              data-ai-hint="student portrait"
            />
            <div>
              <CardTitle as="h3" className="font-headline">{studentData.name}</CardTitle>
              <CardDescription>{studentData.email}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span>Session: {studentData.session}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-muted-foreground" />
              <span>NDA Status: <Badge variant={studentData.ndaStatus === 'signed' ? 'default' : 'destructive'} className={`${studentData.ndaStatus === 'signed' ? 'bg-primary' : ''} capitalize`}>{studentData.ndaStatus}</Badge></span>
            </div>
             <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-muted-foreground" />
              <a href={studentData.resumeUrl} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">View Resume</a>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">Edit Profile</Button>
          </CardFooter>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle as="h3" className="font-headline flex items-center gap-2"><Wrench /> Skills</CardTitle>
            <CardDescription>Your listed skills for project matching.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {studentData.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline">Manage Skills</Button>
          </CardFooter>
        </Card>
      </div>

      {assignedProject && company ? (
        <Card>
          <CardHeader>
            <CardTitle as="h3" className="font-headline flex items-center gap-2"><Briefcase /> Assigned Project</CardTitle>
            <CardDescription>
              <span className="font-semibold text-foreground">{assignedProject.title}</span> with {company.name}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Project Status</span>
              <Badge className="capitalize bg-blue-500 text-white hover:bg-blue-600">{assignedProject.status.replace('_', ' ')}</Badge>
            </div>
            <Separator />
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2"><Target /> AI-Powered Skill Analysis</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Skill Match</span>
                    <span className="text-sm font-medium text-primary">{assignedProject.aiAnalysis.skillMatch}%</span>
                  </div>
                  <Progress value={assignedProject.aiAnalysis.skillMatch} />
                </div>
                <div>
                  <p className="text-sm font-medium mb-1">Gap Summary</p>
                  <p className="text-sm text-muted-foreground p-3 bg-muted rounded-md border">{assignedProject.aiAnalysis.gapSummary}</p>
                </div>
              </div>
            </div>
            <Separator />
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2"><Calendar /> Project Deadlines</h4>
              <ul className="space-y-2">
                {assignedProject.deadlines.map(deadline => (
                  <li key={deadline.name} className="flex justify-between items-center text-sm">
                    <span>{deadline.name}</span>
                    <span className="text-muted-foreground font-mono">{deadline.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
          <CardFooter>
            <Button>Go to Project Workspace</Button>
          </CardFooter>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle as="h3" className="font-headline">No Project Assigned</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">You have not been assigned to a project yet. Please check back later.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
