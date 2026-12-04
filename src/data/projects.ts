export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  githubUrl: string;
  technologies: string[];
  accentColor: 'blue' | 'cyan';
  previewImage?: string;
  capabilities: string[];
  architectureStages: {
    stage: string;
    detail: string;
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resu-ai',
    title: 'AI-Powered Resume Analyzer',
    subtitle: 'NLP & Machine Learning ATS Platform',
    description:
      'Built an AI-powered ATS platform using NLP/ML for resume parsing, ATS scoring, skill extraction, job-role matching, certificate validation, coding profile evaluation, and candidate recommendations.',
    githubUrl: 'https://github.com/YUVASHRI-25/RESU_AI',
    technologies: ['NLP', 'Machine Learning', 'AI', 'Python'],
    accentColor: 'blue',
    previewImage: '/assets/aistudio/image_e3a993b5.png',
    capabilities: [
      'Automated resume parsing and structured entity extraction',
      'ATS compatibility scoring and skill gap extraction',
      'Job-role matching with candidate recommendations',
      'Certificate validation and coding profile evaluation',
    ],
    architectureStages: [
      { stage: 'Ingestion', detail: 'Resume Parsing & Text Normalization' },
      { stage: 'NLP Engine', detail: 'Skill Extraction & Certificate Validation' },
      { stage: 'Scoring', detail: 'ATS Scoring & Coding Profile Evaluation' },
      { stage: 'Matching', detail: 'Job-Role Alignment & Recommendations' },
    ],
  },
  {
    id: 'ai-medical-platform',
    title: 'AI-Driven Clinical Decision Support Platform',
    subtitle: 'LLaMA-Powered Clinical Intelligence',
    description:
      'Built an AI clinical decision-support platform using LLaMA for medical report/prescription analysis, risk detection, medication safety checks, trend analysis, and multilingual patient summaries.',
    githubUrl: 'https://github.com/YUVASHRI-25/AI-MEDICAL-PLATFORM',
    technologies: ['Python', 'LLaMA', 'Generative AI', 'NLP'],
    accentColor: 'cyan',
    previewImage: '/assets/aistudio/image_8a2cd1e8.png',
    capabilities: [
      'Medical report and prescription document analysis using LLaMA',
      'Automated clinical risk detection and medication safety checks',
      'Longitudinal patient health trend analysis',
      'Multilingual patient-friendly summary generation',
    ],
    architectureStages: [
      { stage: 'Document Intake', detail: 'Medical Report & Prescription Parsing' },
      { stage: 'LLaMA Reasoning', detail: 'Clinical Extraction & Safety Checks' },
      { stage: 'Risk Engine', detail: 'Risk Detection & Trend Analysis' },
      { stage: 'Patient Output', detail: 'Multilingual Patient Summaries' },
    ],
  },
];
