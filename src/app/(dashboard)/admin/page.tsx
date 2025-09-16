import { Activity, Briefcase, Users, CheckCircle, UploadCloud } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CsvUploader } from "@/components/csv-uploader";
import { mockProjects, mockStudents, mockCompanies } from "@/lib/mock-data";

const statusColorMap: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  planning: 'secondary',
  in_progress: 'default',
  completed: 'default',
}

const statusClassMap: { [key: string]: string } = {
    completed: 'bg-primary',
}

const completedProjects = mockProjects.filter(p => p.status === 'completed').length;
const inProgressProjects = mockProjects.filter(p => p.status === 'in_progress').length;

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
        <p className="text-muted-foreground">Oversee and manage the SMARTConnect platform.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle as="h3" className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStudents.length}</div>
            <p className="text-xs text-muted-foreground">+5 since last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle as="h3" className="text-sm font-medium">Total Companies</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCompanies.length}</div>
            <p className="text-xs text-muted-foreground">+2 new partners</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle as="h3" className="text-sm font-medium">Projects In Progress</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressProjects}</div>
            <p className="text-xs text-muted-foreground">Tracking live projects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle as="h3" className="text-sm font-medium">Completed Projects</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedProjects}</div>
            <p className="text-xs text-muted-foreground">Successful collaborations</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle as="h2" className="font-headline">Recent Project Activity</CardTitle>
            <CardDescription>A snapshot of the latest project updates across the platform.</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project Title</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockProjects.slice(0, 5).map((project) => {
                  const company = mockCompanies.find(c => c.id === project.companyId);
                  const student = mockStudents.find(s => s.id === project.studentId);
                  return (
                    <TableRow key={project.id}>
                      <TableCell className="font-medium">{project.title}</TableCell>
                      <TableCell>{company?.name || 'N/A'}</TableCell>
                      <TableCell>{student?.name || 'Pending'}</TableCell>
                      <TableCell>
                        <Badge variant={project.status === 'completed' ? 'default' : statusColorMap[project.status]} className={`capitalize ${project.status === 'completed' ? statusClassMap[project.status] : ''}`}>{project.status.replace('_', ' ')}</Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">Manage</Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
         <CsvUploader 
            title="Import Student Data" 
            description="Upload a CSV file to bulk-import or update student records."
            dataType="student"
          />
          <CsvUploader 
            title="Import Company Data"
            description="Upload a CSV file to bulk-import or update company records."
            dataType="company"
          />
      </div>
    </div>
  )
}
