
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Rocket, BrainCircuit, BarChart, ShieldCheck, ArrowRight } from 'lucide-react';
import { Icons } from '@/components/icons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
    {
        icon: Rocket,
        title: "Intelligent Project & Role Matching",
        description: "Our platform empowers companies to post projects and seamlessly connects them with qualified students.",
    },
    {
        icon: BrainCircuit,
        title: "AI-Driven Skill & Gap Analysis",
        description: "Leverage AI-powered analysis to identify student strengths and pinpoint skill gaps for optimal project assignments.",
    },
    {
        icon: BarChart,
        title: "Advanced Analytics & Reporting",
        description: "Track project progress, monitor student performance, and analyze company satisfaction with our comprehensive dashboard.",
    },
    {
        icon: ShieldCheck,
        title: "Secure Data Management",
        description: "Easily import data using our AI-powered CSV ingestion tool and manage user roles with a clear permissions matrix.",
    },
];


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between animate-fade-in-down">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="font-headline">SMARTConnect</span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="#features">Features</Link>
          </Button>
           <Button variant="ghost" asChild>
            <Link href="/about">About</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/linkmedia">Social Feed</Link>
          </Button>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">
              Sign Up <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
          <div className="max-w-4xl mx-auto">
             <div className="inline-block bg-primary/10 text-primary font-semibold py-1 px-3 rounded-full text-sm mb-4 animate-fade-in-up">
              Connecting Talent with Opportunity
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter mb-4 animate-fade-in-up animation-delay-200">
              Connecting Talent, Powering Innovation
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-400">
              SMARTConnect is the ultimate platform for students, companies, and mentors to collaborate, innovate, and succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
              <Button size="lg" asChild>
                <Link href="/signup">Get Started for Free</Link>
              </Button>
               <Button size="lg" variant="outline" asChild>
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="bg-muted/50 py-20 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">A Platform Engineered for Excellence</h2>
              <p className="text-lg text-muted-foreground mt-2 max-w-3xl mx-auto">
                Discover a comprehensive suite of tools designed to elevate the capstone project experience for everyone involved.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                  <Card key={index} className="flex flex-col text-center p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
                      <CardHeader className="p-0 items-center">
                          <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4">
                              <feature.icon className="h-8 w-8 text-primary" />
                          </div>
                          <CardTitle className="font-headline text-xl mb-2">{feature.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="text-muted-foreground text-sm flex-grow p-0">
                          <p>{feature.description}</p>
                      </CardContent>
                  </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <div className="flex items-center gap-2">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg">SMARTConnect</span>
          </div>
          <p className="text-sm text-muted-foreground mt-4 sm:mt-0">&copy; {new Date().getFullYear()} SMARTConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
