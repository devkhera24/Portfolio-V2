export interface Skill {
  title: string;
  description: string;
  category: 'ai' | 'data' | 'fullstack';
}

export const skills: Skill[] = [
  {
    title: 'Context Engineering',
    description:
      'Designing how AI agents gain, store, and retrieve context — vector and graph memory systems for persistent, accurate reasoning.',
    category: 'ai',
  },
  {
    title: 'ETL Pipelines',
    description:
      'Building extraction, transformation, and loading pipelines for GenAI companies to efficiently train models from unstructured data sources.',
    category: 'data',
  },
  {
    title: 'MERN Stack',
    description:
      'Full-stack web application development with MongoDB, Express, React, and Node.js — from API design to production deployments.',
    category: 'fullstack',
  },
  {
    title: 'Java',
    description:
      'Strong foundation in object-oriented programming, data structures, and algorithmic thinking built through competitive problem-solving.',
    category: 'fullstack',
  },
  {
    title: 'Data Transformation & Generation',
    description:
      'Transforming raw, messy data with ETL workflows and generating high-quality synthetic data that mirrors real-world distributions — zero PII.',
    category: 'data',
  },
  {
    title: 'Multi-Agentic Models',
    description:
      'Building orchestration layers for multi-agent systems — specialised agents, sub-agent delegation, YAML-driven workflows, and real-time dashboards.',
    category: 'ai',
  },
  {
    title: 'Data Science',
    description:
      'Exploring data analytics, statistical modelling, and ML workflows to extract actionable signals from large, complex datasets.',
    category: 'data',
  },
  {
    title: 'Python',
    description:
      'Primary language for pipelines, automation, AI/ML integration, database tooling, and rapid prototyping of production-grade systems.',
    category: 'fullstack',
  },
];
