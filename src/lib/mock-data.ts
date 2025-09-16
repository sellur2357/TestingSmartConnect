
export type Student = {
  id: string;
  name: string;
  email: string;
  session: string;
  ndaStatus: 'signed' | 'pending';
  skills: string[];
  resumeUrl: string;
};

export type Company = {
  id: string;
  name: string;
  industry: string;
};

export type Project = {
  id: string;
  title: string;
  companyId: string;
  studentId: string | null;
  mentor: string;
  status: 'planning' | 'in_progress' | 'completed';
  satisfaction: number | null;
  aiAnalysis: {
    skillMatch: number;
    gapSummary: string;
  };
  deadlines: { name: string; date: string }[];
};

export const mockStudents: Student[] = [
  {
    id: 'stu-001',
    name: 'John Doe',
    email: 'john.doe@university.edu',
    session: 'Fall 2025',
    ndaStatus: 'signed',
    skills: ['Python', 'React', 'Data Analysis', 'PostgreSQL', 'Machine Learning'],
    resumeUrl: '#',
  },
  {
    id: 'stu-002',
    name: 'Sarah Smith',
    email: 'sarah.smith@university.edu',
    session: 'Fall 2025',
    ndaStatus: 'signed',
    skills: ['Java', 'Spring Boot', 'AWS', 'Docker', 'Kubernetes'],
    resumeUrl: '#',
  },
  {
    id: 'stu-003',
    name: 'David Brown',
    email: 'david.brown@university.edu',
    session: 'Fall 2025',
    ndaStatus: 'pending',
    skills: ['JavaScript', 'Vue.js', 'Firebase', 'Node.js'],
    resumeUrl: '#',
  },
    {
    id: 'stu-004',
    name: 'Mike Johnson',
    email: 'mike.johnson@university.edu',
    session: 'Spring 2025',
    ndaStatus: 'signed',
    skills: ['Swift', 'iOS Development', 'Core Data', 'UI/UX Design'],
    resumeUrl: '#',
  },
  {
    id: 'stu-005',
    name: 'Emily White',
    email: 'emily.white@university.edu',
    session: 'Fall 2025',
    ndaStatus: 'signed',
    skills: ['C#', '.NET', 'Azure', 'SQL Server'],
    resumeUrl: '#',
  },
];

export const mockCompanies: Company[] = [
  { id: 'comp-001', name: 'Innovate LLC', industry: 'Technology' },
  { id: 'comp-002', name: 'Shopify', industry: 'E-commerce' },
  { id: 'comp-003', name: 'Future Systems', industry: 'IoT' },
  { id: 'comp-004', name: 'TechCorp', industry: 'Mobile Solutions' },
  { id: 'comp-005', name: 'Web Services Inc.', industry: 'Cloud Computing' },
];

export const mockProjects: Project[] = [
  {
    id: 'proj-001',
    title: 'AI-Powered Analytics Dashboard',
    companyId: 'comp-001',
    studentId: 'stu-001',
    mentor: 'Dr. Evelyn Reed',
    status: 'in_progress',
    satisfaction: 4.5,
    aiAnalysis: {
      skillMatch: 85,
      gapSummary: 'Needs improvement in backend security and containerization (Docker).',
    },
    deadlines: [
      { name: 'Initial Prototype', date: '2025-09-30' },
      { name: 'Mid-term Review', date: '2025-10-25' },
      { name: 'Final Presentation', date: '2025-12-10' },
    ],
  },
  {
    id: 'proj-002',
    title: 'E-commerce Recommendation Engine',
    companyId: 'comp-002',
    studentId: 'stu-002',
    mentor: 'Dr. Alan Grant',
    status: 'completed',
    satisfaction: 5,
     aiAnalysis: {
      skillMatch: 92,
      gapSummary: 'Excellent alignment with project needs. Minor suggestions for performance tuning.',
    },
    deadlines: [
      { name: 'Kick-off', date: '2025-01-15' },
      { name: 'Alpha Release', date: '2025-03-01' },
      { name: 'Final Handover', date: '2025-04-20' },
    ],
  },
  {
    id: 'proj-003',
    title: 'Predictive Maintenance for IoT',
    companyId: 'comp-003',
    studentId: 'stu-003',
    mentor: 'Dr. Ian Malcolm',
    status: 'planning',
    satisfaction: null,
     aiAnalysis: {
      skillMatch: 78,
      gapSummary: 'Strong frontend skills, but requires learning about IoT protocols (MQTT).',
    },
    deadlines: [
      { name: 'Requirements Finalized', date: '2025-09-15' },
      { name: 'Proof of Concept', date: '2025-11-01' },
      { name: 'Project Delivery', date: '2026-01-10' },
    ],
  },
  {
    id: 'proj-004',
    title: 'Mobile App for Field Agents',
    companyId: 'comp-004',
    studentId: 'stu-004',
    mentor: 'Dr. Ellie Sattler',
    status: 'completed',
    satisfaction: 4,
     aiAnalysis: {
      skillMatch: 95,
      gapSummary: 'Perfect skill match for the project requirements.',
    },
    deadlines: [
       { name: 'UI/UX Mockups', date: '2024-09-20' },
      { name: 'Feature Complete', date: '2024-11-15' },
      { name: 'App Store Submission', date: '2024-12-05' },
    ],
  },
  {
    id: 'proj-005',
    title: 'Cloud Infrastructure Migration',
    companyId: 'comp-005',
    studentId: null, // Unassigned
    mentor: 'Dr. John Hammond',
    status: 'planning',
    satisfaction: null,
     aiAnalysis: {
      skillMatch: 0,
      gapSummary: 'Awaiting student assignment.',
    },
    deadlines: [
      { name: 'Discovery Phase', date: '2025-10-01' },
      { name: 'Migration Plan', date: '2025-11-05' },
      { name: 'Execution', date: '2026-02-15' },
    ],
  },
];
