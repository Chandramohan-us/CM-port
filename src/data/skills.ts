/**
 * Technical skills organized by domain.
 * Strictly factual — no invented proficiency percentages.
 */

export type SkillCategoryId =
  | 'all'
  | 'generative-ai'
  | 'ai-ml'
  | 'programming'
  | 'web-development'
  | 'automation-tools'
  | 'deployment'
  | 'creative-technologies';

export interface SkillItem {
  name: string;
  note: string;
  iconKey:
    | 'sparkles'
    | 'terminal'
    | 'database'
    | 'message'
    | 'cpu'
    | 'layers'
    | 'search'
    | 'code'
    | 'globe'
    | 'layout'
    | 'workflow'
    | 'git'
    | 'cloud'
    | 'box'
    | 'film'
    | 'image';
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  label: string;
  index: string;
  summary: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'generative-ai',
    label: 'Generative AI',
    index: '01',
    summary: 'Designing LLM-driven applications, structured prompts, retrieval pipelines, and conversational interfaces.',
    skills: [
      { name: 'Large Language Models', note: 'Applied LLM integration & orchestration', iconKey: 'sparkles' },
      { name: 'Prompt Engineering', note: 'Structured, reliable prompt architecture', iconKey: 'terminal' },
      { name: 'RAG', note: 'Retrieval-Augmented Generation grounding', iconKey: 'database' },
      { name: 'NLP', note: 'Natural language understanding workflows', iconKey: 'cpu' },
      { name: 'AI Chatbots', note: 'Domain-grounded conversational assistants', iconKey: 'message' },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    index: '02',
    summary: 'Foundational machine learning concepts paired with modern open-source model hubs and vector indexing.',
    skills: [
      { name: 'Machine Learning (Basic)', note: 'Supervised & foundational modeling', iconKey: 'cpu' },
      { name: 'Deep Learning (Basic)', note: 'Neural network architecture fundamentals', iconKey: 'layers' },
      { name: 'Hugging Face', note: 'Pre-trained models & transformer ecosystem', iconKey: 'box' },
      { name: 'FAISS', note: 'Fast similarity search & vector retrieval', iconKey: 'search' },
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    index: '03',
    summary: 'Core languages powering AI backends, interactive frontends, and structured data queries.',
    skills: [
      { name: 'Python', note: 'AI backends, scripting & Gemini integration', iconKey: 'code' },
      { name: 'JavaScript', note: 'Interactive web applications & UI logic', iconKey: 'code' },
      { name: 'SQL', note: 'Relational querying & structured data', iconKey: 'database' },
    ],
  },
  {
    id: 'web-development',
    label: 'Web Development',
    index: '04',
    summary: 'Responsive, high-contrast web interfaces built with modern component architectures.',
    skills: [
      { name: 'HTML5', note: 'Semantic, accessible document structure', iconKey: 'globe' },
      { name: 'CSS3', note: 'Modern layout, responsive grids & motion', iconKey: 'layout' },
      { name: 'Tailwind CSS', note: 'Systematic utility-first design tokens', iconKey: 'layout' },
      { name: 'React', note: 'Component-driven interactive interfaces', iconKey: 'layers' },
    ],
  },
  {
    id: 'automation-tools',
    label: 'Automation & Tools',
    index: '05',
    summary: 'Workflow automation, rapid AI prototyping, and disciplined version-controlled delivery.',
    skills: [
      { name: 'n8n', note: 'Visual AI & process workflow automation', iconKey: 'workflow' },
      { name: 'Git', note: 'Source control & collaborative branching', iconKey: 'git' },
      { name: 'GitHub', note: 'Repository management & team delivery', iconKey: 'git' },
      { name: 'VS Code', note: 'Primary engineering environment', iconKey: 'terminal' },
      { name: 'Google AI Studio', note: 'Rapid Gemini prototyping & evaluation', iconKey: 'sparkles' },
    ],
  },
  {
    id: 'deployment',
    label: 'Deployment',
    index: '06',
    summary: 'Shipping fast, production-ready web frontends with automated build pipelines.',
    skills: [
      { name: 'Vercel', note: 'Frontend hosting & preview deployments', iconKey: 'cloud' },
      { name: 'Netlify', note: 'Continuous web deployment & static hosting', iconKey: 'cloud' },
    ],
  },
  {
    id: 'creative-technologies',
    label: 'Creative Technologies',
    index: '07',
    summary: 'Visual storytelling, 3D exploration, and AI-powered promotional media production.',
    skills: [
      { name: 'Canva', note: 'Brand visuals & promotional poster design', iconKey: 'image' },
      { name: 'Blender', note: '3D modeling & visual asset creation', iconKey: 'box' },
      { name: 'CapCut', note: 'Advertisement & short-form video editing', iconKey: 'film' },
      { name: 'AI Image Generation', note: 'Creative concepting & campaign visuals', iconKey: 'image' },
      { name: 'AI Video Generation', note: 'Promotional video & motion workflows', iconKey: 'film' },
    ],
  },
];
