export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  placement: string;
  rank: 1 | 3;
  context?: string;
  verifiedMeta?: string;
  proofImage?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'steamified-hackathon',
    title: 'STEAMIFIED HACKATHON',
    organizer: 'Organized by Steamified',
    placement: '1st Place',
    rank: 1,
    context: 'Hackathon-BITsathy-May-2026',
    verifiedMeta: 'Team Binary Brains · Rank 1 · Score 88.3',
    proofImage: '/assets/aistudio/Screenshot_2026-12-04_201914_46377494.png',
  },
  {
    id: 'hackzen-26',
    title: "HackZen '26 – Computer Vision",
    organizer: 'Organized by Creozen Ltd',
    placement: '1st Place',
    rank: 1,
    context: 'Computer Vision Track',
    verifiedMeta: '17–18 July 2026 · Dept. of IT, BIT · First Place',
    proofImage: '/assets/aistudio/image_8ef061c5.png',
  },
  {
    id: 'tsm-technova-2026',
    title: 'TSM-TECHNOVA 2026',
    organizer: 'AI Innovation Challenge · TSM',
    placement: '3rd Place',
    rank: 3,
    context: 'National AI Innovation Challenge · Madurai',
    verifiedMeta: 'Grand Finale · Third Prize · ₹20,000',
    proofImage: '/assets/aistudio/image_edd4ed1f.png',
  },
];
