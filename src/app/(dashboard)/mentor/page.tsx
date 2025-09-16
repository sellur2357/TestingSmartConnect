import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function MentorDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Mentor Dashboard</h1>
        <p className="text-muted-foreground">Guide and support students through their projects.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><Users /> Assigned Students</CardTitle>
          <CardDescription>
            An overview of students you are mentoring.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Assigned student details will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  )
}
