// Single source of truth for the site. Every claim here comes from Shaswat's résumé;
// don't add metrics, dates or chart values that aren't in it.

export const profile = {
  name: 'Shaswat',
  role: 'Azure & .NET Engineer',
  location: 'Palampur, Himachal Pradesh, India',
  city: 'Palampur',
  email: 'shaswatasit@gmail.com',
  // TODO: replace with the real profile URL (not on the résumé).
  linkedin: 'https://www.linkedin.com/in/shaswat',
  url: (process.env.SITE_URL ?? 'https://shaswat.dev').replace(/\/$/, ''),
  description:
    'Azure and .NET engineer building event-driven backends and large-scale data pipelines with C#, .NET 8, Azure Functions, Data Factory and Azure SQL.',
  summary:
    'C#, .NET 8, Azure Functions, Data Factory and Azure SQL are my everyday tools. I focus on large-scale data processing, and on making systems faster and cheaper to run.',
  worksFor: 'Grazitti Interactive',
  lastUpdated: '2026-12-03',
} as const

export interface ExperienceGroup {
  theme: string
  items: string[]
}

export const experience = {
  company: 'Grazitti Interactive',
  title: 'Software Developer',
  location: 'Panchkula, Haryana',
  start: '2024-07',
  period: 'Jul 2024 – Present',
  groups: [
    {
      theme: 'Data pipelines',
      items: [
        'Designed and maintained metadata-driven Azure Data Factory pipelines with Mapping Data Flows that ingest, cleanse, validate and load many file types into Azure SQL.',
        'Ran batches in parallel and tuned Integration Runtime settings, which cut ADF running costs and raised ETL throughput.',
      ],
    },
    {
      theme: 'Serverless & events',
      items: [
        'Built event-driven microservices on Azure Functions, Durable Functions, Service Bus and Event Grid for scalable asynchronous processing.',
        'Moved a legacy Windows Scheduler reporting system to Durable Functions with fan-out/fan-in orchestration, cutting runtime by 95%.',
      ],
    },
    {
      theme: 'APIs',
      items: [
        'Built REST APIs with .NET 8 Minimal APIs, using CQRS and Vertical Slice Architecture with Carter, FluentValidation and AutoMapper.',
        'Wrote shared logging, exception-handling and response-wrapper components that support both streaming and buffered responses.',
      ],
    },
    {
      theme: 'SQL & security',
      items: [
        'Tuned SQL Server with indexing, CTEs, MERGE statements and execution-plan analysis, bringing reporting queries down from hours to minutes.',
        'Managed Blob Storage ingestion and lifecycle, and set up Managed Identity with a VNet Integration Runtime for private connectivity.',
      ],
    },
  ] satisfies ExperienceGroup[],
}

export interface Project {
  id: 'dcgone' | 'tlscentral'
  name: string
  kind: string
  client: string
  stack: string[]
  points: string[]
}

export const projects: Project[] = [
  {
    id: 'dcgone',
    name: 'CXP – DCGONE',
    kind: 'Enterprise ETL platform',
    client: 'Grazitti Interactive',
    stack: ['Azure Data Factory', 'Parquet', 'DuckDB', 'Medallion Architecture'],
    points: [
      'A metadata-driven ETL platform on Azure Data Factory that routes, validates and transforms shipment, job, customer and payment files into Azure SQL.',
      'A Bronze/Silver/Gold data lake on Parquet and DuckDB for in-memory analytics over high-volume CSV data, with schema-drift handling.',
      'Costly ADF workflows rebuilt as serverless, event-driven pipelines on Azure Functions and Service Bus: lower cloud spend, better scaling and sync.',
    ],
  },
  {
    id: 'tlscentral',
    name: 'TLSCentral – AMEX',
    kind: '.NET backend modernization',
    client: 'Grazitti Interactive',
    stack: ['Azure Durable Functions', '.NET 8 Minimal APIs', 'SQL CDC / MERGE'],
    points: [
      'Legacy Windows Scheduler jobs for reporting, email automation and database sync rebuilt as Durable Functions with fan-out/fan-in orchestration.',
      'ASP.NET MVC components migrated to .NET 8 Minimal APIs with CQRS, FluentValidation and clean API design.',
      'External sync hardened with CDC/MERGE-based SQL updates, detailed logging and retries, so failures recover on their own.',
    ],
  },
]

export interface SkillGroup {
  name: string
  lead: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    name: 'Backend',
    lead: 'C# & .NET 8',
    items: ['C#', '.NET 8', 'ASP.NET Core Minimal APIs', 'REST APIs', 'CQRS', 'Vertical Slice Architecture', 'Carter', 'FluentValidation', 'AutoMapper', 'Entity Framework Core'],
  },
  {
    name: 'Azure',
    lead: 'Cloud services',
    items: ['Azure Functions', 'Durable Functions', 'Service Bus', 'Event Grid', 'Azure Data Factory', 'Azure SQL Database', 'Blob Storage', 'Managed Identity', 'VNet Integration Runtime'],
  },
  {
    name: 'Data engineering',
    lead: 'Pipelines at volume',
    items: ['ADF Pipelines', 'Mapping Data Flows', 'ETL / ELT', 'Parquet', 'DuckDB', 'Medallion Architecture', 'Data Partitioning', 'Schema Drift', 'Incremental Processing'],
  },
  {
    name: 'Databases',
    lead: 'SQL that scales',
    items: ['Azure SQL', 'SQL Server', 'Stored Procedures', 'Query Optimization', 'Indexing', 'CDC', 'MERGE'],
  },
  {
    name: 'Architecture',
    lead: 'How it fits together',
    items: ['Microservices', 'Event-Driven Architecture', 'Asynchronous Processing', 'Azure Monitor', 'OpenTelemetry', 'Performance Tuning', 'Git'],
  },
]

export const certifications = [
  { code: 'AI-102', name: 'Azure AI Engineer Associate', issuer: 'Microsoft Certified' },
  { code: 'DP-300', name: 'Administering Relational Databases on Microsoft Azure', issuer: 'Microsoft Certified' },
] as const

export const education = {
  school: 'Shoolini University',
  degree: 'B.Tech',
  field: 'Computer Science',
  score: 'CGPA 8.0',
  location: 'Solan, Himachal Pradesh',
  year: '2023',
} as const

export const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
] as const
