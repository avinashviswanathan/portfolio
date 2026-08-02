export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  contributions: string[];
  challenges: string[];
  results: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface AchievementItem {
  title: string;
  description: string;
  icon: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface NavLink {
  label: string;
  fragment: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year?: string;
  credentialUrl?: string;
}

export const PROFILE = {
  name: 'Avinash Viswanathan',
  shortName: 'Avinash Viswanathan',
  role: 'Senior Frontend Developer',
  location: 'Kannur, Kerala, India',
  email: 'avinashv2812@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/avinash-viswanathan-282b97184',
  github: '', // Add your GitHub profile URL to enable the button
  experienceYears: 7,
  resumePath: './Avinash_Viswanathan_Resume.pdf',
  taglineRoles: [
    'Senior Frontend Developer',
    'Angular Specialist',
    'Micro Frontend Architect',
    'UI Engineer',
  ],
  summary: `Senior Frontend Developer with 7+ years of experience building enterprise-scale web applications using Angular, TypeScript, RxJS, and modern frontend technologies.

Experienced in scalable Micro Frontend architectures with Module Federation, reusable component libraries, secure REST API integration, and high-performance enterprise delivery.

Strong background in frontend architecture, performance optimization, Agile delivery, and enterprise software design.`,
};

export const NAV_LINKS: NavLink[] = [
  { label: 'About', fragment: 'about' },
  { label: 'Skills', fragment: 'skills' },
  { label: 'Experience', fragment: 'experience' },
  { label: 'Projects', fragment: 'projects' },
  { label: 'Services', fragment: 'services' },
  { label: 'Contact', fragment: 'contact' },
];

export const STATS: StatItem[] = [
  { value: 7, suffix: '+', label: 'Years Experience' },
  { value: 4, suffix: '', label: 'Companies' },
  { value: 8, suffix: '+', label: 'Enterprise Domains' },
  { value: 19, suffix: '', label: 'Angular Expertise' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      'Angular 19',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'SCSS',
      'RxJS',
      'Angular Material',
      'Bootstrap',
    ],
  },
  {
    title: 'Architecture',
    skills: [
      'Micro Frontends',
      'Webpack Module Federation',
      'Component Driven Architecture',
      'Lazy Loading',
      'Reusable UI Components',
    ],
  },
  {
    title: 'Backend Knowledge',
    skills: ['REST APIs', 'PHP', 'Laravel', 'Zend Framework', 'MySQL'],
  },
  {
    title: 'Tools',
    skills: [
      'Git',
      'VS Code',
      'Cursor AI',
      'GitHub Copilot',
      'NPM',
      'Postman',
      'Azure DevOps',
      'Jira',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Senior Frontend Developer',
    company: 'NCDA (NetConnect Digital Agency)',
    period: 'Present',
    summary:
      'Building and evolving enterprise Angular applications with Micro Frontend architecture, shared UI systems, and secure API integration.',
    highlights: [
      'Develop enterprise applications using Angular 19.',
      'Build Micro Frontend applications with Webpack Module Federation.',
      'Coordinate multiple frontend apps deployed inside shared containers.',
      'Design reusable UI components used across enterprise products.',
      'Define and improve scalable frontend architecture.',
      'Integrate secure REST APIs with authentication and authorization flows.',
      'Collaborate with backend teams and participate in Agile ceremonies.',
      'Improve performance through lazy loading and scalability improvements.',
      'Perform code reviews, mentor developers, and resolve production issues.',
    ],
    tech: [
      'Angular 19',
      'TypeScript',
      'RxJS',
      'Module Federation',
      'REST APIs',
      'Micro Frontends',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Fingent Global Solutions',
    period: 'Previous',
    summary:
      'Delivered enterprise product features across Angular frontends and Laravel/MySQL backends, with a focus on migrations, payments, and platform modules.',
    highlights: [
      'Migrated Angular applications from version 16 to 19.',
      'Developed pricing modules and payment integrations.',
      'Built recurrence job scheduling and calendar enhancements.',
      'Created asset management modules and Mobile APIs.',
      'Improved backend APIs and database structures.',
      'Mentored junior developers and participated in code reviews.',
    ],
    tech: ['Angular', 'Laravel', 'MySQL', 'REST APIs', 'TypeScript'],
  },
  {
    role: 'Software Engineer',
    company: 'ZH Healthcare',
    period: 'Previous',
    summary:
      'Contributed to Electronic Health Record (EHR) platforms with Angular development, integrations, and data workflows.',
    highlights: [
      'Developed Angular features for EHR workflows.',
      'Integrated REST APIs and HL7 data exchanges.',
      'Implemented cron-based jobs and database design support.',
      'Collaborated across teams to deliver healthcare platform requirements.',
    ],
    tech: ['Angular', 'REST APIs', 'HL7', 'MySQL'],
  },
  {
    role: 'Software Engineer',
    company: 'Squad Technologies',
    period: 'Previous',
    summary:
      'Built backend systems for finance, healthcare, and e-commerce domains using Laravel and PHP.',
    highlights: [
      'Developed backend services and third-party API integrations.',
      'Built reporting modules, charts, and encryption workflows.',
      'Delivered features across finance, healthcare, and e-commerce products.',
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'APIs'],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Architecture',
  'Enterprise',
  'Healthcare',
  'Finance',
  'Platform',
] as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'enterprise-crm-platform',
    title: 'Enterprise CRM Platform',
    category: 'Enterprise',
    shortDescription:
      'Scalable Angular CRM experience for enterprise sales and account workflows.',
    overview:
      'A multi-module CRM platform supporting account management, pipeline tracking, and operational dashboards for enterprise teams.',
    problem:
      'Teams needed a consistent, high-performance frontend that could scale across modules while remaining maintainable for concurrent feature delivery.',
    solution:
      'Implemented a modular Angular architecture with reusable UI patterns, lazy-loaded feature areas, and secure REST API integration for CRM operations.',
    technologies: ['Angular', 'TypeScript', 'RxJS', 'REST APIs', 'SCSS'],
    contributions: [
      'Built reusable UI components for CRM workflows.',
      'Integrated secure REST APIs for core business operations.',
      'Improved navigation and feature isolation through lazy loading.',
      'Supported performance and maintainability improvements across modules.',
    ],
    challenges: [
      'Keeping UI consistency across multiple feature areas.',
      'Balancing feature velocity with long-term architecture quality.',
      'Handling complex enterprise data flows without degrading UX.',
    ],
    results: [
      'Delivered a maintainable CRM frontend suitable for enterprise use.',
      'Reduced duplication through shared component patterns.',
      'Improved developer velocity for subsequent feature work.',
    ],
  },
  {
    id: 'ai-sales-platform',
    title: 'AI-Powered Sales Platform',
    category: 'Enterprise',
    shortDescription:
      'Frontend systems for sales workflows enriched with AI-assisted insights.',
    overview:
      'A sales platform frontend focused on operational clarity, responsive dashboards, and integration with AI-assisted recommendation surfaces.',
    problem:
      'Sales teams needed a responsive interface that could surface insights quickly without disrupting established sales processes.',
    solution:
      'Designed and implemented Angular interfaces for dashboards, workflow states, and API-driven insight panels with a focus on clarity and performance.',
    technologies: ['Angular', 'TypeScript', 'RxJS', 'Angular Material', 'REST APIs'],
    contributions: [
      'Implemented interactive dashboard views and workflow UI.',
      'Connected frontend states to secure backend APIs.',
      'Optimized rendering and interaction patterns for dense data views.',
    ],
    challenges: [
      'Presenting dense operational data without overwhelming users.',
      'Maintaining responsive performance under frequent data updates.',
    ],
    results: [
      'Improved usability of sales workflows through clearer UI structure.',
      'Established reusable patterns for insight-driven enterprise screens.',
    ],
  },
  {
    id: 'micro-frontend-dashboard',
    title: 'Micro Frontend Dashboard',
    category: 'Architecture',
    shortDescription:
      'Module Federation-based dashboard composed of independently deployable frontend apps.',
    overview:
      'An enterprise dashboard shell that hosts multiple frontend applications through Webpack Module Federation inside shared containers.',
    problem:
      'Independent product teams needed to ship features independently while presenting users with a unified experience.',
    solution:
      'Implemented a Micro Frontend architecture using Module Federation, shared dependencies, and a container-based composition model.',
    technologies: [
      'Angular 19',
      'Webpack Module Federation',
      'TypeScript',
      'RxJS',
      'Micro Frontends',
    ],
    contributions: [
      'Developed Micro Frontend applications and shared container integration.',
      'Designed reusable UI components used across host and remote apps.',
      'Improved lazy loading and scalability of the composed experience.',
      'Collaborated on authentication and cross-app integration concerns.',
    ],
    challenges: [
      'Managing shared dependency versions across remotes.',
      'Preserving consistent UX across independently owned applications.',
      'Debugging runtime composition and deployment boundaries.',
    ],
    results: [
      'Enabled independent deployment of frontend applications.',
      'Improved scalability of the enterprise frontend landscape.',
      'Established reusable architecture patterns for future remotes.',
    ],
  },
  {
    id: 'healthcare-management-system',
    title: 'Healthcare Management System',
    category: 'Healthcare',
    shortDescription:
      'EHR-oriented Angular features with integrations for clinical and operational workflows.',
    overview:
      'A healthcare management frontend supporting Electronic Health Record workflows, integrations, and cross-team delivery requirements.',
    problem:
      'Healthcare workflows required reliable UI flows, integration readiness, and careful handling of operational data exchanges.',
    solution:
      'Delivered Angular features backed by REST integrations and HL7-oriented workflows, with attention to reliability and maintainability.',
    technologies: ['Angular', 'REST APIs', 'HL7', 'MySQL', 'TypeScript'],
    contributions: [
      'Built Angular screens and flows for EHR-related operations.',
      'Supported REST API and HL7 integration work.',
      'Contributed to database design discussions and scheduled job support.',
      'Collaborated with cross-functional teams on delivery priorities.',
    ],
    challenges: [
      'Working within regulated healthcare domain constraints.',
      'Coordinating frontend changes with integration and data workflows.',
    ],
    results: [
      'Supported reliable delivery of healthcare platform features.',
      'Improved collaboration between frontend, backend, and integration teams.',
    ],
  },
  {
    id: 'financial-management-portal',
    title: 'Financial Management Portal',
    category: 'Finance',
    shortDescription:
      'Finance-oriented portal features spanning reporting, integrations, and secure data handling.',
    overview:
      'A financial management experience covering reporting, charts, third-party integrations, and secure backend-supported workflows.',
    problem:
      'Finance and operations teams needed trustworthy reporting and secure integrations across product surfaces.',
    solution:
      'Implemented backend-supported portal capabilities with reporting modules, charting, encryption-aware flows, and API integrations.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'APIs', 'Charts'],
    contributions: [
      'Developed backend services and third-party API integrations.',
      'Built reports and chart-driven operational views.',
      'Implemented encryption-related workflows for sensitive data handling.',
    ],
    challenges: [
      'Ensuring report accuracy and consistency across data sources.',
      'Integrating third-party services with reliable error handling.',
    ],
    results: [
      'Delivered dependable finance portal capabilities for operational use.',
      'Strengthened secure integration patterns for future features.',
    ],
  },
  {
    id: 'component-library',
    title: 'Reusable Angular UI Framework',
    category: 'Platform',
    shortDescription:
      'Shared component library enabling consistent UI across enterprise applications.',
    overview:
      'A reusable Angular UI framework and component library designed for cross-application consistency and faster feature delivery.',
    problem:
      'Multiple enterprise applications duplicated UI patterns, increasing inconsistency and maintenance cost.',
    solution:
      'Created reusable Angular components and shared UI conventions adopted across applications in the enterprise frontend landscape.',
    technologies: [
      'Angular',
      'TypeScript',
      'SCSS',
      'Angular Material',
      'Component Architecture',
    ],
    contributions: [
      'Designed reusable UI components for cross-app consumption.',
      'Documented usage patterns through practical implementation examples.',
      'Aligned component APIs with enterprise accessibility and consistency goals.',
    ],
    challenges: [
      'Balancing flexibility with strict design consistency.',
      'Supporting multiple consuming applications without breaking changes.',
    ],
    results: [
      'Reduced UI duplication across applications.',
      'Improved visual and interaction consistency enterprise-wide.',
      'Accelerated delivery of new screens using shared building blocks.',
    ],
  },
  {
    id: 'enterprise-auth-module',
    title: 'Enterprise Authentication Module',
    category: 'Platform',
    shortDescription:
      'Authentication and authorization flows integrated across Angular enterprise apps.',
    overview:
      'A shared authentication and authorization approach supporting secure access across enterprise frontend applications.',
    problem:
      'Applications required consistent, secure auth flows that could work across modular and Micro Frontend setups.',
    solution:
      'Implemented authentication and authorization integration patterns with secure REST APIs and frontend session/access handling.',
    technologies: ['Angular', 'TypeScript', 'RxJS', 'REST APIs', 'Auth'],
    contributions: [
      'Implemented authentication and authorization integration in Angular apps.',
      'Coordinated with backend teams on secure API access patterns.',
      'Supported auth concerns in composed Micro Frontend environments.',
    ],
    challenges: [
      'Maintaining secure token/session handling across application boundaries.',
      'Keeping UX smooth while enforcing authorization rules.',
    ],
    results: [
      'Improved consistency of secure access across applications.',
      'Reduced ad-hoc auth implementations in feature teams.',
    ],
  },
  {
    id: 'application-modernization',
    title: 'Angular Application Modernization',
    category: 'Architecture',
    shortDescription:
      'Migration and modernization of enterprise Angular applications to version 19.',
    overview:
      'A modernization initiative upgrading Angular applications from version 16 to 19 while preserving product stability.',
    problem:
      'Legacy Angular versions limited access to modern tooling, performance improvements, and long-term maintainability.',
    solution:
      'Planned and executed Angular upgrades, resolving breaking changes and validating critical product flows after migration.',
    technologies: ['Angular 16', 'Angular 19', 'TypeScript', 'RxJS'],
    contributions: [
      'Migrated Angular applications from version 16 to 19.',
      'Resolved compatibility issues across modules and dependencies.',
      'Validated critical workflows post-upgrade with team collaboration.',
    ],
    challenges: [
      'Managing breaking changes across a large enterprise codebase.',
      'Upgrading without disrupting ongoing feature delivery.',
    ],
    results: [
      'Brought applications onto a current Angular baseline.',
      'Improved maintainability and readiness for modern Angular features.',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Angular Development',
    description:
      'Production-ready Angular applications with TypeScript, RxJS, and maintainable component architecture.',
    icon: 'code',
  },
  {
    title: 'Frontend Architecture',
    description:
      'Scalable frontend structures for enterprise products, including modular boundaries and shared standards.',
    icon: 'account_tree',
  },
  {
    title: 'Micro Frontend Development',
    description:
      'Module Federation setups that let teams ship independently while preserving a unified product experience.',
    icon: 'hub',
  },
  {
    title: 'Enterprise Dashboard Development',
    description:
      'Data-dense dashboards with clear UX, responsive layouts, and reliable API-driven state management.',
    icon: 'dashboard',
  },
  {
    title: 'Performance Optimization',
    description:
      'Lazy loading, rendering efficiency, and bundle-conscious improvements for faster enterprise applications.',
    icon: 'speed',
  },
  {
    title: 'UI Component Library Development',
    description:
      'Reusable Angular component systems that improve consistency and accelerate delivery across teams.',
    icon: 'widgets',
  },
  {
    title: 'REST API Integration',
    description:
      'Secure frontend integrations with authentication, authorization, and resilient data handling.',
    icon: 'api',
  },
  {
    title: 'Application Modernization',
    description:
      'Angular upgrades and frontend modernization that reduce technical debt without disrupting delivery.',
    icon: 'upgrade',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: '7+ Years Experience',
    description: 'Delivering production frontend and full-stack features across enterprise domains.',
    icon: 'workspace_premium',
  },
  {
    title: 'Enterprise Application Development',
    description: 'Built and maintained large-scale applications used in business-critical workflows.',
    icon: 'business',
  },
  {
    title: 'Angular Specialist',
    description: 'Deep experience across modern Angular versions, including Angular 19 delivery.',
    icon: 'terminal',
  },
  {
    title: 'Micro Frontend Experience',
    description: 'Hands-on Module Federation work across shared containers and remote applications.',
    icon: 'hub',
  },
  {
    title: 'Reusable UI Architecture',
    description: 'Designed component systems that reduce duplication and improve UI consistency.',
    icon: 'widgets',
  },
  {
    title: 'Performance Optimization',
    description: 'Improved scalability through lazy loading, architecture refinements, and profiling-led fixes.',
    icon: 'speed',
  },
  {
    title: 'API Integration',
    description: 'Integrated secure REST APIs across CRM, healthcare, finance, and platform products.',
    icon: 'api',
  },
  {
    title: 'Mentoring Developers',
    description: 'Supported junior developers through reviews, guidance, and practical delivery standards.',
    icon: 'school',
  },
];

/** Placeholder-ready list — add certifications here anytime. */
export const CERTIFICATIONS: CertificationItem[] = [];
