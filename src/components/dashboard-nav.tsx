'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import {
  Briefcase,
  Home,
  Settings,
  Users,
  BarChart,
  LayoutGrid,
  ShieldCheck,
  Eye,
  User,
} from 'lucide-react';
import { Separator } from './ui/separator';

const studentLinks = [
  { href: '/student', label: 'Dashboard', icon: Home },
  { href: '/student/project', label: 'My Project', icon: Briefcase },
  { href: '/student/profile', label: 'Profile', icon: User },
  { href: '/student/settings', label: 'Settings', icon: Settings },
];

const companyLinks = [
  { href: '/company', label: 'Dashboard', icon: Home },
  { href: '/company/projects', label: 'Projects', icon: Briefcase },
  { href: '/company/profile', label: 'Company Profile', icon: Users },
  { href: '/company/settings', label: 'Settings', icon: Settings },
];

const adminLinks = [
  { href: '/admin', label: 'Overview', icon: LayoutGrid },
  { href: '/admin/students', label: 'Students', icon: Users },
  { href: '/admin/companies', label: 'Companies', icon: Briefcase },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart },
  { href: '/admin/rbac', label: 'Roles & Permissions', icon: ShieldCheck },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

const mentorLinks = [
  { href: '/mentor', label: 'Dashboard', icon: Home },
  { href: '/mentor/students', label: 'Assigned Students', icon: Users },
  { href: '/mentor/settings', label: 'Settings', icon: Settings },
];

const managerLinks = [
    { href: '/manager', label: 'Dashboard', icon: LayoutGrid },
    { href: '/manager/projects', label: 'All Projects', icon: Briefcase },
    { href: '/manager/students', label: 'Students', icon: Users },
    { href: '/manager/companies', label: 'Companies', icon: Briefcase },
];

const viewerLinks = [
    { href: '/viewer', label: 'Dashboard', icon: Eye },
    { href: '/viewer/projects', label: 'View Projects', icon: Briefcase },
];

const navLinks: { [key: string]: typeof studentLinks } = {
  student: studentLinks,
  company: companyLinks,
  admin: adminLinks,
  mentor: mentorLinks,
  manager: managerLinks,
  viewer: viewerLinks,
};

export function DashboardNav() {
  const pathname = usePathname();
  const role = pathname.split('/')[1] || 'student';
  const links = navLinks[role] || studentLinks;

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Icons.logo className="h-7 w-7 text-primary" />
          <span className="font-headline">SMARTConnect</span>
        </Link>
      </SidebarHeader>
      <Separator />
      <SidebarContent className="p-2">
        <SidebarMenu>
          {links.map((link) => {
            const Icon = link.icon;
            // Simplified active check
            const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== `/${role}`);
            
            return (
              <SidebarMenuItem key={link.href}>
                <Link href={link.href}>
                  <SidebarMenuButton isActive={isActive}>
                    <Icon className="h-4 w-4" />
                    <span>{link.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
