export interface SkillGroup {
  id: string;
  category: string;
  domain: 'core' | 'ai' | 'systems' | 'soft';
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    domain: 'core',
    items: ['C', 'Python', 'Java', 'SQL'],
  },
  {
    id: 'dsa',
    category: 'Data Structures & Algorithms',
    domain: 'core',
    items: ['DSA', 'Problem Solving'],
  },
  {
    id: 'genai',
    category: 'Generative AI',
    domain: 'ai',
    items: ['LLMs', 'RAG', 'AI Agents', 'LangChain', 'MCP', 'Prompt Engineering'],
  },
  {
    id: 'ml',
    category: 'Machine Learning',
    domain: 'ai',
    items: ['PyTorch', 'Scikit-learn', 'CNNs', 'Transformers'],
  },
  {
    id: 'cv',
    category: 'Computer Vision',
    domain: 'ai',
    items: ['OpenCV', 'NVIDIA DeepStream', 'PaddleOCR', 'DINO', 'SAM'],
  },
  {
    id: 'data',
    category: 'Data Processing',
    domain: 'systems',
    items: ['Pandas', 'NumPy'],
  },
  {
    id: 'backend',
    category: 'Backend & Deployment',
    domain: 'systems',
    items: ['FastAPI', 'REST APIs', 'AWS'],
  },
  {
    id: 'tools',
    category: 'Developer Tools',
    domain: 'systems',
    items: ['Git', 'VS Code', 'Cursor', 'Google Colab', 'Codex', 'Claude Code'],
  },
  {
    id: 'soft',
    category: 'Soft Skills',
    domain: 'soft',
    items: [
      'Problem Solving',
      'Communication',
      'Teamwork',
      'Adaptability',
      'Analytical Thinking',
    ],
  },
];
