// NeoPaleoism Learning - Type definitions

export type SectionStatus = 'locked' | 'available' | 'in_progress' | 'submitted' | 'completed';

export interface Section {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  whatYoullDo: string;
  prompt: string;
  minimumRequirements: string[];
  optionalStretch: string[];
}

export interface Submission {
  sectionId: number;
  text: string;
  link: string;
  submittedAt: string;
  editedAt?: string;
  isDraft?: boolean;
  savedAt?: string;
}

export interface UserProgress {
  sectionStatuses: Record<number, SectionStatus>;
  submissions: Record<number, Submission>;
  adminMode: boolean;
  naturepunksInterest: boolean;
}

export const DEFAULT_PROGRESS: UserProgress = {
  sectionStatuses: {
    1: 'available',
    2: 'locked',
    3: 'locked',
    4: 'locked',
    5: 'locked',
    6: 'locked',
    7: 'locked',
    8: 'locked',
    9: 'locked',
    10: 'locked',
  },
  submissions: {},
  adminMode: false,
  naturepunksInterest: false,
};
