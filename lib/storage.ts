import { UserProgress, SectionStatus, Submission, DEFAULT_PROGRESS } from './types';

const STORAGE_KEY = 'neopaleoism_progress';

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, sectionStatuses: { ...DEFAULT_PROGRESS.sectionStatuses } };
    const parsed = JSON.parse(raw) as UserProgress;
    // Ensure all 10 sections exist in statuses
    for (let i = 1; i <= 10; i++) {
      if (!parsed.sectionStatuses[i]) {
        parsed.sectionStatuses[i] = i === 1 ? 'available' : 'locked';
      }
    }
    if (!parsed.submissions) parsed.submissions = {};
    return parsed;
  } catch {
    return { ...DEFAULT_PROGRESS, sectionStatuses: { ...DEFAULT_PROGRESS.sectionStatuses } };
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function recalculateStatuses(progress: UserProgress): UserProgress {
  const next = { ...progress, sectionStatuses: { ...progress.sectionStatuses } };

  // Helper: is section completed?
  const isCompleted = (id: number) => next.sectionStatuses[id] === 'completed';

  // Section 1 is always at least available
  if (next.sectionStatuses[1] === 'locked') {
    next.sectionStatuses[1] = 'available';
  }

  // Section 2: requires section 1 completed
  if (next.sectionStatuses[2] === 'locked' && isCompleted(1)) {
    next.sectionStatuses[2] = 'available';
  }

  // Section 3: requires section 2 completed
  if (next.sectionStatuses[3] === 'locked' && isCompleted(2)) {
    next.sectionStatuses[3] = 'available';
  }

  // Section 4: requires section 3 completed
  if (next.sectionStatuses[4] === 'locked' && isCompleted(3)) {
    next.sectionStatuses[4] = 'available';
  }

  // Sections 5-10: require section 4 completed
  for (let i = 5; i <= 10; i++) {
    if (next.sectionStatuses[i] === 'locked' && isCompleted(4)) {
      next.sectionStatuses[i] = 'available';
    }
  }

  return next;
}

export function submitSection(
  progress: UserProgress,
  sectionId: number,
  text: string,
  link: string
): UserProgress {
  const next = {
    ...progress,
    sectionStatuses: { ...progress.sectionStatuses },
    submissions: { ...progress.submissions },
  };

  next.submissions[sectionId] = {
    sectionId,
    text,
    link,
    submittedAt: new Date().toISOString(),
  };
  next.sectionStatuses[sectionId] = 'submitted';

  return recalculateStatuses(next);
}

export function editSubmission(
  progress: UserProgress,
  sectionId: number,
  text: string,
  link: string
): UserProgress {
  const next = {
    ...progress,
    sectionStatuses: { ...progress.sectionStatuses },
    submissions: { ...progress.submissions },
  };

  const existing = next.submissions[sectionId];
  next.submissions[sectionId] = {
    ...existing,
    sectionId,
    text,
    link,
    editedAt: new Date().toISOString(),
  };

  return next;
}

export function markCompleted(progress: UserProgress, sectionId: number): UserProgress {
  const next = {
    ...progress,
    sectionStatuses: { ...progress.sectionStatuses },
  };
  next.sectionStatuses[sectionId] = 'completed';
  return recalculateStatuses(next);
}

export function getCompletedCount(progress: UserProgress): number {
  return Object.values(progress.sectionStatuses).filter((s) => s === 'completed').length;
}

export function getNextRecommendedSection(progress: UserProgress): number | null {
  // Find first available or in_progress section in order
  for (let i = 1; i <= 10; i++) {
    const status = progress.sectionStatuses[i];
    if (status === 'available' || status === 'in_progress' || status === 'submitted') {
      return i;
    }
  }
  return null;
}

export function getCertificationLabel(progress: UserProgress): string {
  const count = getCompletedCount(progress);
  if (count === 10) return 'Certified NeoPaleoism Practitioner';
  return 'Practitioner in progress';
}

export function isValidUrl(url: string): boolean {
  if (!url) return true; // empty is valid (optional)
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
