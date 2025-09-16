import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Search, Lightbulb, Link as LinkIcon, FileText, User, Tag } from "lucide-react";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Image from "next/image";

const mockResearchPapers = [
    {
        id: 1,
        title: 'AI for Predictive Healthcare Analytics',
        author: 'Dr. Evelyn Reed, FutureTech Journal',
        subject: 'Machine Learning in Medicine',
        imageUrl: 'https://placehold.co/600x400.png',
        imageHint: 'healthcare analytics dashboard'
    },
    {
        id: 2,
        title: 'Quantum Computing & Cryptography',
        author: 'Dr. Alan Grant, Innovations Quarterly',
        subject: 'Cybersecurity',
        imageUrl: 'https://placehold.co/600x400.png',
        imageHint: 'quantum computer chip'
    },
    {
        id: 3,
        title: 'Sustainable Urban Farming with IoT',
        author: 'Dr. Ellie Sattler, EcoTech Review',
        subject: 'Internet of Things & Sustainability',
        imageUrl: 'https://placehold.co/600x400.png',
        imageHint: 'vertical farming technology'
    }
];

export default function Step1Page() {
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
                <div className="container mx-auto max-w-6xl">
                    <Card className="mb-8 text-center">
                        <CardHeader>
                            <CardTitle className="text-3xl md:text-4xl font-headline flex items-center justify-center gap-3"><Lightbulb /> Share Your Research Idea</CardTitle>
                            <CardDescription className="text-lg max-w-3xl mx-auto">
                                Contribute to the next wave of innovation by submitting your project ideas. Use Google Scholar to find inspiration and validate your concepts.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                             <Button asChild variant="outline">
                                <a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer">
                                    <Search className="mr-2" />
                                    Search Google Scholar
                                </a>
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="mb-12">
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2"><FileText /> Submission Form</CardTitle>
                            <CardDescription>
                                Have an idea for a capstone project? Fill out the form below.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                           <div className="space-y-2">
                                <Label htmlFor="title">Research Title</Label>
                                <Input id="title" placeholder="e.g., AI for Predictive Healthcare Analytics" />
                           </div>
                           <div className="space-y-2">
                                <Label htmlFor="description">Idea Description</Label>
                                <Textarea id="description" placeholder="Describe the problem, proposed solution, and potential impact..." rows={5} />
                           </div>
                            <div className="space-y-2">
                                <Label htmlFor="keywords">Keywords</Label>
                                <Input id="keywords" placeholder="e.g., Machine Learning, Health Tech, Data Visualization" />
                           </div>
                           <div className="space-y-2">
                                <Label htmlFor="scholar-link">Google Scholar Link (Optional)</Label>
                                <div className="flex items-center gap-2">
                                    <LinkIcon className="text-muted-foreground" />
                                    <Input id="scholar-link" placeholder="https://scholar.google.com/scholar?q=..." />
                                </div>
                           </div>
                           <Button size="lg" className="w-full">Submit Idea</Button>
                        </CardContent>
                    </Card>
                    
                    <div className="space-y-6">
                         <div className="text-center">
                            <h2 className="text-3xl font-bold font-headline">Recent Submissions</h2>
                            <p className="text-muted-foreground">Get inspired by recently submitted research ideas.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {mockResearchPapers.map((paper) => (
                                <Card key={paper.id} className="overflow-hidden flex flex-col">
                                    <CardHeader className="p-0">
                                        <Image 
                                            src={paper.imageUrl} 
                                            alt={`Preview for ${paper.title}`}
                                            width={600}
                                            height={400}
                                            className="w-full h-48 object-cover"
                                            data-ai-hint={paper.imageHint}
                                        />
                                    </CardHeader>
                                    <CardContent className="p-4 flex-grow">
                                        <CardTitle className="text-lg font-headline mb-2">{paper.title}</CardTitle>
                                        <div className="space-y-2 text-sm text-muted-foreground">
                                            <p className="flex items-center gap-2">
                                                <User className="h-4 w-4" />
                                                <span>{paper.author}</span>
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <Tag className="h-4 w-4" />
                                                <span>{paper.subject}</span>
                                            </p>
                                        </div>
                                    </CardContent>
                                    <CardFooter className="p-4 bg-muted/50">
                                         <Button variant="outline" className="w-full">View Details</Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </div>

                </div>
            </main>
             <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground border-t bg-background">
                <p>&copy; {new Date().getFullYear()} SMARTConnect. All rights reserved.</p>
            </footer>
        </div>
    );
}
