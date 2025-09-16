import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Star } from "lucide-react";
import { mockCompanies, mockProjects, mockStudents } from "@/lib/mock-data";

// Assuming a logged-in company, let's use the first one as an example
const currentCompany = mockCompanies[0];
const companyProjects = mockProjects.filter(p => p.companyId === currentCompany.id);

const statusColorMap: { [key: string]: string } = {
  planning: 'bg-yellow-500 hover:bg-yellow-600',
  in_progress: 'bg-blue-500 hover:bg-blue-600',
  completed: 'bg-green-600 hover:bg-green-700',
}

export default function CompanyDashboardPage() {
  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Company Dashboard</h1>
          <p className="text-muted-foreground">Manage your projects for {currentCompany.name}</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Post New Project
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Projects</CardTitle>
          <CardDescription>
            An overview of all projects posted by your company.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project Title</TableHead>
                <TableHead>Assigned Student</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Satisfaction</TableHead>
                <TableHead className="w-[100px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companyProjects.map((project) => {
                const student = mockStudents.find(s => s.id === project.studentId);
                return(
                <TableRow key={project.id}>
                  <TableCell className="font-medium">{project.title}</TableCell>
                  <TableCell>{student?.name || 'Pending'}</TableCell>
                  <TableCell>
                    <Badge className={`capitalize text-white ${statusColorMap[project.status]}`}>{project.status.replace('_', ' ')}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {project.satisfaction ? (
                        <>
                          {project.satisfaction}
                          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        </>
                      ) : (
                        'N/A'
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      Details
                    </Button>
                  </TableCell>
                </TableRow>
              )})}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
