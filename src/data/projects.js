const projects = [
  {
    number: '01',
    title: 'APPLYTRACK — AI Job Application Workspace',
    label: 'Personal Product / Full-Stack Web Application',
    description:
      'A personal job-application workspace that combines application tracking, profile building, resume context, and AI-assisted writing into one focused workflow.',
    bullets: [
      'Built with Next.js and TypeScript with Supabase for authentication and persistent application/profile data.',
      'Added AI-assisted workflows for cover letters, application support, profile building, and resume-aware generation.',
      'Designed around a playful progression system with levels, pets, and quality-of-life features to make repetitive job searching less painful.',
    ],
    tags: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Groq',
      'Vercel',
    ],
    preview: '/assets/projects/application-tracker-preview.svg',
    conceptUrl: 'https://application-tracker-beige.vercel.app/',
  },

  {
    number: '02',
    title: 'CHEEMO — Smart Price Tracker',
    label: 'Cloud-Based ETL & Analytics Web Application',
    description:
      'An end-to-end data application for processing product and pricing data, exposing analytics through a backend API and a web dashboard.',
    bullets: [
      'Engineered an ETL pipeline using Python and SQL to process raw JSONL/CSV product datasets into structured PostgreSQL data.',
      'Designed a cloud architecture using AWS EC2, Amazon RDS PostgreSQL, and Amazon S3 for hosting, managed data, and raw dataset storage.',
      'Developed REST API endpoints with FastAPI for a React + Vite frontend and implemented Docker/Docker Compose for standardized development.',
      'Created ERD, DFD, and infrastructure diagrams to improve maintainability and system clarity.',
    ],
    tags: [
      'Python',
      'SQL',
      'PostgreSQL',
      'FastAPI',
      'AWS',
      'Docker',
      'React',
    ],
    preview: '/assets/projects/cheemo-preview.svg',
    conceptUrl: 'https://cheemo-smart-local-price-checker.vercel.app/',
  },

  {
    number: '03',
    title: 'DINGDONG — A Tenant Management System',
    label: 'Full-Stack / Backend Application',
    description:
      'A management system concept for tenants, rent payments, utility bills, documents, authentication, and dashboard analytics.',
    bullets: [
      'Designed around structured tenant, payment, utility, and document data with a focus on maintainable backend workflows.',
      'Planned offline/online operation using a local SQLite layer and PostgreSQL-backed cloud storage.',
      'Focused on API design, authentication, synchronization, and practical business workflows.',
    ],
    tags: [
      'FastAPI',
      'PostgreSQL',
      'React',
      'SQLite',
      'REST API',
    ],
    preview: '/assets/projects/tenant-preview.svg',
  },
  {
    number: '04',
    title: 'TASKUP — Web-Based Task Management System',
    label: 'Thesis Project / In Development',
    description: 'A web-based task management system designed for hybrid marketing teams, with task tracking, approvals, and priority-based scheduling.',
    bullets: ['Designed to coordinate assignments, employee availability, workload, dependencies, and deadlines.', 'Planned AI-assisted recommendations for supervisors with sensitive-information filtering and human approval.', 'Designed around Next.js, React, TypeScript, and Supabase PostgreSQL with role-based access controls.'],
    tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL'],
    preview: '/assets/projects/taskup-preview.svg',
  },
];

export default projects;
