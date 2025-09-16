import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LayoutGrid } from "lucide-react";

export default function ManagerDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Manager Dashboard</h1>
        <p className="text-muted-foreground">Oversee projects and teams.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><LayoutGrid /> Platform Overview</CardTitle>
          <CardDescription>
            Key metrics for managers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Manager-specific widgets and data will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  )
}
