export interface CertificationItem {
  id: string;
  issuer: 'NVIDIA' | 'NPTEL';
  title: string;
  focus: string;
  certificateImage?: string;
  verifiedMeta?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nvidia-rag',
    issuer: 'NVIDIA',
    title: 'Deploying RAG Pipelines for Production at Scale',
    focus: 'Production Retrieval-Augmented Generation',
  },
  {
    id: 'nvidia-video-ai',
    issuer: 'NVIDIA',
    title: 'Building Real-Time Video AI Applications',
    focus: 'Real-Time Video Analytics & Inference',
  },
  {
    id: 'nvidia-dl',
    issuer: 'NVIDIA',
    title: 'Getting Started with Deep Learning',
    focus: 'Neural Networks & Deep Learning Foundations',
  },
  {
    id: 'nptel-cloud',
    issuer: 'NPTEL',
    title: 'Cloud Computing',
    focus: 'Distributed Cloud Architectures & Services',
    certificateImage: '/assets/aistudio/image_ca1145f7.png',
    verifiedMeta: 'Elite · 70% · Jan–Apr 2025 · IIT Kharagpur',
  },
  {
    id: 'nptel-iot',
    issuer: 'NPTEL',
    title: 'Internet of Things',
    focus: 'Connected Systems & Edge Telemetry',
    certificateImage: '/assets/aistudio/image_3b8bbd1f.png',
    verifiedMeta: 'Elite · 70% · Jul–Oct 2025 · IIT Kharagpur',
  },
];
