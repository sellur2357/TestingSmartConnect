import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, Users, Briefcase, UserCheck, Shield, BrainCircuit } from "lucide-react";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const teamMembers = [
    { name: 'Aamir Khan', role: 'Backend Developer – API & Parsing' },
    { name: 'Yipeng Xiao', role: 'Database Engineer – PostgreSQL & Supabase' },
    { name: 'S. M. Rashidul Islam', role: 'Frontend Developer – Dashboard UI' },
    { name: 'Siva Sankar Krishna Jammigumpula', role: 'Frontend Developer – Charts & Layout' },
    { name: 'Arun Gharami', role: 'Data Analyst & Team Leader' },
];

const stakeholderGoals = [
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        role: "Students",
        goals: [
            "Submit registration, resume, and NDA",
            "View assigned projects and skills match score",
            "Participate in surveys (post-project)",
            "See AI analysis comparing their performance to company feedback",
            "Get feedback on how to improve for the future projects",
        ]
    },
    {
        icon: <Briefcase className="h-8 w-8 text-primary" />,
        role: "Companies",
        goals: [
            "Register their scope of work and expectations",
            "Submit final evaluations and satisfaction surveys",
            "Track student performance and project outcome",
            "Receive AI-generated insights on student alignment and improvement areas",
            "Access the company dashboard to manage submissions, surveys, and documents",
        ]
    },
    {
        icon: <Shield className="h-8 w-8 text-primary" />,
        role: "Administrators",
        goals: [
            "Monitor all student/company engagement",
            "Track survey completion and satisfaction trends",
            "Send automated notifications (e.g., survey links, NDA reminders)",
            "Run AI gap analyses on expected vs. actual outcomes",
            "Oversee NDA compliance, document uploads, and project status",
            "Export data for reporting and accreditation",
        ]
    },
    {
        icon: <UserCheck className="h-8 w-8 text-primary" />,
        role: "Mentors",
        goals: [
            "Review assigned student–company matches",
            "Access student dashboards to monitor progress",
            "Provide input into skill–project fit",
            "Track student submissions and learning outcomes",
            "Support students where AI flags mismatches or skill gaps",
        ]
    }
]

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen bg-muted/40">
             <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between bg-background border-b">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <Icons.logo className="h-8 w-8 text-primary" />
                    <span className="font-headline">SMARTConnect</span>
                </Link>
                <nav className="flex items-center gap-4">
                    <Button variant="ghost" asChild>
                        <Link href="/#features">Features</Link>
                    </Button>
                    <Button variant="ghost" asChild>
                        <Link href="/about">About</Link>
                    </Button>
                     <Button variant="ghost" asChild>
                        <Link href="/about/step1">Research</Link>
                    </Button>
                     <Button variant="ghost" asChild>
                        <Link href="/linkmedia">Social Feed</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/login">Login / Sign Up</Link>
                    </Button>
                </nav>
            </header>
            <main className="flex-1 p-4 sm:p-6 lg:p-8">
                <div className="container mx-auto">
                    <Card className="mb-8">
                        <CardHeader className="text-center">
                            <CardTitle as="h1" className="text-3xl md:text-4xl font-headline">AI-Powered SMART Capstone Analytics Dashboard</CardTitle>
                            <CardDescription className="text-lg max-w-3xl mx-auto">
                                A centralized, AI-driven platform to streamline data collection, automate analysis, match students with projects, and provide actionable feedback for all stakeholders.
                            </CardDescription>
                        </CardHeader>
                    </Card>

                     <Card className="mb-8">
                        <CardHeader>
                            <CardTitle as="h2" className="font-headline flex items-center gap-2"><Users /> The Team</CardTitle>
                            <CardDescription>The talented individuals bringing this project to life.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Role</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {teamMembers.map((member) => (
                                        <TableRow key={member.name}>
                                            <TableCell className="font-medium">{member.name}</TableCell>
                                            <TableCell>{member.role}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>

                    <Card className="mb-8 text-center">
                        <CardHeader>
                            <CardTitle as="h2" className="font-headline">A Word from the Team Leader</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center gap-6">
                            <div className="text-center max-w-2xl">
                                <p className="text-lg italic text-muted-foreground">
                                    "It's a good experience to work as a team leader for my university CAP-611 project work, and I am very happy to work in a great team environment."
                                </p>
                                <p className="font-semibold text-right mt-4">- Arun Kumar Gharami</p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="mb-8">
                        <h2 className="text-2xl font-bold font-headline mb-4 text-center">Goals by Stakeholder</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {stakeholderGoals.map((stakeholder) => (
                                <Card key={stakeholder.role} className="flex flex-col">
                                    <CardHeader className="items-center text-center">
                                        <div className="bg-primary/10 p-3 rounded-full mb-2">{stakeholder.icon}</div>
                                        <CardTitle as="h3" className="font-headline">{stakeholder.role}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex-1">
                                        <ul className="space-y-2">
                                            {stakeholder.goals.map((goal, index) => (
                                                <li key={index} className="flex items-start gap-2 text-sm">
                                                    <CheckCircle className="h-4 w-4 mt-0.5 text-green-500 shrink-0" />
                                                    <span className="text-muted-foreground">{goal}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                     <Card>
                        <CardHeader>
                            <CardTitle as="h2" className="font-headline flex items-center gap-2"><BrainCircuit/> AI & Automation Features</CardTitle>
                             <CardDescription>Leveraging artificial intelligence to enhance the capstone experience.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <ul className="space-y-2">
                                <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary"/> Resume skill extraction + scope matching</li>
                                <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary"/> Sentiment + thematic analysis of survey responses</li>
                                <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary"/> Survey scoring: NPS, Likert, CSAT</li>
                           </ul>
                           <ul className="space-y-2">
                                <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary"/> Gap analysis between performance and expectations</li>
                                <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary"/> Auto-reminders for deadlines and submissions</li>
                                <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-primary"/> Data export for stakeholders (PDF, CSV, MD)</li>
                           </ul>
                        </CardContent>
                    </Card>
                </div>
            </main>
             <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground border-t bg-background">
                <p>&copy; {new Date().getFullYear()} SMARTConnect. All rights reserved.</p>
            </footer>
        </div>
    );
}
