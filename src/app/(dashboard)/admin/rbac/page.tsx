import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, XCircle, MinusCircle } from "lucide-react";

const permissionsData = [
  { feature: 'Projects', admin: 'CRUD', manager: 'CRUD', company: 'CRU', mentor: 'R', student: 'RU', viewer: 'R' },
  { feature: 'Student Profiles', admin: 'CRUD', manager: 'RU', company: 'R', mentor: 'R', student: 'U', viewer: 'R' },
  { feature: 'Company Profiles', admin: 'CRUD', manager: 'R', company: 'U', mentor: 'R', student: 'R', viewer: 'R' },
  { feature: 'Submissions/Feedback', admin: 'CRUD', manager: 'R', company: 'CRU', mentor: 'CRU', student: 'CRU', viewer: 'R' },
  { feature: 'User Management', admin: 'CRUD', manager: 'CRU', company: '-', mentor: '-', student: '-', viewer: '-' },
  { feature: 'Analytics', admin: 'R', manager: 'R', company: 'R', mentor: '-', student: '-', viewer: '-' },
  { feature: 'Platform Settings', admin: 'U', manager: '-', company: '-', mentor: '-', student: '-', viewer: '-' },
];

const PermissionIcon = ({ permission }: { permission: string }) => {
  if (permission === 'CRUD') return <span title="Create, Read, Update, Delete"><CheckCircle2 className="text-green-600" /></span>;
  if (permission === 'CRU') return <span title="Create, Read, Update"><CheckCircle2 className="text-yellow-600" /></span>;
  if (permission === 'RU') return <span title="Read, Update"><CheckCircle2 className="text-blue-500" /></span>;
  if (permission === 'R') return <span title="Read-only"><CheckCircle2 className="text-gray-500" /></span>;
  if (permission === 'U') return <span title="Update-only"><CheckCircle2 className="text-blue-300" /></span>;
  if (permission === 'CR') return <span title="Create, Read"><CheckCircle2 className="text-orange-500" /></span>;
  return <span title="No Access"><MinusCircle className="text-muted-foreground" /></span>;
};

const permissionLegend = [
    { label: 'Create, Read, Update, Delete', value: 'CRUD', color: 'text-green-600' },
    { label: 'Create, Read, Update', value: 'CRU', color: 'text-yellow-600' },
    { label: 'Read, Update', value: 'RU', color: 'text-blue-500' },
    { label: 'Create, Read', value: 'CR', color: 'text-orange-500' },
    { label: 'Update Only', value: 'U', color: 'text-blue-300' },
    { label: 'Read Only', value: 'R', color: 'text-gray-500' },
    { label: 'No Access', value: '-', color: 'text-muted-foreground' },
]

export default function RbacPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Role-Based Access Control</h1>
        <p className="text-muted-foreground">Permissions matrix for all user roles on the platform.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Permissions Matrix</CardTitle>
          <CardDescription>
            The table below outlines the permissions for each role across different features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">Feature</TableHead>
                <TableHead className="text-center">Admin</TableHead>
                <TableHead className="text-center">Manager</TableHead>
                <TableHead className="text-center">Company</TableHead>
                <TableHead className="text-center">Mentor</TableHead>
                <TableHead className="text-center">Student</TableHead>
                <TableHead className="text-center">Viewer</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {permissionsData.map((row) => (
                <TableRow key={row.feature}>
                  <TableCell className="font-medium">{row.feature}</TableCell>
                  <TableCell className="text-center"><PermissionIcon permission={row.admin} /></TableCell>
                  <TableCell className="text-center"><PermissionIcon permission={row.manager} /></TableCell>
                  <TableCell className="text-center"><PermissionIcon permission={row.company} /></TableCell>
                  <TableCell className="text-center"><PermissionIcon permission={row.mentor} /></TableCell>
                  <TableCell className="text-center"><PermissionIcon permission={row.student} /></TableCell>
                  <TableCell className="text-center"><PermissionIcon permission={row.viewer} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
          <CardHeader>
              <CardTitle>Legend</CardTitle>
              <CardDescription>Description of the permission abbreviations.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {permissionLegend.map(item => (
                <div key={item.value} className="flex items-center gap-2">
                    <span className={`font-mono font-bold ${item.color}`}>{item.value}</span>
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                </div>
            ))}
          </CardContent>
      </Card>
    </div>
  );
}
