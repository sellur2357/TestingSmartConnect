"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye } from "lucide-react";

export default function ViewerDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Viewer Dashboard</h1>
        <p className="text-muted-foreground">View project progress and outcomes.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><Eye /> Projects</CardTitle>
          <CardDescription>
            A read-only view of projects.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>A list of projects will be displayed here in a read-only format.</p>
        </CardContent>
      </Card>
    </div>
  )
}
