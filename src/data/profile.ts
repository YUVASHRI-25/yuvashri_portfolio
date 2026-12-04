export interface ExperienceArea {
  id: string;
  label: string;
  title: string;
  accent: 'cyan' | 'violet';
  highlights: string[];
  stack: string[];
}

export const PROFILE = {
  name: 'Yuvashri M.',
  title: 'AI & ML Engineer',
  email: 'yuvashri195@gmail.com',
  phone: '+91 7339381960',
  linkedin: 'https://www.linkedin.com/in/yuvashri-m25/',
  github: 'https://github.com/YUVASHRI-25',
  leetcode: 'https://leetcode.com/u/YUVASHRI_01/',
  githubUsername: 'YUVASHRI-25',
  leetcodeUsername: 'YUVASHRI_01',
  resumePdfUrl: '/assets/aistudio/YUVASHRI_resume__1__5d1f317b.pdf',
  portraitUrl: '/assets/aistudio/clg_photoo_6d232c1c.png',
  hero: {
    greeting: "Hi, I'm Yuvashri M.",
    headline: 'Engineering Intelligence. Building the Future with AI.',
    description:
      'I am an AI & ML Engineer passionate about building intelligent systems using Generative AI, Machine Learning, Computer Vision, and scalable software technologies. I enjoy transforming complex problems into practical AI-powered solutions.',
  },
  about: {
    heading: 'Beyond Code, Into Intelligence.',
    paragraphs: [
      'I am a Computer Science undergraduate with a strong foundation in Data Structures and Algorithms and hands-on experience building and deploying intelligent systems using Python, PyTorch, and LLMs.',
      'I have experience designing data pipelines, developing Retrieval-Augmented Generation (RAG) and Agentic AI workflows, and optimizing machine learning and deep learning architectures.',
      'I am passionate about leveraging Generative AI and Machine Learning to build scalable, production-oriented solutions.',
    ],
    focusAreas: [
      {
        title: 'Generative AI & Agentic Systems',
        detail: 'RAG pipelines, MCP tool calling, structured outputs, and multi-agent orchestration.',
      },
      {
        title: 'Real-Time Computer Vision',
        detail: 'NVIDIA DeepStream, multi-camera tracking, InsightFace recognition, and GPU inference.',
      },
      {
        title: 'Core Algorithms & Production APIs',
        detail: 'Python, PyTorch, FastAPI, REST APIs, and strong DSA foundations.',
      },
    ],
  },
  experience: {
    role: 'AI/ML Engineer Intern',
    company: 'Creozen Ltd',
    location: 'United Kingdom',
    duration: 'July 2026 – September 2026',
    areas: [
      {
        id: 'cv-analytics',
        label: 'Area A',
        title: 'Computer Vision Analytics',
        accent: 'cyan',
        highlights: [
          'Built a real-time multi-camera People Analytics pipeline using NVIDIA DeepStream, GStreamer, Python, OpenCV, RTSP, nvstreammux, nvinfer, and nvtracker for person detection, multi-object tracking, and GPU-accelerated video inference.',
          'Implemented InsightFace-based Face Recognition with face detection, embedding generation, identity matching, and cross-camera identity association.',
          'Integrated DeepStream object metadata for identity-aware analytics, people counting, ROI monitoring, line crossing, and dwell-time analysis.',
        ],
        stack: [
          'NVIDIA DeepStream',
          'GStreamer',
          'OpenCV',
          'InsightFace',
          'RTSP',
          'Python',
        ],
      },
      {
        id: 'genai-agents',
        label: 'Area B',
        title: 'Generative AI, RAG & AI Agents',
        accent: 'violet',
        highlights: [
          'Designed and deployed 4 modular LLM-powered AI agents using MCP (Model Context Protocol), tool calling, dynamic context management, structured JSON outputs, and REST APIs for automated data analytics and workflow orchestration.',
          'Built RAG and multilingual Speech-to-Text pipelines using LLMs, embeddings, vector search, semantic retrieval, chunking, and speech processing, enabling context-aware data analysis, information extraction, and reduced hallucinations.',
        ],
        stack: [
          'LLMs',
          'MCP',
          'RAG',
          'Vector Search',
          'Speech-to-Text',
          'REST APIs',
        ],
      },
    ] as ExperienceArea[],
    documents: [
      {
        id: 'offer-letter',
        title: 'Internship Offer Letter',
        issuer: 'Creozen Ltd. · London, UK',
        date: 'August 05, 2026',
        summary: 'Official offer letter signed by Shrinit Patil, CEO Creozen Ltd.',
        url: '/assets/aistudio/Offer_Letter_Yuvashri_M_1bda5b42.pdf',
        downloadEndpoint: '/api/internship-proof/offer-letter',
        downloadFilename: 'Creozen_Offer_Letter_Yuvashri_M.pdf',
      },
      {
        id: 'completion-letter',
        title: 'Certificate of Completion',
        issuer: 'Creozen Ltd. · London, UK',
        date: 'September 13, 2026',
        summary: 'Verified completion certificate signed by Shrinit Patil, CEO Creozen Ltd.',
        url: '/assets/aistudio/Completion_Letter_-_Yuvashri_M_4b5a6a20.pdf',
        downloadEndpoint: '/api/internship-proof/completion-letter',
        downloadFilename: 'Creozen_Completion_Certificate_Yuvashri_M.pdf',
      },
    ],
  },
  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Bannari Amman Institute of Technology',
    cgpa: '8.01',
    duration: '2024 – 2028',
  },
  schooling: [
    {
      id: '12th',
      level: 'Higher Secondary (12th)',
      institution: 'SSVM VIDHAN MATRIC HR.SEC.SCHOOL',
      graduated: 'Graduated in 2024',
      percentage: '90%',
    },
    {
      id: '10th',
      level: 'Secondary School (10th)',
      institution: "ST.MARY'S CONVENT MATRIC.HR.SEC.SCHOOL",
      graduated: 'Graduated in 2022',
      percentage: '92.8%',
    },
  ],
  contact: {
    heading: "Have an Idea? Let's Build It.",
    description:
      "Let's connect, collaborate, and create intelligent solutions that make a difference.",
  },
} as const;
