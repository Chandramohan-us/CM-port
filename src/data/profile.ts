/**
 * Centralized profile, experience, education, leadership, learning, and social link config.
 * Edit external social URLs (LinkedIn / GitHub) here when ready — leave as empty strings
 * until your live URLs are configured so no broken or invented links are rendered.
 */

export interface SocialConfig {
  email: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappMessage: string;
  location: string;
  /** Paste your exact LinkedIn profile URL here (e.g. "https://www.linkedin.com/in/your-handle") */
  linkedinUrl: string;
  /** Paste your exact GitHub profile URL here (e.g. "https://github.com/your-handle") */
  githubUrl: string;
  /** Path to your resume PDF inside /public */
  resumePath: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  status: string;
  summary: string;
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  location: string;
  status?: string;
  details: string;
}

export interface GalleryMediaItem {
  id: string;
  title: string;
  category: 'Leadership' | 'Creative Media' | 'AI Production' | 'Workshops';
  caption: string;
  tools: string[];
  mediaType: 'image' | 'video' | 'editorial';
  imageSrc?: string;
  videoSrc?: string;
  metric?: string;
}

export interface LearningArea {
  id: string;
  area: string;
  focus: string;
  keyTopics: string[];
}

export interface UserCertificate {
  id: string;
  title: string;
  issuer: string;
  area: string;
  date: string;
  credentialUrl?: string;
}

export const PROFILE = {
  name: 'Chandramohan M',
  monogram: 'CM',
  shortTitle: 'Generative AI Developer',
  fullTitle: 'Generative AI Developer | AI & ML Student',
  heroHeadline: 'Building Intelligent Experiences with AI.',
  heroKineticPhrase: 'Think. Build. Automate.',
  heroSubtitle: 'Generative AI Developer · AI & ML Student · AI Automation Enthusiast',
  heroDescription:
    'I build intelligent applications using Generative AI, LLMs, automation, and modern web technologies. My focus is transforming ideas into practical, user-focused digital solutions.',
  about: {
    heading: 'Beyond the Code.',
    intro:
      'I am a final-year BE-CSE student specializing in Artificial Intelligence and Machine Learning at Tagore Institute of Engineering and Technology.',
    interests:
      'My interests include Generative AI, Large Language Models, Retrieval-Augmented Generation, Prompt Engineering, and AI-powered web development.',
    philosophy:
      'I enjoy transforming ideas into practical applications through modern technologies — pairing clean software architecture with reliable AI workflows that solve real user problems.',
    leadershipNote:
      'Alongside development, I have experience leading startup teams, coordinating client projects, conducting technical workshops, and creating AI-powered digital content.',
    careerObjective:
      'Targeting Generative AI Developer, AI/ML Engineering, AI Automation, and modern AI-powered Web Development opportunities where technical execution meets product impact.',
  },
  quickFacts: [
    { label: 'Current Role', value: 'Team Leader, Intraneurals Infotech' },
    { label: 'Education', value: 'Final-Year BE-CSE (AI & ML)' },
    { label: 'Core Focus', value: 'Generative AI, LLMs, RAG & Automation' },
    { label: 'Base', value: 'Trichy, Tamil Nadu, India' },
    { label: 'Leadership', value: '5–7 Member Startup Team · 50+ Workshops' },
    { label: 'Availability', value: 'Open to Full-Time & Freelance AI Roles' },
  ],
  social: {
    email: 'chandramohan.cm.in@gmail.com',
    phoneDisplay: '+91 8825736187',
    phoneRaw: '918825736187',
    whatsappMessage:
      'Hi Chandramohan, I visited your portfolio and would like to connect with you.',
    location: 'Trichy, Tamil Nadu, India',
    linkedinUrl: '',
    githubUrl: '',
    resumePath: '/resume.pdf',
  } satisfies SocialConfig,
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'intraneurals-infotech',
    company: 'Intraneurals Infotech Private Limited',
    role: 'Team Leader',
    location: 'Chennai, India',
    duration: 'September 2025 – Present',
    status: 'Current Role',
    summary:
      'Leading execution across a multidisciplinary startup team, delivering client web projects alongside AI-assisted creative and digital operations.',
    responsibilities: [
      'Lead and coordinate a 5–7 member startup team.',
      'Support project execution and task allocation.',
      'Build websites and manage digital projects.',
      'Coordinate projects for 3+ clients.',
      'Create AI-generated promotional posters and advertisement videos.',
      'Support social media and digital marketing operations.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'tiet',
    institution: 'Tagore Institute of Engineering and Technology',
    degree: 'BE-CSE (Artificial Intelligence and Machine Learning)',
    duration: '2023 – 2027',
    location: 'Tamil Nadu, India',
    status: 'Final Year',
    details:
      'Specializing in Artificial Intelligence, Machine Learning, Generative AI systems, NLP, and modern web engineering while actively organizing peer technical workshops.',
  },
  {
    id: 'ghss-valayapatty',
    institution: 'Government Higher Secondary School, Valayapatty, Namakkal',
    degree: 'Higher Secondary Education',
    duration: '2021 – 2023',
    location: 'Namakkal, Tamil Nadu, India',
    details: 'Completed higher secondary schooling with a foundation in science and computing.',
  },
  {
    id: 'ghs-andapuram',
    institution: 'Government High School, Andapuram',
    degree: 'Secondary School Education',
    duration: '2020 – 2021',
    location: 'Tamil Nadu, India',
    details: 'Completed secondary education.',
  },
];

export const LEADERSHIP_GALLERY: GalleryMediaItem[] = [
  {
    id: 'workshops-50',
    title: '50+ Student Technical Meetings & Workshops',
    category: 'Workshops',
    metric: '50+ Sessions',
    caption:
      'Planned and conducted over 50 peer technical meetings and hands-on workshops covering Generative AI concepts, prompt workflows, and practical web development.',
    tools: ['Generative AI', 'Technical Mentorship', 'Live Demos'],
    mediaType: 'image',
    imageSrc: '/src/assets/images/leadership_tech_workshop_1795887984308.jpg',
  },
  {
    id: 'ai-creative-studio',
    title: 'AI Promotional Posters & Advertisement Videos',
    category: 'Creative Media',
    metric: 'Canva · Blender · CapCut',
    caption:
      'Produced AI-generated promotional posters, 3D visual elements, and short-form advertisement videos to support digital campaigns and client storytelling.',
    tools: ['Canva', 'Blender', 'CapCut', 'AI Image & Video Generation'],
    mediaType: 'image',
    imageSrc: '/src/assets/images/creative_ai_poster_studio_1795887982003.jpg',
  },
  {
    id: 'startup-team-leadership',
    title: 'Startup Team & Client Project Coordination',
    category: 'Leadership',
    metric: '5–7 Members · 3+ Clients',
    caption:
      'Directed sprint planning, task allocation, website delivery, and client communication across a 5–7 member startup team at Intraneurals Infotech Private Limited.',
    tools: ['Team Leadership', 'Client Coordination', 'Project Execution'],
    mediaType: 'editorial',
  },
  {
    id: 'digital-content-workflows',
    title: 'AI-Assisted Digital Content Workflows',
    category: 'AI Production',
    metric: 'End-to-End Pipeline',
    caption:
      'Built repeatable digital content pipelines combining prompt-driven visual generation, social campaign formatting, and video post-production.',
    tools: ['AI Image Generation', 'AI Video Generation', 'Social Media Ops'],
    mediaType: 'editorial',
  },
];

export const LEARNING_AREAS: LearningArea[] = [
  {
    id: 'gen-ai',
    area: 'Generative AI',
    focus: 'LLM application patterns, structured prompting, and RAG pipelines.',
    keyTopics: ['LLMs', 'Prompt Engineering', 'RAG'],
  },
  {
    id: 'ml',
    area: 'Machine Learning',
    focus: 'Core supervised/unsupervised fundamentals and applied model evaluation.',
    keyTopics: ['ML Foundations', 'Vector Retrieval', 'FAISS'],
  },
  {
    id: 'dl',
    area: 'Deep Learning',
    focus: 'Neural network fundamentals and transformer ecosystem familiarity.',
    keyTopics: ['Neural Networks', 'NLP', 'Hugging Face'],
  },
  {
    id: 'frontend',
    area: 'Frontend Development',
    focus: 'Responsive component systems, modern React architecture, and accessible UI.',
    keyTopics: ['React', 'Tailwind CSS', 'TypeScript'],
  },
  {
    id: 'cloud',
    area: 'Cloud Computing',
    focus: 'Modern web deployment pipelines, environment management, and serverless hosting.',
    keyTopics: ['Vercel', 'Netlify', 'API Hosting'],
  },
  {
    id: 'automation',
    area: 'Workflow Automation',
    focus: 'Connecting AI models with operational tools to eliminate repetitive tasks.',
    keyTopics: ['n8n', 'Google AI Studio', 'Webhooks'],
  },
];

export function getWhatsAppHref(social: SocialConfig = PROFILE.social): string {
  return `https://wa.me/${social.phoneRaw}?text=${encodeURIComponent(social.whatsappMessage)}`;
}
