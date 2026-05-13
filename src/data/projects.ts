export interface Project {
  id: number;
  title: string;
  impact: string;
  description: string;
  tags: string[];
  demoUrl: string;
  githubUrl: string;
  liveUrl: string;
  badges: string[];
}

export interface WipProject {
  id: number;
  title: string;
  description: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'ETL Pipeline',
    impact: 'Clean structured data from any multimodal mess — for RAG, training, enterprise.',
    description:
      "A soon-to-publish project with high benchmarks. Working on how to handle unstructured multimodal data inputs — extracting entities of any domain and the relations between them. Powers a vector + graph native database for RAG systems, improving efficiency by giving clean structured inputs. Also works standalone for GenAI companies with VQA and high-quality OCR integrations.",
    tags: ['Python', 'LLM', 'OCR', 'VQA', 'Graph DB'],
    demoUrl: '',
    githubUrl: '',
    liveUrl: '',
    badges: [],
  },
  {
    id: 2,
    title: 'Synthetic Data Generation',
    impact: 'Won hackathon. Pitched to Campus Fund. Zero PII. Proven on 5-factor F1 scoring.',
    description:
      'Takes raw data — unstructured files and small datasets — and converts it into structured, AI-ready formats. Simultaneously expands data using high-quality synthetic generation while ensuring zero personal information is exposed. Proven with 5-factor structural-check F1 weights and 0 PII detection across compliance-heavy sectors.',
    tags: ['Python', 'GenAI', 'Privacy', 'Data'],
    demoUrl: '',
    githubUrl: '',
    liveUrl: '',
    badges: ['Won Hackathon', 'Pitched to VC'],
  },
  {
    id: 3,
    title: 'Resolvr',
    impact: 'Won hackathon. Pitched to Mela VC. AI support engine for quick-commerce at scale.',
    description:
      'AI-powered customer support automation engine for quick-commerce platforms (Zepto, Blinkit) using a multi-agent YAML-driven orchestration system. Engineered 18 ticket-routing workflows with LLM classification, human approval gates, persistent memory, and a real-time WebSocket operator dashboard.',
    tags: ['Multi-Agent', 'YAML', 'WebSocket', 'LLM', 'Node.js'],
    demoUrl: '',
    githubUrl: '',
    liveUrl: '',
    badges: ['Won Hackathon', 'Pitched to VC'],
  },
  {
    id: 4,
    title: 'SpindleFlow',
    impact: '1st place. Declarative YAML orchestration engine. OpenAI + Gemini + Pinecone.',
    description:
      'Won 1st place. A declarative YAML-driven multi-agent AI orchestration engine supporting sequential, parallel, and hierarchical sub-agent workflows with real-time web dashboard visualization. Persistent vector memory via Pinecone, local sentence transformers for zero-cost embeddings, MCP tool support, and multi-provider LLM compatibility.',
    tags: ['Orchestration', 'Pinecone', 'MCP', 'Multi-Agent'],
    demoUrl: '',
    githubUrl: '',
    liveUrl: '',
    badges: ['1st Place'],
  },
  {
    id: 5,
    title: 'IntelliDSA',
    impact: 'Real-time AI coaching during coding interviews. Keystroke heatmaps + postmortems.',
    description:
      'Full-stack AI-powered mock interview platform using React, Firebase, and OpenAI GPT-4o. Delivers real-time coaching nudges while candidates code, tracking hesitation patterns via keystroke heatmaps. Features automated session postmortems with multi-dimensional scoring and a patterns dashboard to surface recurring weaknesses.',
    tags: ['React', 'Firebase', 'GPT-4o', 'Full-Stack'],
    demoUrl: '',
    githubUrl: '',
    liveUrl: '',
    badges: [],
  },
];

export const wipProjects: WipProject[] = [
  {
    id: 1,
    title: 'Automated SDR Pipeline',
    description:
      'End-to-end sales development automation across LinkedIn and email. Generates a full sales campaign — messaging sequences, persona targeting, and outreach timing — from a single requirement and ideal customer profile. No manual copy-paste, no generic blasts.',
    tags: ['AI', 'Sales Automation', 'LinkedIn', 'Email', 'Agents'],
  },
  {
    id: 2,
    title: 'Research Agent w/ Graph Memory',
    description:
      'A deep-research agent that builds a persistent knowledge graph as it works — linking facts, sources, and inferences across sessions. Unlike vector-only retrieval, graph memory lets the agent traverse relationships and reason over multi-hop connections.',
    tags: ['Agent', 'Graph DB', 'Memory', 'Research', 'LLM'],
  },
  {
    id: 3,
    title: 'Context-Aware EdTech App',
    description:
      'An education platform that builds a live model of how each user learns — tracking where they get stuck, how they write, and what analogies land for them. Uses that context to dynamically personalise content difficulty, explanation style, and study sequencing.',
    tags: ['EdTech', 'Context Engineering', 'Personalization', 'Full-Stack'],
  },
];
