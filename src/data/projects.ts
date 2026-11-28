/**
 * Centralized Featured Projects Configuration.
 *
 * IMPORTANT: No URLs are invented.
 * When live deployment or GitHub repository URLs are ready, paste them into
 * `liveUrl` and `githubUrl` below. Empty strings gracefully trigger the
 * project detail walkthrough dialog instead of broken external links.
 */

export type ProjectFilterCategory =
  | 'All'
  | 'Generative AI'
  | 'Web Development'
  | 'Automation'
  | 'AI Applications';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  detailedOverview: string;
  primaryCategory: Exclude<ProjectFilterCategory, 'All'>;
  categories: Exclude<ProjectFilterCategory, 'All'>[];
  technologies: string[];
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  /** Editable placeholder: set to your live deployment URL when published */
  liveUrl: string;
  /** Editable placeholder: set to your GitHub repository URL when published */
  githubUrl: string;
}

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  'All',
  'Generative AI',
  'Web Development',
  'Automation',
  'AI Applications',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-resume-portfolio-builder',
    index: '01',
    title: 'AI Resume & Portfolio Builder',
    shortDescription:
      'An AI-powered application developed using React, Gemini API, and Python backend to generate relevant career content and portfolio information.',
    detailedOverview:
      'Designed to help students and professionals structure career narratives quickly. Combines a responsive React frontend with a Python API layer powered by Gemini to draft tailored resume sections and portfolio summaries without exposing API credentials to the client.',
    primaryCategory: 'Generative AI',
    categories: ['Generative AI', 'Web Development', 'AI Applications'],
    technologies: ['React', 'Gemini API', 'Python'],
    highlights: [
      'Server-side Gemini integration orchestrated via Python backend endpoints.',
      'Guided React interface for generating career summaries and portfolio copy.',
      'Structured output formatting focused on clarity and recruiter readability.',
    ],
    imageSrc: '/src/assets/images/project_ai_resume_builder_1795887979764.jpg',
    imageAlt: 'Architectural glass layers visualizing structured AI resume and portfolio generation',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'promptify-ai-prompt-tool',
    index: '02',
    title: 'Promptify – AI Prompt Generation Tool',
    shortDescription:
      'An AI application designed to create, improve, and structure effective prompts for Generative AI use cases.',
    detailedOverview:
      'Built to eliminate trial-and-error prompting by turning rough ideas into clear, context-rich, well-structured prompts. Helps users define role, objective, constraints, and expected output format across everyday Generative AI tasks.',
    primaryCategory: 'Generative AI',
    categories: ['Generative AI', 'AI Applications'],
    technologies: ['Generative AI', 'Prompt Engineering'],
    highlights: [
      'Transforms brief user goals into structured, reusable LLM prompts.',
      'Applies prompt engineering principles for higher output consistency.',
      'Supports refining and iterating existing prompts for sharper responses.',
    ],
    imageSrc: '/src/assets/images/project_promptify_studio_1795887981803.jpg',
    imageAlt: 'Geometric crystal prism and modular prompt blocks representing Promptify architecture',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'ai-text-to-speech-converter',
    index: '03',
    title: 'AI Text-to-Speech Converter',
    shortDescription:
      'A web-based application that converts text into speech through an interactive interface.',
    detailedOverview:
      'An accessible web utility enabling users to convert written scripts, study notes, or digital content into spoken audio directly inside the browser with clean playback controls and minimal latency.',
    primaryCategory: 'AI Applications',
    categories: ['AI Applications', 'Web Development'],
    technologies: ['Web Technologies', 'Speech Synthesis', 'Interactive UI'],
    highlights: [
      'Clean, distraction-free text input and speech playback controls.',
      'Fast browser-based conversion designed for everyday content workflows.',
      'Responsive layout usable across desktop and mobile devices.',
    ],
    imageSrc: '/src/assets/images/project_ai_tts_synth_1795887982215.jpg',
    imageAlt: 'Sculpted blue and violet acoustic soundwave ribbons representing text-to-speech synthesis',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'college-helpdesk-ai-chatbot',
    index: '04',
    title: 'College Helpdesk AI Chatbot',
    shortDescription:
      'A conversational AI application designed to answer common college-related questions and automate information delivery.',
    detailedOverview:
      'Streamlines campus communication by automating responses to frequently asked student and visitor queries. Built to deliver consistent, instant answers around academic routines, departments, and campus information while reducing repetitive manual support.',
    primaryCategory: 'Automation',
    categories: ['Generative AI', 'Automation', 'AI Applications'],
    technologies: ['Conversational AI', 'NLP', 'Automation'],
    highlights: [
      'Automated conversational responses for common campus and student inquiries.',
      'Structured institutional knowledge handling to keep answers accurate.',
      'Reduces repetitive manual information delivery through instant chat access.',
    ],
    imageSrc: '/src/assets/images/project_college_chatbot_1795887983024.jpg',
    imageAlt: 'Concentric brushed titanium rings and blue neural core representing conversational AI helpdesk',
    liveUrl: '',
    githubUrl: '',
  },
];
